import { initializeApp } from "https://gstatic.com";
import { getDatabase, ref, set, get, onValue } from "https://gstatic.com";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "https://firebaseapp.com",
  databaseURL: "https://firebaseio.com",
  projectId: "zenon-84f1b"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const DOMAIN = "zmail.is-a.dev";
let authMode = "register";

window.switchMode = (mode) => {
  authMode = mode;
  document.getElementById("tabRegister").classList.toggle("active", mode === "register");
  document.getElementById("tabLogin").classList.toggle("active", mode === "login");
  document.getElementById("submitAuthBtn").textContent =
    mode === "register" ? "إنشاء البريد وحمايته" : "فتح صندوق الوارد";
};

window.togglePassword = () => {
  const passInput = document.getElementById("passwordInput");
  passInput.type = passInput.type === "password" ? "text" : "password";
};

async function hashPassword(password) {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

window.handleAuth = async () => {
  const rawName = document.getElementById("usernameInput").value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  const password = document.getElementById("passwordInput").value;

  if (!rawName || rawName.length < 3) {
    alert("يرجى إدخال اسم مستخدم بالإنجليزية (3 أحرف على الأقل).");
    return;
  }
  if (!password || password.length < 6) {
    alert("يرجى إدخال كلمة مرور (6 أحرف أو أرقام على الأقل).");
    return;
  }

  const safeKey = rawName.replace(/\./g, "_");
  const fullEmail = `${rawName}@${DOMAIN}`;
  const passHash = await hashPassword(password);
  const userRef = ref(db, `zmail_users/${safeKey}`);
  const snapshot = await get(userRef);

  if (authMode === "register") {
    if (snapshot.exists()) {
      alert("هذا البريد محجوز بالفعل! اختر اسماً آخر أو سجّل الدخول.");
      return;
    }
    await set(userRef, {
      email: fullEmail,
      passHash: passHash,
      createdAt: Date.now()
    });
    await set(ref(db, `zmail_inboxes/${safeKey}/welcome`), {
      from: "system@zmail.is-a.dev",
      subject: "مرحباً بك في Z-Mail",
      body: `تم تفعيل بريدك ${fullEmail} بنجاح. جميع رسائلك الواردة ستظهر هنا تلقائياً.`,
      time: Date.now()
    });
  } else {
    if (!snapshot.exists() || snapshot.val().passHash !== passHash) {
      alert("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      return;
    }
  }

  localStorage.setItem("zmail_user_key", safeKey);
  localStorage.setItem("zmail_current", fullEmail);
  listenToInbox(safeKey, fullEmail);
};

function listenToInbox(safeKey, fullEmail) {
  document.getElementById("generatedAddress").textContent = fullEmail;
  document.getElementById("activeEmailBox").classList.remove("hidden");
  document.getElementById("logoutBtn").classList.remove("hidden");

  const inboxRef = ref(db, `zmail_inboxes/${safeKey}`);
  onValue(inboxRef, (snap) => {
    const list = document.getElementById("messagesList");
    if (!snap.exists()) {
      list.innerHTML = `<div class="empty-state"><p>صندوق الوارد فارغ حالياً.</p></div>`;
      return;
    }

    const msgs = Object.values(snap.val()).sort((a, b) => (b.time || 0) - (a.time || 0));
    list.innerHTML = msgs.map((m) => `
      <div class="msg-item">
        <div class="msg-top">
          <strong>${m.from || "مرسل غير معروف"}</strong>
          <span>${new Date(m.time || Date.now()).toLocaleTimeString("ar-EG")}</span>
        </div>
        <div style="font-weight:700; margin-bottom:4px; color:#fff;">${m.subject || "(بدون عنوان)"}</div>
        <p style="color:#d8b4fe; font-size:0.92rem; white-space:pre-wrap;">${m.body || ""}</p>
      </div>
    `).join("");
  });
}

window.logoutEmail = () => {
  localStorage.removeItem("zmail_user_key");
  localStorage.removeItem("zmail_current");
  document.getElementById("activeEmailBox").classList.add("hidden");
  document.getElementById("logoutBtn").classList.add("hidden");
  document.getElementById("messagesList").innerHTML = `<div class="empty-state"><p>تم تسجيل الخروج.</p></div>`;
};

window.copyEmail = () => {
  navigator.clipboard.writeText(document.getElementById("generatedAddress").textContent);
  alert("تم نسخ البريد الإلكتروني بنجاح!");
};

window.refreshInbox = () => {
  const key = localStorage.getItem("zmail_user_key");
  const email = localStorage.getItem("zmail_current");
  if (key && email) listenToInbox(key, email);
};

window.scrollToSection = (id) => {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
};

window.onload = () => {
  const key = localStorage.getItem("zmail_user_key");
  const email = localStorage.getItem("zmail_current");
  if (key && email) listenToInbox(key, email);
};
