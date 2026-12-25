const FIREBASE_DB_URL = 'https://zenon90-ebeb1-default-rtdb.firebaseio.com';
const DISCORD_USER_ID = '1361085751948447805';
const LATITUDE = 29.9001;
const LONGITUDE = 31.2597;

const TRANSLATIONS = {
  en: {
    nav_home: 'Home',
    nav_about: 'About Me',
    nav_coding: 'Coding',
    nav_blog: 'Blog',
    nav_discord: 'Discord',
    nav_whatsapp: 'WhatsApp',
    nav_contact: 'Contact Me',
    nav_follow: 'Follow Me',
    lang_btn: 'العربية',
    hero_bio: 'Software developer, 17 years old, Egyptian, learned 20 programming languages, Muslim.',
    hero_more_about: 'More about me',
    hero_avatar_caption: 'Current Avatar',
    hero_logo_caption: 'Brand Logo',
    battery_updating: 'Updating ...',
    footer_made: 'made fully by hand with zero AI-generated code',
    about_title: 'About Me',
    about_who_title: 'Who Am I?',
    about_who_text: 'My name is Zenon, a 17-year-old Egyptian software developer passionate about building web applications, bots, backend systems, and creative digital experiences from scratch without relying on AI-generated code.',
    about_hobbies_title: 'Hobbies & Interests',
    about_hobbies_text: 'Software engineering, exploring new programming languages, system architecture, competitive problem solving, gaming, and customizing dark aesthetic interfaces.',
    about_age_title: 'Age & Birthday Countdown',
    about_age_text: 'Born on September 10, 2008. Next birthday countdown:',
    cd_days: 'Days',
    cd_hours: 'Hours',
    cd_mins: 'Minutes',
    cd_secs: 'Seconds',
    about_study_title: 'Education & Study',
    about_study_text: 'High school student in Egypt focusing on mathematics, computer science, and self-taught full-stack software engineering.',
    about_goals_title: 'Future Goals',
    about_goals_text: 'Mastering low-level systems programming, inventing my own programming language, and launching impactful open-source tools and platforms.',
    coding_title: 'Coding & Tech Stack',
    coding_own_empty: 'Not available yet',
    blog_title: 'Blog',
    blog_read_more: 'Read full post',
    blog_empty: 'No blog posts available yet.',
    discord_title: 'Discord Profile',
    discord_chat_btn: 'Chat on Discord',
    discord_bio_default: 'Software developer | Building things by hand.',
    whatsapp_title: 'WhatsApp Profile',
    whatsapp_chat_btn: 'Chat on WhatsApp',
    whatsapp_add_contact: 'Add Contact',
    whatsapp_catalog_btn: 'View Catalog',
    whatsapp_short_bio_default: 'Available for software development projects.',
    whatsapp_desc_default: 'Custom web development, bots, and software engineering services.',
    contact_title: 'Contact Me',
    follow_title: 'Follow Me',
    status_online: 'Online now',
    status_idle_online: 'Last seen (Online)',
    status_offline: 'Last seen (Offline)'
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'عني',
    nav_coding: 'البرمجة',
    nav_blog: 'المدونة',
    nav_discord: 'ديسكورد',
    nav_whatsapp: 'واتساب',
    nav_contact: 'تواصل معي',
    nav_follow: 'تابعني',
    lang_btn: 'English',
    hero_bio: 'مطور برمجيات، 17 سنة، مصري، تعلمت 20 لغة برمجة، مسلم.',
    hero_more_about: 'للمزيد عني',
    hero_avatar_caption: 'الصورة الحالية',
    hero_logo_caption: 'شعار العلامة',
    battery_updating: 'جاري التحديث ...',
    footer_made: 'صُنع بالكامل يدوياً بدون أي كود مولد بالذكاء الاصطناعي',
    about_title: 'عني',
    about_who_title: 'من أنا؟',
    about_who_text: 'اسمي زينون، مطور برمجيات مصري عمري 17 عاماً، شغوف ببناء تطبيقات الويب والبوتات والأنظمة الخلفية والتجارب الرقمية الإبداعية من الصفر يدوياً.',
    about_hobbies_title: 'الهوايات والاهتمامات',
    about_hobbies_text: 'هندسة البرمجيات، استكشاف لغات البرمجة الجديدة، تصميم الأنظمة، حل المشكلات البرمجية، الألعاب، وتصميم الواجهات الداكنة.',
    about_age_title: 'العمر والعد التنازلي ليوم الميلاد',
    about_age_text: 'من مواليد 10 سبتمبر 2008. العد التنازلي ليوم الميلاد القادم:',
    cd_days: 'يوم',
    cd_hours: 'ساعة',
    cd_mins: 'دقيقة',
    cd_secs: 'ثانية',
    about_study_title: 'الدراسة والتعليم',
    about_study_text: 'طالب ثانوي في مصر أركز على الرياضيات وعلوم الحاسب وتعلم هندسة البرمجيات المتكاملة ذاتياً.',
    about_goals_title: 'الأهداف المستقبلية',
    about_goals_text: 'إتقان برمجة الأنظمة منخفضة المستوى، وابتكار لغة برمجة خاصة بي، وإطلاق أدوات ومنصات برمجية مفتوحة المصدر.',
    coding_title: 'البرمجة والتقنيات',
    coding_own_empty: 'غير متوفر حالياً',
    blog_title: 'المدونة',
    blog_read_more: 'اقرأ التدوينة كاملة',
    blog_empty: 'لا توجد تدوينات متاحة حالياً.',
    discord_title: 'ملف ديسكورد',
    discord_chat_btn: 'محادثة على ديسكورد',
    discord_bio_default: 'مطور برمجيات | أبني المشاريع يدوياً.',
    whatsapp_title: 'ملف واتساب',
    whatsapp_chat_btn: 'محادثة على واتساب',
    whatsapp_add_contact: 'إضافة جهة اتصال',
    whatsapp_catalog_btn: 'عرض الكتالوج',
    whatsapp_short_bio_default: 'متاح لمشاريع تطوير البرمجيات.',
    whatsapp_desc_default: 'تطوير مواقع مخصصة، بوتات، وخدمات هندسة برمجيات.',
    contact_title: 'تواصل معي',
    follow_title: 'تابعني',
    status_online: 'متصل الآن',
    status_idle_online: 'آخر ظهور (متصل بالإنترنت)',
    status_offline: 'آخر ظهور (غير متصل بالإنترنت)'
  }
};

