const DOMAIN = "zmail.is-a.dev";

function createEmail() {
  const input = document.getElementById("usernameInput");
  const rawName = input.value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");

  if (!rawName || rawName.length < 3) {
    alert("يرجى إدخال اسم مستخدم باللغة الإنجليزية (3 أحرف على الأقل).");
    return;
  }

  const fullEmail = `${rawName}@${DOMAIN}`;
  localStorage.setItem("zmail_current", fullEmail);
  showActiveEmail(fullEmail);
}

function showActiveEmail(email) {
  const box = document.getElementById("activeEmailBox");
  const addressEl = document.getElementById("generatedAddress");
  addressEl.textContent = email;
  box.classList.remove("hidden");

  const list = document.getElementById("messagesList");
  list.innerHTML = `
    <div class="msg-item">
      <div class="msg-top">
        <strong>نظام Z-Mail</strong>
        <span>الآن</span>
      </div>
      <div style="font-weight:700; margin-bottom:4px;">تم تفعيل بريدك الإلكتروني بنجاح!</div>
      <p style="color:#d8b4fe; font-size:0.92rem;">عنوانك <b>${email}</b> جاهز للاستخدام في التطبيقات واستقبال رموز التحقق.</p>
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
    alert("أنشئ بريداً إلكترونياً أولاً.");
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
