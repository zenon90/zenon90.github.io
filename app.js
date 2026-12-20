const DOMAIN = "zmail.is-a.dev";
let authMode = "register";

function switchMode(mode) {
  authMode = mode;
  document.getElementById("tabRegister").classList.toggle("active", mode === "register");
  document.getElementById("tabLogin").classList.toggle("active", mode === "login");
  document.getElementById("submitAuthBtn").textContent =
    mode === "register" ? "إنشاء البريد وحمايته" : "فتح صندوق الوارد";
}

function togglePassword() {
  const passInput = document.getElementById("passwordInput");
  passInput.type = passInput.type === "password" ? "text" : "password";
}

async function hashPassword(password) {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function handleAuth() {
  const rawName = document.getElementById("usernameInput").value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  const password = document.getElementById("passwordInput").value;

  if (!rawName || rawName.length < 3) {
    alert("يرجى إدخال اسم مستخدم بالإنجليزية (3 أحرف على الأقل).");
    return;
  }

  if (!password || password.length < 6) {
    alert("يرجى إدخال كلمة مرور قوية (6 أحرف أو أرقام على الأقل).");
    return;
  }

  const fullEmail = `${rawName}@${DOMAIN}`;
  const passHash = await hashPassword(password);
  const accounts = JSON.parse(localStorage.getItem("zmail_accounts") || "{}");

  if (authMode === "register") {
    if (accounts[fullEmail]) {
      alert("عذراً، هذا البريد محجوز بالفعل! اختر اسماً آخر أو سجّل الدخول.");
      return;
    }
    accounts[fullEmail] = { passHash, createdAt: Date.now() };
    localStorage.setItem("zmail_accounts", JSON.stringify(accounts));
    localStorage.setItem("zmail_current", fullEmail);
    showActiveEmail(fullEmail);
  } else {
    if (!accounts[fullEmail] || accounts[fullEmail].passHash !== passHash) {
      alert("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      return;
    }
    localStorage.setItem("zmail_current", fullEmail);
    showActiveEmail(fullEmail);
  }
}

function showActiveEmail(email) {
  document.getElementById("generatedAddress").textContent = email;
  document.getElementById("activeEmailBox").classList.remove("hidden");
  document.getElementById("logoutBtn").classList.remove("hidden");

  const list = document.getElementById("messagesList");
  list.innerHTML = `
    <div class="msg-item">
      <div class="msg-top">
        <strong>نظام Z-Mail</strong>
        <span>الآن</span>
      </div>
      <div style="font-weight:700; margin-bottom:4px;">تم تأمين بريدك الإلكتروني بنجاح!</div>
      <p style="color:#d8b4fe; font-size:0.92rem;">بريدك <b>${email}</b> محمي بكلمة مرور وجاهز للاستخدام واستقبال الرسائل.</p>
    </div>
  `;
}

function logoutEmail() {
  localStorage.removeItem("zmail_current");
  document.getElementById("activeEmailBox").classList.add("hidden");
  document.getElementById("logoutBtn").classList.add("hidden");
  document.getElementById("usernameInput").value = "";
  document.getElementById("passwordInput").value = "";
  document.getElementById("messagesList").innerHTML = `
    <div class="empty-state">
      <p>تم تسجيل الخروج. أدخل بريدك وكلمة المرور لفتح صندوق الوارد.</p>
    </div>
  `;
}

function copyEmail() {
  const email = document.getElementById("generatedAddress").textContent;
  navigator.clipboard.writeText(email);
  alert("تم نسخ البريد الإلكتروني: " + email);
}

function refreshInbox() {
  const saved = localStorage.getItem("zmail_current");
  if (!saved) {
    alert("يرجى تسجيل الدخول إلى بريدك أولاً.");
    return;
  }
  showActiveEmail(saved);
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

window.onload = () => {
  const saved = localStorage.getItem("zmail_current");
  if (saved) showActiveEmail(saved);
};