function getDepthPrefix() {
  const depth = document.body.getAttribute('data-depth');
  return depth === '1' ? '../' : './';
}

function getCurrentLang() {
  return localStorage.getItem('zenon_lang') || 'en';
}

function formatCairoDateTime(ts) {
  if (!ts) return '';
  const lang = getCurrentLang();
  const locale = lang === 'ar' ? 'ar-EG' : 'en-GB';
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: 'Africa/Cairo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(Number(ts)));
  } catch (e) {
    return new Date(Number(ts)).toLocaleString();
  }
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    const prefix = getDepthPrefix();
    navigator.serviceWorker.register(prefix + 'sw.js').catch(() => {});
  }
}

function injectLayoutChrome() {
  const prefix = getDepthPrefix();
  const existingLink = document.querySelector("link[rel*='icon']");
  if (existingLink) {
    existingLink.href = prefix + 'logo.webp';
  }

  const header = document.createElement('header');
  header.className = 'topbar';
  header.innerHTML = `
    <a class="topbar-logo-link" href="${prefix}">
      <img class="topbar-logo" src="${prefix}logo.webp" alt="zenon" decoding="async">
    </a>
    <span class="topbar-name">zenon</span>
    <button class="menu-toggle-btn" id="menuToggleBtn" aria-label="Menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  `;

  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  overlay.id = 'sidebarOverlay';

  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar-drawer';
  sidebar.id = 'sidebarDrawer';
  sidebar.innerHTML = `
    <div class="sidebar-header">
      <span class="topbar-name">zenon</span>
      <button class="sidebar-close-btn" id="sidebarCloseBtn">&times;</button>
    </div>
    <nav class="sidebar-nav">
      <a class="sidebar-link" href="${prefix}" data-i18n="nav_home">Home</a>
      <a class="sidebar-link" href="${prefix}about/" data-i18n="nav_about">About Me</a>
      <a class="sidebar-link" href="${prefix}coding/" data-i18n="nav_coding">Coding</a>
      <a class="sidebar-link" href="${prefix}blog/" data-i18n="nav_blog">Blog</a>
      <a class="sidebar-link" href="${prefix}discord/" data-i18n="nav_discord">Discord</a>
      <a class="sidebar-link" href="${prefix}whatsapp/" data-i18n="nav_whatsapp">WhatsApp</a>
      <a class="sidebar-link" href="${prefix}contact/" data-i18n="nav_contact">Contact Me</a>
      <a class="sidebar-link" href="${prefix}follow/" data-i18n="nav_follow">Follow Me</a>
    </nav>
    <div class="sidebar-footer">
      <button class="lang-switch-btn" id="langSwitchBtn" data-i18n="lang_btn">العربية</button>
    </div>
  `;

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <p class="footer-line">
      <span data-i18n="footer_made">made fully by hand with zero AI-generated code</span>
      <a class="footer-heart-link" href="https://zenon90.github.io/docs/no-ai" target="_blank" rel="noopener noreferrer" aria-label="No AI">&#10084;</a>
    </p>
    <p class="footer-line">
      <a class="footer-domain-link" href="https://zenon90.github.io" target="_blank" rel="noopener noreferrer">
        <svg class="footer-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span>zenon90.github.io</span>
      </a>
    </p>
    <p class="footer-line">zenon 90 &copy; 2026 - 2027</p>
  `;

  document.body.prepend(sidebar);
  document.body.prepend(overlay);
  document.body.prepend(header);
  document.body.append(footer);

  const toggleBtn = document.getElementById('menuToggleBtn');
  const closeBtn = document.getElementById('sidebarCloseBtn');
  const langBtn = document.getElementById('langSwitchBtn');

  function openDrawer() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
  }

  function closeDrawer() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  }

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  langBtn.addEventListener('click', () => {
    const nextLang = getCurrentLang() === 'en' ? 'ar' : 'en';
    localStorage.setItem('zenon_lang', nextLang);
    applyLanguage(nextLang);
    closeDrawer();
  });
}

async function translateDynamicText(text, targetLang) {
  if (!text || !text.trim()) return text;
  const cacheKey = `zenon_tr_${targetLang}_${text.slice(0, 64)}`;
  const cached = sessionStorage.getItem(cacheKey);
  if (cached) return cached;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const translated = data[0].map(part => part[0]).join('');
      sessionStorage.setItem(cacheKey, translated);
      return translated;
    }
  } catch (e) {}
  return text;
}

async function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const autoEls = document.querySelectorAll('[data-auto-translate="true"]');
  for (const el of autoEls) {
    if (!el.dataset.origText) {
      el.dataset.origText = el.textContent.trim();
    }
    if (lang === 'en') {
      el.textContent = el.dataset.origText;
    } else {
      el.textContent = await translateDynamicText(el.dataset.origText, 'ar');
    }
  }

  renderStoredStatuses();
}

function initFlipCard() {
  const flipInner = document.getElementById('heroFlipInner');
  if (!flipInner) return;
  flipInner.addEventListener('click', () => {
    flipInner.classList.toggle('flipped');
  });
}

let latestDeviceData = null;
let latestWhatsappData = null;
let latestDiscordData = null;

function renderBatteryPill(data) {
  const textEl = document.getElementById('batteryText');
  const fillEl = document.getElementById('batteryFill');
  const boltEl = document.getElementById('batteryBolt');
  if (!textEl || !fillEl || !boltEl) return;

  const lang = getCurrentLang();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const now = Date.now();
  const updatedAt = data && data.updatedAt ? Number(data.updatedAt) : 0;
  const isFresh = updatedAt > 0 && (now - updatedAt) <= 180000;

  if (!data || typeof data.level !== 'number' || !isFresh) {
    textEl.textContent = dict.battery_updating;
    fillEl.style.width = '0%';
    boltEl.classList.remove('active');
    return;
  }

  const level = Math.max(0, Math.min(100, Math.round(data.level)));
  textEl.textContent = `${level}%`;
  fillEl.style.width = `${level}%`;
  if (data.charging === true || data.charging === 'true') {
    boltEl.classList.add('active');
  } else {
    boltEl.classList.remove('active');
  }
}

function getWeatherSvg(mode) {
  const stroke = '#A929FF';
  if (mode === 'rain') {
    return `<svg class="weather-neon-icon" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><line x1="8" y1="19" x2="7" y2="22"/><line x1="12" y1="19" x2="11" y2="22"/><line x1="16" y1="19" x2="15" y2="22"/></svg>`;
  }
  if (mode === 'snow') {
    return `<svg class="weather-neon-icon" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>`;
  }
  if (mode === 'wind') {
    return `<svg class="weather-neon-icon" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`;
  }
  if (mode === 'mist') {
    return `<svg class="weather-neon-icon" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`;
  }
  if (mode === 'night') {
    return `<svg class="weather-neon-icon" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }
  return `<svg class="weather-neon-icon" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
}

function updateWeatherUI(temp, mode) {
  const tempEl = document.getElementById('weatherTempText');
  const iconSlot = document.getElementById('weatherIconSlot');
  if (tempEl && typeof temp === 'number') {
    tempEl.textContent = `${Math.round(temp)}°C`;
  }
  if (iconSlot) {
    iconSlot.innerHTML = getWeatherSvg(mode);
  }
}

function initWeatherCanvas() {
  const canvas = document.createElement('canvas');
  canvas.id = 'weatherCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  let mode = sessionStorage.getItem('zenon_weather_mode_v4') || 'mist';
  let cachedTemp = sessionStorage.getItem('zenon_weather_temp_v4');
  if (cachedTemp !== null) {
    updateWeatherUI(Number(cachedTemp), mode);
  }

  let particles = [];
  let topClouds = [];

  function buildParticles() {
    particles = [];
    topClouds = [];
    if (mode === 'mist') {
      const cloudCount = width < 600 ? 5 : 8;
      for (let i = 0; i < cloudCount; i++) {
        topClouds.push({
          x: (width / cloudCount) * i + Math.random() * 60,
          y: 74 + Math.random() * 26,
          scale: 0.75 + Math.random() * 0.45,
          vx: 0.14 + Math.random() * 0.16,
          alpha: 0.14 + Math.random() * 0.1
        });
      }
      const fogCount = width < 600 ? 6 : 10;
      for (let i = 0; i < fogCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: 120 + Math.random() * (height - 140),
          rx: 95 + Math.random() * 125,
          ry: 24 + Math.random() * 24,
          vx: (Math.random() > 0.5 ? 1 : -1) * (0.15 + Math.random() * 0.2),
          alpha: 0.05 + Math.random() * 0.06
        });
      }
      return;
    }

    const count = width < 600 ? 26 : 44;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: mode === 'snow' ? 2.5 + Math.random() * 3 : 1.4 + Math.random() * 2.2,
        vx: mode === 'wind' ? 1.8 + Math.random() * 2.2 : (mode === 'rain' ? -0.6 : (Math.random() - 0.5) * 0.35),
        vy: mode === 'rain' ? 4.2 + Math.random() * 3.5 : (mode === 'snow' ? 0.6 + Math.random() * 0.9 : (mode === 'clear' ? -0.35 - Math.random() * 0.45 : 0.1)),
        alpha: 0.25 + Math.random() * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02
      });
    }
  }

  function drawCloudShape(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, 72);
    grad.addColorStop(0, `rgba(169, 41, 255, ${c.alpha})`);
    grad.addColorStop(0.55, `rgba(73, 0, 122, ${c.alpha * 0.7})`);
    grad.addColorStop(1, 'rgba(73, 0, 122, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(-28, 6, 28, 0, Math.PI * 2);
    ctx.arc(0, -6, 36, 0, Math.PI * 2);
    ctx.arc(30, 4, 28, 0, Math.PI * 2);
    ctx.arc(4, 12, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSnowflake(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.strokeStyle = `rgba(201, 107, 255, ${p.alpha})`;
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(-p.r * 1.6, 0);
      ctx.lineTo(p.r * 1.6, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    if (mode === 'mist') {
      for (const c of topClouds) {
        c.x += c.vx;
        if (c.x > width + 110) c.x = -110;
        drawCloudShape(c);
      }
      for (const p of particles) {
        p.x += p.vx;
        if (p.x > width + p.rx) p.x = -p.rx;
        if (p.x < -p.rx) p.x = width + p.rx;
        const grad = ctx.createRadialGradient(p.x, p.y, 6, p.x, p.y, p.rx);
        grad.addColorStop(0, `rgba(169, 41, 255, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(73, 0, 122, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(animate);
      return;
    }

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;

      if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
      if (p.y < -20) { p.y = height + 20; p.x = Math.random() * width; }
      if (p.x > width + 20) p.x = -20;
      if (p.x < -20) p.x = width + 20;

      if (mode === 'rain') {
        ctx.strokeStyle = `rgba(169, 41, 255, ${p.alpha})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 2, p.y + 11);
        ctx.stroke();
      } else if (mode === 'snow') {
        drawSnowflake(p);
      } else if (mode === 'wind') {
        ctx.strokeStyle = `rgba(181, 137, 214, ${p.alpha * 0.75})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 14, p.y + 1);
        ctx.stroke();
      } else {
        const pulse = mode === 'night' ? (0.4 + 0.6 * Math.abs(Math.sin(p.angle * 2))) : 1;
        ctx.fillStyle = `rgba(185, 95, 255, ${p.alpha * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    buildParticles();
  });

  buildParticles();
  animate();

  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current=temperature_2m,weather_code,wind_speed_10m,is_day`)
    .then(r => r.json())
    .then(data => {
      if (!data || !data.current) return;
      const code = Number(data.current.weather_code);
      const wind = Number(data.current.wind_speed_10m);
      const temp = Number(data.current.temperature_2m);
      const isDay = Number(data.current.is_day) === 1;

      let nextMode = isDay ? 'clear' : 'night';
      if ([51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)) {
        nextMode = 'rain';
      } else if ([71, 73, 75, 77, 85, 86].includes(code) || temp <= 4) {
        nextMode = 'snow';
      } else if (wind >= 24) {
        nextMode = 'wind';
      } else if ([2, 3, 45, 48].includes(code)) {
        nextMode = 'mist';
      }

      sessionStorage.setItem('zenon_weather_mode_v4', nextMode);
      sessionStorage.setItem('zenon_weather_temp_v4', String(temp));
      updateWeatherUI(temp, nextMode);
      if (nextMode !== mode) {
        mode = nextMode;
        buildParticles();
      }
    })
    .catch(() => {});
}

