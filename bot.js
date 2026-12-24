const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, DisconnectReason } = require('@whiskeysockets/baileys');
const express = require('express');
const fs = require('fs');
const pino = require('pino');

const FIREBASE_DB_URL = 'https://zenon90-ebeb1-default-rtdb.firebaseio.com';
const PHONE_NUMBER = '201117092028';
const MY_JID = `${PHONE_NUMBER}@s.whatsapp.net`;
const DISCORD_USER_ID = '1566450003562598551';

const app = express();
app.use(express.json());

let activeSock = null;
let isWaConnected = false;
let lastPresenceState = 'offline';
let lastActiveTs = 0;
let lastDiscordState = '';

async function patchFirebase(path, payload) {
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      console.error(`FIREBASE ERROR [${path}]:`, res.status);
    }
  } catch (err) {
    console.error(`FIREBASE NETWORK ERROR [${path}]:`, err.message);
  }
}

async function isPhoneOnline() {
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/device.json`);
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || !data.updatedAt) return false;
    return (Date.now() - Number(data.updatedAt)) < 180000;
  } catch (e) {
    return false;
  }
}

function formatCairoDateTime() {
  return new Date().toLocaleString('en-GB', {
    timeZone: 'Africa/Cairo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

async function syncWhatsAppProfile(sock, currentStatus, updateLastSeen) {
  let shortBio = '';
  let description = '';

  if (isWaConnected && sock) {
    try {
      const statusRes = await sock.fetchStatus(MY_JID);
      if (Array.isArray(statusRes) && statusRes[0] && statusRes[0].status) {
        shortBio = typeof statusRes[0].status === 'string'
          ? statusRes[0].status
          : (statusRes[0].status.status || '');
      } else if (statusRes && statusRes.status) {
        shortBio = typeof statusRes.status === 'string'
          ? statusRes.status
          : (statusRes.status.status || '');
      }
    } catch (e) {}

    try {
      const biz = await sock.getBusinessProfile(MY_JID);
      if (biz) {
        description = biz.description || biz.address || '';
        if (!shortBio && biz.category) {
          shortBio = biz.category;
        }
      }
    } catch (e) {}
  }

  if (!description && shortBio) {
    description = shortBio;
  }

  const payload = {
    status: currentStatus,
    metaVerified: false,
    metaOne: true,
    metaSafety: true
  };

  if (updateLastSeen) {
    payload.lastSeen = formatCairoDateTime();
    payload.lastSeenTs = Date.now();
  }

  if (shortBio) payload.shortBio = shortBio;
  if (description) payload.description = description;

  await patchFirebase('whatsapp', payload);
  console.log('WHATSAPP DATA UPDATED:', currentStatus);
}

async function syncDiscordPresence() {
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
    if (!res.ok) return;
    const json = await res.json();
    const d = json && json.data ? json.data : null;
    if (!d) return;

    const status = d.discord_status || 'offline';
    const isOnlineNow = status === 'online' || status === 'idle' || status === 'dnd';

    if (isOnlineNow) {
      await patchFirebase('discord', {
        status: status,
        lastSeen: formatCairoDateTime(),
        lastSeenTs: Date.now()
      });
    } else if (lastDiscordState !== 'offline') {
      await patchFirebase('discord', {
        status: 'offline',
        lastSeen: formatCairoDateTime(),
        lastSeenTs: Date.now()
      });
    }
    lastDiscordState = status;
  } catch (e) {}
}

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
    printQRInTerminal: false,
    syncFullHistory: false,
    markOnlineOnConnect: false
  });

  activeSock = sock;

  if (!sock.authState.creds.registered) {
    console.log('REQUESTING PAIRING CODE FOR:', PHONE_NUMBER);
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(PHONE_NUMBER);
        console.log('====================================');
        console.log('PAIRING CODE:', code);
        console.log('====================================');
      } catch (err) {
        console.error('PAIRING ERROR:', err.message);
      }
    }, 4000);
  } else {
    console.log('WHATSAPP SESSION FOUND');
  }

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === 'open') {
      isWaConnected = true;
      console.log('WHATSAPP CONNECTED');
      try {
        await sock.sendPresenceUpdate('unavailable');
        await sock.presenceSubscribe(MY_JID);
      } catch (e) {}

      const phoneNet = await isPhoneOnline();
      const initialStatus = phoneNet ? 'idle' : 'offline';
      lastPresenceState = initialStatus;
      await syncWhatsAppProfile(sock, initialStatus, false);
    } else if (connection === 'close') {
      isWaConnected = false;
      const code = lastDisconnect && lastDisconnect.error && lastDisconnect.error.output
        ? lastDisconnect.error.output.statusCode
        : 0;
      console.log('WHATSAPP DISCONNECTED, CODE:', code);

      const phoneNet = await isPhoneOnline();
      const nextStatus = phoneNet ? 'idle' : 'offline';
      const shouldStamp = lastPresenceState === 'online';
      lastPresenceState = nextStatus;

      await patchFirebase('whatsapp', {
        status: nextStatus,
        ...(shouldStamp ? { lastSeen: formatCairoDateTime(), lastSeenTs: Date.now() } : {})
      });

      if (code === DisconnectReason.loggedOut || code === 401) {
        console.log('SESSION LOGGED OUT, CLEARING OLD SESSION AND GENERATING NEW CODE');
        try {
          fs.rmSync('./auth_session', { recursive: true, force: true });
        } catch (e) {}
        setTimeout(startBot, 3000);
      } else {
        setTimeout(startBot, 5000);
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    if (!Array.isArray(messages)) return;
    for (const msg of messages) {
      if (msg && msg.key && msg.key.fromMe && msg.key.id) {
        lastActiveTs = Date.now();
        lastPresenceState = 'online';
        await patchFirebase('whatsapp', {
          status: 'online',
          lastSeen: formatCairoDateTime(),
          lastSeenTs: Date.now()
        });
      }
    }
  });

  sock.ev.on('presence.update', async (update) => {
    if (update.id === MY_JID && update.presences && update.presences[MY_JID]) {
      const p = update.presences[MY_JID].lastKnownPresence;
      const isAvailable = p === 'available' || p === 'composing' || p === 'recording';
      let nextStatus = 'offline';

      if (isAvailable) {
        lastActiveTs = Date.now();
        nextStatus = 'online';
      } else {
        lastActiveTs = 0;
        const phoneNet = await isPhoneOnline();
        nextStatus = phoneNet ? 'idle' : 'offline';
      }

      const shouldStamp = isAvailable || lastPresenceState === 'online';
      lastPresenceState = nextStatus;

      const payload = { status: nextStatus };
      if (shouldStamp) {
        payload.lastSeen = formatCairoDateTime();
        payload.lastSeenTs = Date.now();
      }

      await patchFirebase('whatsapp', payload);
      console.log('PRESENCE CHANGED:', nextStatus);
    }
  });
}

setInterval(async () => {
  if (isWaConnected && activeSock) {
    try {
      await activeSock.sendPresenceUpdate('unavailable');
      await activeSock.presenceSubscribe(MY_JID);
    } catch (e) {}

    if (lastPresenceState === 'online' && (Date.now() - lastActiveTs > 45000)) {
      const phoneNet = await isPhoneOnline();
      lastPresenceState = phoneNet ? 'idle' : 'offline';
      await syncWhatsAppProfile(activeSock, lastPresenceState, true);
    } else {
      await syncWhatsAppProfile(activeSock, lastPresenceState, lastPresenceState === 'online');
    }
  } else {
    const phoneNet = await isPhoneOnline();
    const computed = phoneNet ? 'idle' : 'offline';
    const shouldStamp = lastPresenceState === 'online';
    lastPresenceState = computed;
    await syncWhatsAppProfile(null, computed, shouldStamp);
  }
  await syncDiscordPresence();
}, 25000);

function startServer(port) {
  const server = app.listen(port, () => {
    console.log('SERVER RUNNING ON PORT:', port);
    startBot();
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      startServer(Number(port) + 1);
    } else {
      console.error('SERVER ERROR:', err.message);
    }
  });
}

const INITIAL_PORT = Number(process.env.SERVER_PORT || process.env.PORT || 5988);
startServer(INITIAL_PORT);
