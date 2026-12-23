const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, Browsers, DisconnectReason } = require('@whiskeysockets/baileys');
const express = require('express');
const pino = require('pino');

const FIREBASE_DB_URL = 'https://zenon90-ebeb1-default-rtdb.firebaseio.com';
const PHONE_NUMBER = '201117092028';
const MY_JID = `${PHONE_NUMBER}@s.whatsapp.net`;
const DISCORD_USER_ID = '1566450003562598551';

const app = express();
app.use(express.json());

let phoneOnline = false;
let lastDiscordState = '';

async function patchFirebase(path, payload) {
  try {
    await fetch(`${FIREBASE_DB_URL}/${path}.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.log('FIREBASE ERROR:', e.message);
  }
}

function formatCairoTime() {
  return new Date().toLocaleString('en-GB', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

async function pollDiscordPresence() {
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
    const json = await res.json();
    const status = json && json.data ? json.data.discord_status : '';
    if (!status) return;
    const isActive = status === 'online' || status === 'dnd' || status === 'idle';
    if (isActive || (lastDiscordState && lastDiscordState !== 'offline' && status === 'offline')) {
      await patchFirebase('discord', {
        lastSeenTs: Date.now(),
        lastSeen: formatCairoTime(),
        lastStatus: status
      });
    }
    lastDiscordState = status;
  } catch (e) {}
}

app.post('/battery', async (req, res) => {
  const { level, charging } = req.body || {};
  if (typeof level === 'number') {
    phoneOnline = true;
    await patchFirebase('device', {
      level: Math.round(level),
      charging: Boolean(charging),
      updatedAt: Date.now()
    });
  }
  res.json({ ok: true });
});

app.get('/', (req, res) => {
  res.send('zenon sync active');
});

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_session');
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    browser: Browsers.ubuntu('Chrome'),
    printQRInTerminal: false,
    syncFullHistory: false
  });

  if (!sock.authState.creds.registered) {
    console.log('REQUESTING PAIRING CODE FOR:', PHONE_NUMBER);
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(PHONE_NUMBER);
        console.log('====================================');
        console.log('PAIRING CODE:', code);
        console.log('====================================');
      } catch (err) {
        console.log('PAIRING ERROR:', err.message);
      }
    }, 4000);
  } else {
    console.log('WHATSAPP SESSION FOUND, CONNECTING...');
  }

  sock.ev.on('creds.update', saveCreds);

  async function syncWhatsAppProfile() {
    try {
      const targetJid = sock.user && sock.user.id ? `${sock.user.id.split(':')[0]}@s.whatsapp.net` : MY_JID;
      let bioText = '';
      try {
        const statusRes = await sock.fetchStatus(targetJid);
        if (Array.isArray(statusRes) && statusRes[0]) {
          bioText = (statusRes[0].status && statusRes[0].status.status) || statusRes[0].status || '';
        } else if (statusRes && statusRes.status) {
          bioText = typeof statusRes.status === 'string' ? statusRes.status : (statusRes.status.status || '');
        }
      } catch (e) {}

      let businessDesc = '';
      try {
        const biz = await sock.getBusinessProfile(targetJid);
        if (biz && biz.description) {
          businessDesc = biz.description;
        }
      } catch (e) {}

      const payload = {
        status: 'online',
        lastSeen: formatCairoTime(),
        lastSeenTs: Date.now(),
        metaVerified: false,
        metaOne: false,
        metaSafety: true
      };
      if (bioText) payload.shortBio = String(bioText);
      if (businessDesc || bioText) payload.description = String(businessDesc || bioText);

      await patchFirebase('whatsapp', payload);
      console.log('WHATSAPP SYNCED TO FIREBASE');
    } catch (e) {
      console.log('SYNC ERROR:', e.message);
    }
  }

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === 'open') {
      console.log('WHATSAPP CONNECTED SUCCESSFULLY');
      const targetJid = sock.user && sock.user.id ? `${sock.user.id.split(':')[0]}@s.whatsapp.net` : MY_JID;
      await sock.presenceSubscribe(targetJid);
      await sock.sendPresenceUpdate('available');
      await syncWhatsAppProfile();
      setInterval(async () => {
        try {
          await sock.presenceSubscribe(targetJid);
          await syncWhatsAppProfile();
        } catch (e) {}
      }, 45000);
    } else if (connection === 'close') {
      const statusCode = lastDisconnect && lastDisconnect.error && lastDisconnect.error.output ? lastDisconnect.error.output.statusCode : 0;
      console.log('WHATSAPP DISCONNECTED, CODE:', statusCode);
      await patchFirebase('whatsapp', {
        status: phoneOnline ? 'idle' : 'offline',
        lastSeen: formatCairoTime(),
        lastSeenTs: Date.now()
      });
      if (statusCode !== DisconnectReason.loggedOut) {
        setTimeout(startBot, 5000);
      }
    }
  });

  sock.ev.on('presence.update', async (update) => {
    const targetJid = sock.user && sock.user.id ? `${sock.user.id.split(':')[0]}@s.whatsapp.net` : MY_JID;
    if ((update.id === targetJid || update.id === MY_JID) && update.presences) {
      const pObj = update.presences[targetJid] || update.presences[MY_JID];
      if (!pObj) return;
      const p = pObj.lastKnownPresence;
      const isAvailable = p === 'available' || p === 'composing' || p === 'recording';
      await patchFirebase('whatsapp', {
        status: isAvailable ? 'online' : (phoneOnline ? 'idle' : 'offline'),
        lastSeen: formatCairoTime(),
        lastSeenTs: Date.now()
      });
    }
  });
}

const PORT = process.env.SERVER_PORT || process.env.PORT || 5988;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('SERVER RUNNING ON PORT:', PORT);
  startBot();
  pollDiscordPresence();
  setInterval(pollDiscordPresence, 20000);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const fallbackPort = Math.floor(10000 + Math.random() * 40000);
    app.listen(fallbackPort, '0.0.0.0', () => {
      console.log('SERVER RUNNING ON PORT:', fallbackPort);
      startBot();
      pollDiscordPresence();
      setInterval(pollDiscordPresence, 20000);
    });
  }
});