function renderDiscordUI(data) {
  const dotEl = document.getElementById('discordStatusDot');
  const textEl = document.getElementById('discordStatusText');
  const bioEl = document.getElementById('discordBioText');
  const badgesEl = document.getElementById('discordBadges');
  if (!dotEl || !textEl) return;

  const lang = getCurrentLang();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const status = (data && data.status) || 'offline';
  const lastSeenTs = data && data.lastSeenTs ? Number(data.lastSeenTs) : 0;
  const formattedTime = lastSeenTs ? formatCairoDateTime(lastSeenTs) : '';

  dotEl.className = 'status-dot-inline';
  if (status === 'online') {
    dotEl.classList.add('dot-green');
    textEl.textContent = dict.status_online;
  } else if (status === 'idle' || status === 'dnd') {
    dotEl.classList.add('dot-orange');
    textEl.textContent = formattedTime ? `${dict.status_idle_online} : ${formattedTime}` : dict.status_idle_online;
  } else {
    dotEl.classList.add('dot-gray');
    textEl.textContent = formattedTime ? `${dict.status_offline} : ${formattedTime}` : dict.status_offline;
  }

  if (bioEl && data && data.bio) {
    bioEl.dataset.origText = data.bio;
    if (lang === 'ar') {
      translateDynamicText(data.bio, 'ar').then(tr => { bioEl.textContent = tr; });
    } else {
      bioEl.textContent = data.bio;
    }
  }

  if (badgesEl && data && Array.isArray(data.badges)) {
    badgesEl.innerHTML = data.badges.map(b => `<span class="badge-chip">${b}</span>`).join('');
  }
}

