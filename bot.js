const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const express = require('express');
const pino = require('pino');

const FIREBASE_DB_URL = 'https://zenon90-ebeb1-default-rtdb.firebaseio.com';
const PHONE_NUMBER = '201117092028';
const MY_JID = `${PHONE_NUMBER}@s.whatsapp.net`;

const app = express();
app.use(express.json());

let phoneOnline = false;

async function patchFirebase(path, payload) {
  await fetch(`${FIREBASE_DB_URL}/${path}.json`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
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
    printQRInTerminal: false
  });

  if (!sock.authState.creds.registered) {
    setTimeout(async () => {
      const code = await sock.requestPairingCode(PHONE_NUMBER);
      console.log('PAIRING CODE:', code);
    }, 3000);
  }

  sock.ev.on('creds.update', saveCreds);

  async function syncWhatsAppProfile() {
    try {
      let bioText = '';
      try {
        const statusRes = await sock.fetchStatus(MY_JID);
        if (Array.isArray(statusRes) && statusRes[0] && statusRes[0].status) {
          bioText = statusRes[0].status.status || statusRes[0].status || '';
        } else if (statusRes && statusRes.status) {
          bioText = typeof statusRes.status === 'string' ? statusRes.status : (statusRes.status.status || '');
        }
      } catch (e) {}

      let businessDesc = '';
      try {
        const biz = await sock.getBusinessProfile(MY_JID);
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
    } catch (e) {}
  }

  sock.ev.on('connection.update', async ({ connection }) => {
    if (connection === 'open') {
      await sock.presenceSubscribe(MY_JID);
      await sock.sendPresenceUpdate('available');
      await syncWhatsAppProfile();
      setInterval(async () => {
        try {
          await sock.presenceSubscribe(MY_JID);
          await syncWhatsAppProfile();
        } catch (e) {}
      }, 60000);
    } else if (connection === 'close') {
      await patchFirebase('whatsapp', {
        status: phoneOnline ? 'idle' : 'offline',
        lastSeen: formatCairoTime(),
        lastSeenTs: Date.now()
      });
      setTimeout(startBot, 5000);
    }
  });

  sock.ev.on('presence.update', async (update) => {
    if (update.id === MY_JID && update.presences && update.presences[MY_JID]) {
      const p = update.presences[MY_JID].lastKnownPresence;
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
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const fallbackPort = Math.floor(10000 + Math.random() * 40000);
    app.listen(fallbackPort, '0.0.0.0', () => {
      console.log('SERVER RUNNING ON PORT:', fallbackPort);
      startBot();
    });
  }
});