function renderWhatsappUI(data) {
  const dotEl = document.getElementById('waStatusDot');
  const textEl = document.getElementById('waStatusText');
  const shortBioEl = document.getElementById('waShortBio');
  const descEl = document.getElementById('waDescription');
  const badgesEl = document.getElementById('waBadges');
  if (!dotEl || !textEl) return;

  const lang = getCurrentLang();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const status = (data && data.status) || 'idle';
  const lastSeenTs = data && data.lastSeenTs ? Number(data.lastSeenTs) : 0;
  const formattedTime = lastSeenTs ? formatCairoDateTime(lastSeenTs) : '';

  dotEl.className = 'status-dot-inline';
  if (status === 'online') {
    dotEl.classList.add('dot-green');
    textEl.textContent = dict.status_online;
  } else if (status === 'offline') {
    dotEl.classList.add('dot-gray');
    textEl.textContent = formattedTime ? `${dict.status_offline} : ${formattedTime}` : dict.status_offline;
  } else {
    dotEl.classList.add('dot-orange');
    textEl.textContent = formattedTime ? `${dict.status_idle_online} : ${formattedTime}` : dict.status_idle_online;
  }

  if (shortBioEl && data && data.shortBio) {
    shortBioEl.dataset.origText = data.shortBio;
    if (lang === 'ar') {
      translateDynamicText(data.shortBio, 'ar').then(tr => { shortBioEl.textContent = tr; });
    } else {
      shortBioEl.textContent = data.shortBio;
    }
  }

  if (descEl && data && data.description) {
    descEl.dataset.origText = data.description;
    if (lang === 'ar') {
      translateDynamicText(data.description, 'ar').then(tr => { descEl.textContent = tr; });
    } else {
      descEl.textContent = data.description;
    }
  }

  if (badgesEl && data) {
    const items = [];
    if (data.metaVerified) items.push('<span class="badge-chip">Meta Verified</span>');
    if (data.metaOne) items.push('<span class="badge-chip">Meta One</span>');
    if (data.metaSafety) items.push('<span class="badge-chip">Meta Safety</span>');
    badgesEl.innerHTML = items.join('');
  }
}

function renderStoredStatuses() {
  if (latestDeviceData !== null) renderBatteryPill(latestDeviceData);
  if (latestDiscordData !== null) renderDiscordUI(latestDiscordData);
  if (latestWhatsappData !== null) renderWhatsappUI(latestWhatsappData);
}

function startFirebaseStream(path, onData) {
  if (typeof EventSource === 'undefined') return;
  try {
    const es = new EventSource(`${FIREBASE_DB_URL}${path}.json`);
    const handleEvent = (ev) => {
      try {
        const parsed = JSON.parse(ev.data);
        if (!parsed) return;
        if (parsed.path === '/' || parsed.path === undefined) {
          onData(parsed.data !== undefined ? parsed.data : parsed);
        } else {
          fetch(`${FIREBASE_DB_URL}${path}.json`)
            .then(r => r.json())
            .then(full => onData(full))
            .catch(() => {});
        }
      } catch (e) {}
    };
    es.addEventListener('put', handleEvent);
    es.addEventListener('patch', handleEvent);
  } catch (e) {}
}

function initRealtimeData() {
  if (document.getElementById('batteryText')) {
    fetch(`${FIREBASE_DB_URL}/device.json`)
      .then(r => r.json())
      .then(data => {
        latestDeviceData = data;
        renderBatteryPill(data);
      })
      .catch(() => {});

    startFirebaseStream('/device', (data) => {
      latestDeviceData = data;
      renderBatteryPill(data);
    });

    setInterval(() => {
      if (latestDeviceData) renderBatteryPill(latestDeviceData);
    }, 15000);
  }

  if (document.getElementById('discordStatusText')) {
    fetch(`${FIREBASE_DB_URL}/discord.json`)
      .then(r => r.json())
      .then(fbData => {
        latestDiscordData = fbData || {};
        renderDiscordUI(latestDiscordData);
      })
      .catch(() => {});

    startFirebaseStream('/discord', (fbData) => {
      latestDiscordData = Object.assign({}, latestDiscordData, fbData);
      renderDiscordUI(latestDiscordData);
    });

    function syncLanyardPresence(d) {
      if (!d) return;
      const st = d.discord_status || 'offline';
      const now = Date.now();
      const prevStatus = latestDiscordData ? latestDiscordData.status : null;
      let ts = latestDiscordData ? latestDiscordData.lastSeenTs : 0;

      if (st === 'online' || st === 'idle' || st === 'dnd' || (prevStatus && prevStatus !== 'offline' && st === 'offline')) {
        ts = now;
        fetch(`${FIREBASE_DB_URL}/discord.json`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: st, lastSeenTs: ts })
        }).catch(() => {});
      }

      latestDiscordData = Object.assign({}, latestDiscordData, { status: st, lastSeenTs: ts });
      renderDiscordUI(latestDiscordData);
    }

    fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`)
      .then(r => r.json())
      .then(res => {
        if (res && res.success && res.data) syncLanyardPresence(res.data);
      })
      .catch(() => {});

    try {
      const ws = new WebSocket('wss://api.lanyard.rest/socket');
      let hb = null;
      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.op === 1 && msg.d && msg.d.heartbeat_interval) {
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_USER_ID } }));
          hb = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
          }, msg.d.heartbeat_interval);
        } else if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')) {
          syncLanyardPresence(msg.d);
        }
      };
      ws.onclose = () => { if (hb) clearInterval(hb); };
    } catch (e) {}
  }

  if (document.getElementById('waStatusText')) {
    fetch(`${FIREBASE_DB_URL}/whatsapp.json`)
      .then(r => r.json())
      .then(data => {
        latestWhatsappData = data || {};
        renderWhatsappUI(latestWhatsappData);
      })
      .catch(() => {});

    startFirebaseStream('/whatsapp', (data) => {
      latestWhatsappData = Object.assign({}, latestWhatsappData, data);
      renderWhatsappUI(latestWhatsappData);
    });
  }
}

function initBirthdayCountdown() {
  const daysEl = document.getElementById('cdDays');
  if (!daysEl) return;

  function updateCountdown() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(Date.UTC(year, 8, 10, 0, 0, 0));
    if (now.getTime() >= target.getTime()) {
      target = new Date(Date.UTC(year + 1, 8, 10, 0, 0, 0));
    }
    const diff = Math.max(0, target.getTime() - now.getTime());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

async function initBlogList() {
  const container = document.getElementById('blogListContainer');
  if (!container) return;

  const lang = getCurrentLang();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const posts = [];

  for (let i = 1; i <= 50; i++) {
    const fileName = `blog${i}.html`;
    try {
      const res = await fetch(`./${fileName}`);
      if (!res.ok) break;
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const titleEl = doc.querySelector('.blog-post-title');
      const bodyEl = doc.querySelector('.blog-post-body');
      const imgEl = doc.querySelector('.blog-post-thumb');
      const title = titleEl ? titleEl.textContent.trim() : `Blog Post ${i}`;
      const body = bodyEl ? bodyEl.textContent.trim() : '';
      const imgSrc = imgEl ? imgEl.getAttribute('src') : '';
      posts.push({ fileName, title, body, imgSrc });
    } catch (e) {
      break;
    }
  }

  if (posts.length === 0) {
    container.innerHTML = `<article class="bento-card col-12"><p data-i18n="blog_empty">${dict.blog_empty}</p></article>`;
    return;
  }

  container.innerHTML = posts.map(post => {
    const thumbHtml = post.imgSrc
      ? `<img class="blog-card-thumb" src="${post.imgSrc}" alt="${post.title}" loading="lazy" decoding="async" onerror="this.style.display='none'">`
      : '';
    return `
      <article class="bento-card col-12">
        <div class="blog-card-header">
          ${thumbHtml}
          <h2 class="section-title" style="margin-bottom:0;" data-auto-translate="true">${post.title}</h2>
        </div>
        <p class="blog-preview-text" data-auto-translate="true">${post.body}</p>
        <a class="action-pill-btn" href="./${post.fileName}" data-i18n="blog_read_more">${dict.blog_read_more}</a>
      </article>
    `;
  }).join('');

  applyLanguage(getCurrentLang());
}

document.addEventListener('DOMContentLoaded', () => {
  registerServiceWorker();
  injectLayoutChrome();
  initFlipCard();
  initWeatherCanvas();
  initRealtimeData();
  initBirthdayCountdown();
  initBlogList();
  applyLanguage(getCurrentLang());
});
