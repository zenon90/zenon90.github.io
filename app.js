const FIREBASE_DB_URL = 'https://elite-20b16-default-rtdb.firebaseio.com';
const DISCORD_USER_ID = '1566450003562598551';

const ICONS = {
  menu: '<svg class="neon-icon" width="22" height="22" viewBox="0 0 24 24" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  close: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  home: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  about: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-4 14.2-4 16 0"/></svg>',
  coding: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  works: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  blog: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M4 4h16v16H4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/></svg>',
  discord: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="4"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/></svg>',
  whatsapp: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>',
  chess: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M9 3h6l-1 4h2l-2 5h2l1 5H7l1-5h2L8 7h2L9 3z"/><line x1="5" y1="21" x2="19" y2="21"/><line x1="6" y1="17" x2="18" y2="17"/></svg>',
  lang: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  contact: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  follow: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>',
  heart: '<svg class="pulse-heart" width="16" height="16" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  bolt: '<svg width="11" height="11" viewBox="0 0 24 24" fill="#d580ff"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  shield: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><path d="M12 2l8 4v6c0 5.5-3.8 10-8 11-4.2-1-8-5.5-8-11V6l8-4z"/><polyline points="9 12 11 14 15 10"/></svg>',
  weather_sun: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>',
  weather_night: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  weather_cloud: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/></svg>',
  weather_rain: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><path d="M16 13v8"/><path d="M8 13v8"/><path d="M12 15v8"/><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/></svg>',
  weather_snow: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
  weather_wind: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>'
};

const TRANSLATIONS = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_coding: 'Coding',
    nav_works: 'Works',
    nav_blog: 'Blog',
    nav_discord: 'Discord',
    nav_whatsapp: 'WhatsApp',
    nav_chess: 'Chess',
    nav_lang: 'Language (العربية)',
    nav_contact: 'Talk to me',
    nav_follow: 'Follow me',
    hero_avatar_caption: 'Current Avatar',
    hero_logo_caption: 'Brand Logo',
    hero_bio: 'Software developer, 17 years old, Egyptian, learned 20 programming languages, Muslim.',
    hero_more_about: 'More about me',
    battery_updating: 'Updating ...',
    about_intro: 'Hello, I am Fares Khalil El-Sharaby, known as Zenon, a 17-year-old Egyptian software developer.',
    about_hobbies_title: 'My Hobbies',
    about_hobbies_1: 'Reading.',
    about_hobbies_2: 'Programming.',
    about_hobbies_3: 'Video games.',
    about_age_title: 'Age',
    about_age_val: '17 years old',
    about_birth_val: '14/02/2010',
    about_countdown_label: 'Time remaining until my next birthday',
    about_study_title: 'Education',
    about_study_1: 'I study at the General Secondary School in El-Hawamdeyya, Giza Governorate.',
    about_study_2: 'Second year of secondary school, Engineering and Computer Science track.',
    about_study_3: 'I love Chemistry, Physics, Biology, Programming, and Arabic Grammar.',
    about_goals_title: 'Current Goals',
    about_goals_1: 'Entering the Faculty of Engineering at Cairo University, Mechatronics program.',
    about_goals_2: 'Winning first place in the 2027 Egyptian competitions.',
    about_goals_3: 'Developing the Bytox programming language for bots.',
    coding_usage: 'My Usage',
    coding_other: '4% Other languages',
    coding_learned: 'Languages I Learned',
    coding_learning: 'Languages I Am Learning',
    coding_own: 'My Own Languages',
    coding_own_empty: 'Not available yet',
    coding_frameworks: 'Frameworks',
    coding_backend: 'Backend & Data',
    coding_ai: 'Artificial Intelligence',
    coding_tools: 'Tools',
    contact_title: 'Talk to me',
    follow_title: 'Follow me',
    blog_title: 'Blog',
    blog_read_more: 'Read full post',
    discord_title: 'Discord Profile',
    discord_chat_btn: 'Chat',
    discord_online: 'Online now',
    discord_idle: 'Last seen (Online)',
    discord_offline: 'Last seen (Offline)',
    discord_badges: 'Badges & Subscription',
    discord_bio_title: 'About Me',
    whatsapp_title: 'WhatsApp Profile',
    whatsapp_chat_btn: 'Chat',
    whatsapp_add_btn: 'Add Contact',
    whatsapp_catalog_btn: 'View Catalog',
    whatsapp_badges: 'Verification & Protection',
    whatsapp_bio_title: 'Bio',
    chess_title: 'Chess.com Profile',
    chess_friend_btn: 'Send Friend Request',
    chess_challenge_btn: 'Challenge',
    chess_online: 'Online now',
    chess_offline: 'Last seen',
    chess_fights_title: 'Competitions 2027',
    chess_fights_sub: 'Match history and results',
    chess_videos_title: 'Videos',
    chess_videos_sub: 'Chess clips on TikTok',
    chess_back_profile: 'Back to Chess Profile',
    chess_back_fights: 'Back to Competitions',
    chess_opponent_label: 'Opponent Name',
    chess_result_label: 'Result',
    chess_time_label: 'Time Taken',
    chess_result_win: 'Won',
    chess_result_loss: 'Lost',
    chess_result_draw: 'Draw'
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'عني',
    nav_coding: 'البرمجة',
    nav_works: 'الأعمال',
    nav_blog: 'المدونة',
    nav_discord: 'ديسكورد',
    nav_whatsapp: 'واتساب',
    nav_chess: 'شطرنج',
    nav_lang: 'اللغة (English)',
    nav_contact: 'تواصل',
    nav_follow: 'تابعني',
    hero_avatar_caption: 'الصورة الرمزية الحالية',
    hero_logo_caption: 'شعار العلامة التجارية',
    hero_bio: 'مطور برامج ، 17 سنة ، مصري ، متعلم 20 لغة برمجه ، مسلم .',
    hero_more_about: 'للمزيد عني',
    battery_updating: 'جاري التحديث ...',
    about_intro: 'مرحباً ، أنا فارس خليل الشرابي ، ملقب ب زينون ، مطور برامج يبلغ من العمر 17 عاماً ، مصري .',
    about_hobbies_title: 'هواياتي',
    about_hobbies_1: 'القراءة .',
    about_hobbies_2: 'البرمجة .',
    about_hobbies_3: 'العاب الفيديو .',
    about_age_title: 'العمر',
    about_age_val: '17 عام',
    about_birth_val: '14/02/2010',
    about_countdown_label: 'الباقي على يوم ميلادي',
    about_study_title: 'الدراسة',
    about_study_1: 'أدرس في المدرسة الثانوية العامة بمدينة الحوامدية ، محافظة الجيزة .',
    about_study_2: 'الصف الثاني الثانوي ، مسار هندسة و علوم الحاسب .',
    about_study_3: 'أحب الكيمياء ، الفيزياء ، الأحياء ، البرمجه ، النحو العربي .',
    about_goals_title: 'أهدافي الحالية',
    about_goals_1: 'دخول كلية الهندسة بجامعة القاهرة برنامج ميكاترونكس .',
    about_goals_2: 'الفوز في المنافسات المصرية لعام 2027 بالمركز الاول .',
    about_goals_3: 'تطوير لغة Bytox للبوتات .',
    coding_usage: 'استخدامي',
    coding_other: '4% لغات اخرى',
    coding_learned: 'لغات تعلمتها',
    coding_learning: 'لغات اتعلمها',
    coding_own: 'لغاتي',
    coding_own_empty: 'غير متوفرة بعد',
    coding_frameworks: 'الأطر',
    coding_backend: 'الواجهات الخلفية و البيانات',
    coding_ai: 'الذكاء الاصطناعي',
    coding_tools: 'الادوات',
    contact_title: 'تواصل معي',
    follow_title: 'تابعني',
    blog_title: 'المدونة',
    blog_read_more: 'قراءة التدوينة كاملة',
    discord_title: 'ملفي الشخصي على ديسكورد',
    discord_chat_btn: 'محادثة',
    discord_online: 'متصل الآن',
    discord_idle: 'اخر ظهور (متصل بالانترنت)',
    discord_offline: 'اخر ظهور (غير متصل بالانترنت)',
    discord_badges: 'الشارات ونوع الاشتراك',
    discord_bio_title: 'الوصف',
    whatsapp_title: 'ملفي الشخصي على واتساب',
    whatsapp_chat_btn: 'محادثة',
    whatsapp_add_btn: 'اضافة جهة اتصال',
    whatsapp_catalog_btn: 'عرض الكتالوج',
    whatsapp_badges: 'الشارات والحماية',
    whatsapp_bio_title: 'النبذة التعريفية',
    chess_title: 'ملفي الشخصي على شطرنج',
    chess_friend_btn: 'ارسال طلب صداقه',
    chess_challenge_btn: 'منافسة',
    chess_online: 'متصل الآن',
    chess_offline: 'اخر ظهور',
    chess_fights_title: 'المنافسات 2027',
    chess_fights_sub: 'سجل المباريات والنتائج',
    chess_videos_title: 'الفيديوهات',
    chess_videos_sub: 'مقاطع الشطرنج على تيك توك',
    chess_back_profile: 'العودة إلى ملف الشطرنج',
    chess_back_fights: 'العودة إلى المنافسات',
    chess_opponent_label: 'اسم المنافس',
    chess_result_label: 'النتيجة',
    chess_time_label: 'الوقت المستغرق',
    chess_result_win: 'فزت',
    chess_result_loss: 'خسرت',
    chess_result_draw: 'تعادل'
  }
};

function getBasePath() {
  const depth = Math.max(0, parseInt(document.body.getAttribute('data-depth') || '0', 10) || 0);
  if (depth === 0) return '.';
  return Array(depth).fill('..').join('/');
}

function getLogoSrc() {
  const existingLogo = document.querySelector('.topbar-logo, .footer-brand img');
  if (existingLogo && existingLogo.getAttribute('src')) {
    return existingLogo.getAttribute('src');
  }
  const base = getBasePath();
  return `${base}/logo.png`;
}

function registerOfflineWorker() {
  if ('serviceWorker' in navigator) {
    const base = getBasePath();
    navigator.serviceWorker.register(`${base}/sw.js`).catch(() => {});
  }
}

function ensureFavicon() {
  const logoSrc = getLogoSrc();
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = logoSrc.endsWith('.webp') ? 'image/webp' : 'image/png';
  link.href = logoSrc;
}

function getCurrentLang() {
  return localStorage.getItem('zenon_lang') || 'en';
}

function applyLanguage(lang) {
  localStorage.setItem('zenon_lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  translateDynamicNodes(lang);
}

async function autoTranslateText(text, targetLang) {
  if (!text || !text.trim()) return text;
  const cacheKey = `tr_${targetLang}_${btoa(unescape(encodeURIComponent(text.slice(0, 80))))}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) return cached;
  try {
    const sl = targetLang === 'en' ? 'ar' : 'en';
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    const translated = data[0].map((part) => part[0]).join('');
    localStorage.setItem(cacheKey, translated);
    return translated;
  } catch (e) {
    return text;
  }
}

async function translateDynamicNodes(lang) {
  const nodes = document.querySelectorAll('[data-auto-translate]');
  for (const node of nodes) {
    const original = node.getAttribute('data-original-text') || node.textContent.trim();
    node.setAttribute('data-original-text', original);
    const isArabic = /[؀-ۿ]/.test(original);
    if ((lang === 'en' && isArabic) || (lang === 'ar' && !isArabic)) {
      node.textContent = await autoTranslateText(original, lang);
    } else {
      node.textContent = original;
    }
  }
}

function formatExactLastSeen(ts, fallbackStr, lang) {
  if (!ts && !fallbackStr) return '';
  if (ts) {
    const d = new Date(Number(ts));
    if (!isNaN(d.getTime())) {
      const locale = lang === 'ar' ? 'ar-EG' : 'en-GB';
      return ' : ' + d.toLocaleString(locale, {
        timeZone: 'Africa/Cairo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    }
  }
  return fallbackStr ? ` : ${fallbackStr}` : '';
}

function subscribeFirebaseStream(path, onUpdate) {
  let state = {};
  const applyPatch = (patchPath, data) => {
    if (!patchPath || patchPath === '/') {
      state = (data && typeof data === 'object') ? data : {};
    } else {
      const keys = patchPath.replace(/^\//, '').split('/');
      let curr = state;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!curr[keys[i]] || typeof curr[keys[i]] !== 'object') {
          curr[keys[i]] = {};
        }
        curr = curr[keys[i]];
      }
      const lastKey = keys[keys.length - 1];
      if (data === null) {
        delete curr[lastKey];
      } else if (typeof data === 'object' && !Array.isArray(data) && curr[lastKey] && typeof curr[lastKey] === 'object') {
        curr[lastKey] = { ...curr[lastKey], ...data };
      } else {
        curr[lastKey] = data;
      }
    }
    onUpdate({ ...state });
  };

  if (typeof EventSource !== 'undefined') {
    const es = new EventSource(`${FIREBASE_DB_URL}/${path}.json`);
    const handleEvent = (e) => {
      try {
        const parsed = JSON.parse(e.data);
        if (parsed) {
          applyPatch(parsed.path, parsed.data);
        }
      } catch (err) {}
    };
    es.addEventListener('put', handleEvent);
    es.addEventListener('patch', handleEvent);
    return () => es.close();
  }

  const poll = async () => {
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`);
      const data = await res.json();
      if (data) onUpdate(data);
    } catch (e) {}
  };
  poll();
  const id = setInterval(poll, 3000);
  return () => clearInterval(id);
}

function renderShell() {
  const base = getBasePath();
  const logoSrc = getLogoSrc();

  if (!document.querySelector('.topbar')) {
    const headerHTML = `
      <header class="topbar">
        <a class="topbar-logo-link" href="https://zenon90.github.io">
          <img class="topbar-logo" src="${logoSrc}" alt="Zenon Logo" decoding="async">
        </a>
        <span class="topbar-name">zenon</span>
        <button class="sidebar-toggle" id="openSidebarBtn" aria-label="Menu">${ICONS.menu}</button>
      </header>
    `;
    document.body.insertAdjacentHTML('afterbegin', headerHTML);
  }

  if (!document.getElementById('sidebarDrawer')) {
    const drawerHTML = `
      <div class="sidebar-overlay" id="sidebarOverlay"></div>
      <aside class="sidebar" id="sidebarDrawer">
        <div class="sidebar-header">
          <span class="topbar-name">zenon</span>
          <button class="sidebar-close" id="closeSidebarBtn" aria-label="Close">${ICONS.close}</button>
        </div>
        <a class="nav-item" href="${base}/">${ICONS.home}<span data-i18n="nav_home">Home</span></a>
        <a class="nav-item" href="${base}/about/">${ICONS.about}<span data-i18n="nav_about">About</span></a>
        <a class="nav-item" href="${base}/coding/">${ICONS.coding}<span data-i18n="nav_coding">Coding</span></a>
        <a class="nav-item" href="https://zenon90.github.io/works">${ICONS.works}<span data-i18n="nav_works">Works</span></a>
        <a class="nav-item" href="${base}/blog/">${ICONS.blog}<span data-i18n="nav_blog">Blog</span></a>
        <a class="nav-item" href="${base}/discord/">${ICONS.discord}<span data-i18n="nav_discord">Discord</span></a>
        <a class="nav-item" href="${base}/whatsapp/">${ICONS.whatsapp}<span data-i18n="nav_whatsapp">WhatsApp</span></a>
        <a class="nav-item" href="${base}/chess/">${ICONS.chess}<span data-i18n="nav_chess">Chess</span></a>
        <button class="nav-item" id="langSwitchBtn" type="button">${ICONS.lang}<span data-i18n="nav_lang">Language</span></button>
        <a class="nav-item" href="${base}/contact/">${ICONS.contact}<span data-i18n="nav_contact">Talk to me</span></a>
        <a class="nav-item" href="${base}/follow/">${ICONS.follow}<span data-i18n="nav_follow">Follow me</span></a>
      </aside>
    `;
    const topbar = document.querySelector('.topbar');
    if (topbar) {
      topbar.insertAdjacentHTML('afterend', drawerHTML);
    } else {
      document.body.insertAdjacentHTML('afterbegin', drawerHTML);
    }
  } else {
    const drawer = document.getElementById('sidebarDrawer');
    if (!drawer.querySelector(`a[href*="/chess"]`)) {
      const waLink = drawer.querySelector(`a[href*="/whatsapp"]`);
      const chessLinkHTML = `<a class="nav-item" href="${base}/chess/">${ICONS.chess}<span data-i18n="nav_chess">Chess</span></a>`;
      if (waLink) {
        waLink.insertAdjacentHTML('afterend', chessLinkHTML);
      } else {
        drawer.insertAdjacentHTML('beforeend', chessLinkHTML);
      }
    }
  }

  if (!document.querySelector('.site-footer')) {
    const footerHTML = `
      <footer class="site-footer">
        <a class="footer-hand-link" href="https://zenon90.github.io/docs/no-ai">
          <span>made fully by hand with zero AI-generated code</span>
          ${ICONS.heart}
        </a>
        <div class="footer-brand">
          <img src="${logoSrc}" alt="Zenon" loading="lazy" decoding="async">
          <span>zenon90.github.io</span>
        </div>
        <div>zenon 90 © 2026 - 2027</div>
      </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHTML);
  }

  const openBtn = document.getElementById('openSidebarBtn');
  const closeBtn = document.getElementById('closeSidebarBtn');
  const overlay = document.getElementById('sidebarOverlay');
  const drawer = document.getElementById('sidebarDrawer');

  const toggleDrawer = (state) => {
    if (drawer) drawer.classList.toggle('open', state);
    if (overlay) overlay.classList.toggle('active', state);
  };

  if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
  if (overlay) overlay.addEventListener('click', () => toggleDrawer(false));

  const langBtn = document.getElementById('langSwitchBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const nextLang = getCurrentLang() === 'en' ? 'ar' : 'en';
      applyLanguage(nextLang);
      toggleDrawer(false);
    });
  }
}

function initHomeFeatures() {
  const flipInner = document.getElementById('heroFlipInner');
  if (flipInner) {
    setInterval(() => {
      flipInner.classList.toggle('flipped');
    }, 5000);
  }

  const batteryText = document.getElementById('batteryText');
  const batteryFill = document.getElementById('batteryFill');
  const batteryBolt = document.getElementById('batteryBolt');
  if (!batteryText) return;

  let latestDevice = null;

  const renderBattery = () => {
    if (!navigator.onLine) {
      batteryText.textContent = TRANSLATIONS[getCurrentLang()].battery_updating;
      batteryFill.style.width = '0%';
      batteryBolt.classList.remove('visible');
      return;
    }
    const onlineThreshold = 180000;
    const isRecent = latestDevice && latestDevice.updatedAt && (Date.now() - Number(latestDevice.updatedAt) < onlineThreshold);
    if (!latestDevice || typeof latestDevice.level !== 'number' || !isRecent) {
      batteryText.textContent = TRANSLATIONS[getCurrentLang()].battery_updating;
      batteryFill.style.width = '0%';
      batteryBolt.classList.remove('visible');
      return;
    }
    const level = Math.max(0, Math.min(100, latestDevice.level));
    batteryText.textContent = `${level}%`;
    batteryFill.style.width = `${level}%`;
    batteryBolt.classList.toggle('visible', Boolean(latestDevice.charging));
  };

  subscribeFirebaseStream('device', (data) => {
    latestDevice = data;
    renderBattery();
  });

  setInterval(renderBattery, 15000);
}

function initWeatherAtmosphere() {
  const canvas = document.createElement('canvas');
  canvas.id = 'weatherCanvas';
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '1';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let mode = 'mist';
  let particles = [];
  let clouds = [];
  let sunWavePhase = 0;
  let sunriseMs = null;
  let sunsetMs = null;

  const updateWeatherPillUI = (temp, weatherMode) => {
    const tempEl = document.getElementById('weatherTempText');
    const iconSlot = document.getElementById('weatherIconSlot');
    if (tempEl && typeof temp === 'number') {
      tempEl.textContent = `${Math.round(temp)}°C`;
    }
    if (iconSlot) {
      const iconMap = {
        clear: ICONS.weather_sun,
        night: ICONS.weather_night,
        mist: ICONS.weather_cloud,
        rain: ICONS.weather_rain,
        snow: ICONS.weather_snow,
        wind: ICONS.weather_wind
      };
      iconSlot.innerHTML = iconMap[weatherMode] || ICONS.weather_cloud;
    }
  };

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const resolveWeatherMode = (cw) => {
    if (!cw) return 'mist';
    const code = Number(cw.weathercode);
    const temp = Number(cw.temperature);
    const wind = Number(cw.windspeed);
    const isDay = Number(cw.is_day) === 1;
    if ([71, 73, 75, 77, 85, 86].includes(code) || temp <= 5) return 'snow';
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) return 'rain';
    if (wind >= 26) return 'wind';
    if ([2, 3, 45, 48].includes(code)) return 'mist';
    return isDay ? 'clear' : 'night';
  };

  const buildClouds = () => {
    clouds = [];
    const cloudCount = 12;
    for (let i = 0; i < cloudCount; i++) {
      const scale = 0.7 + Math.random() * 0.9;
      clouds.push({
        x: Math.random() * (width + 400) - 200,
        y: Math.random() * (height * 0.85),
        scale: scale,
        speed: 0.25 + Math.random() * 0.45,
        puffs: [
          { dx: 0, dy: 0, r: 55 * scale },
          { dx: 45 * scale, dy: -12 * scale, r: 65 * scale },
          { dx: 95 * scale, dy: -5 * scale, r: 58 * scale },
          { dx: 135 * scale, dy: 8 * scale, r: 45 * scale },
          { dx: -40 * scale, dy: 10 * scale, r: 42 * scale },
          { dx: 30 * scale, dy: 18 * scale, r: 50 * scale },
          { dx: 80 * scale, dy: 18 * scale, r: 48 * scale }
        ]
      });
    }
  };

  const buildParticles = (newMode) => {
    mode = newMode;
    particles = [];
    clouds = [];

    if (mode === 'clear') {
      return;
    }

    if (mode === 'mist') {
      buildClouds();
      return;
    }

    const count = mode === 'rain' ? 50 : 28;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: mode === 'snow' ? 2.5 + Math.random() * 3 : 1.5 + Math.random() * 2,
        vx: mode === 'wind' ? 2.2 + Math.random() * 2 : (mode === 'rain' ? -1.1 : (Math.random() - 0.5) * 0.45),
        vy: mode === 'rain' ? 6.5 + Math.random() * 4 : (0.45 + Math.random() * 0.8),
        alpha: 0.25 + Math.random() * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025
      });
    }
  };

  const getSolarProgress = () => {
    const now = Date.now();
    if (sunriseMs && sunsetMs && sunsetMs > sunriseMs) {
      return Math.max(0, Math.min(1, (now - sunriseMs) / (sunsetMs - sunriseMs)));
    }
    const cairoParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(new Date());
    const h = Number(cairoParts.find((p) => p.type === 'hour').value);
    const m = Number(cairoParts.find((p) => p.type === 'minute').value);
    const currentHours = h + m / 60;
    return Math.max(0, Math.min(1, (currentHours - 6) / 12));
  };

  const drawPurpleSunAndFlowingWaves = () => {
    sunWavePhase += 0.018;
    const progress = getSolarProgress();

    const startX = width - 14;
    const endX = 14;
    const sunX = startX - progress * (startX - endX);
    const arcLift = Math.sin(progress * Math.PI) * 14;
    const sunY = -4 - arcLift * 0.3;

    ctx.save();

    const ambientRadius = Math.max(width, height) * 0.95;
    const ambientGlow = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, ambientRadius);
    ambientGlow.addColorStop(0, 'rgba(195, 75, 255, 0.26)');
    ambientGlow.addColorStop(0.35, 'rgba(169, 41, 255, 0.12)');
    ambientGlow.addColorStop(0.7, 'rgba(110, 15, 185, 0.04)');
    ambientGlow.addColorStop(1, 'rgba(73, 0, 122, 0)');
    ctx.fillStyle = ambientGlow;
    ctx.fillRect(0, 0, width, height);

    const ribbonCount = 7;
    const maxLen = Math.max(width, height) * 1.25;
    const steps = 28;

    for (let r = 0; r < ribbonCount; r++) {
      const baseAngle = Math.PI * 0.14 + (r / (ribbonCount - 1)) * (Math.PI * 0.72);
      const waveFreq = 0.0085 + (r % 3) * 0.0022;
      const waveAmp = 24 + (r % 4) * 11;
      const speedMult = 1 + (r % 3) * 0.28;
      const phaseOffset = r * 1.15;
      const ribbonWidth = 34 + (r % 3) * 18;
      const alphaPulse = 0.075 + 0.035 * Math.sin(sunWavePhase * 1.2 + r);

      const upperPoints = [];
      const lowerPoints = [];

      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const dist = t * maxLen;
        const sway = Math.sin(dist * waveFreq - sunWavePhase * speedMult + phaseOffset) * waveAmp * t;
        const perpAngle = baseAngle + Math.PI / 2;

        const cx = sunX + Math.cos(baseAngle) * dist + Math.cos(perpAngle) * sway;
        const cy = sunY + Math.sin(baseAngle) * dist + Math.sin(perpAngle) * sway;

        const halfThickness = (ribbonWidth * (0.25 + t * 1.45)) * 0.5;
        upperPoints.push({
          x: cx + Math.cos(perpAngle) * halfThickness,
          y: cy + Math.sin(perpAngle) * halfThickness
        });
        lowerPoints.push({
          x: cx - Math.cos(perpAngle) * halfThickness,
          y: cy - Math.sin(perpAngle) * halfThickness
        });
      }

      const endXPt = sunX + Math.cos(baseAngle) * maxLen;
      const endYPt = sunY + Math.sin(baseAngle) * maxLen;
      const ribbonGrad = ctx.createLinearGradient(sunX, sunY, endXPt, endYPt);
      ribbonGrad.addColorStop(0, `rgba(220, 120, 255, ${alphaPulse * 1.75})`);
      ribbonGrad.addColorStop(0.45, `rgba(169, 41, 255, ${alphaPulse})`);
      ribbonGrad.addColorStop(0.85, `rgba(120, 20, 200, ${alphaPulse * 0.35})`);
      ribbonGrad.addColorStop(1, 'rgba(73, 0, 122, 0)');

      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      for (let s = 0; s < upperPoints.length; s++) {
        ctx.lineTo(upperPoints[s].x, upperPoints[s].y);
      }
      for (let s = lowerPoints.length - 1; s >= 0; s--) {
        ctx.lineTo(lowerPoints[s].x, lowerPoints[s].y);
      }
      ctx.closePath();
      ctx.fillStyle = ribbonGrad;
      ctx.fill();
    }

    const haloGrad = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 54);
    haloGrad.addColorStop(0, 'rgba(235, 165, 255, 0.72)');
    haloGrad.addColorStop(0.45, 'rgba(186, 65, 255, 0.34)');
    haloGrad.addColorStop(0.8, 'rgba(130, 20, 210, 0.1)');
    haloGrad.addColorStop(1, 'rgba(73, 0, 122, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 54, 0, Math.PI * 2);
    ctx.fill();

    const coreGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 20);
    coreGrad.addColorStop(0, 'rgba(248, 215, 255, 0.96)');
    coreGrad.addColorStop(0.65, 'rgba(195, 80, 255, 0.85)');
    coreGrad.addColorStop(1, 'rgba(169, 41, 255, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const drawDriftingClouds = () => {
    ctx.save();
    ctx.globalAlpha = 0.75;

    for (const c of clouds) {
      c.x += c.speed;

      const cloudSpan = 220 * c.scale;
      if (c.x - cloudSpan > width) {
        c.x = -cloudSpan;
        c.y = Math.random() * (height * 0.85);
      }

      for (const puff of c.puffs) {
        const px = c.x + puff.dx;
        const py = c.y + puff.dy;
        const grad = ctx.createRadialGradient(px, py, puff.r * 0.15, px, py, puff.r);
        grad.addColorStop(0, 'rgba(205, 130, 255, 0.95)');
        grad.addColorStop(0.65, 'rgba(169, 65, 245, 0.65)');
        grad.addColorStop(1, 'rgba(130, 25, 210, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, puff.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  };

  const drawSnowflake = (p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.strokeStyle = `rgba(213, 128, 255, ${p.alpha})`;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(-p.r, 0);
      ctx.lineTo(p.r, 0);
      ctx.stroke();
    }
    ctx.restore();
  };

  const animate = () => {
    ctx.clearRect(0, 0, width, height);

    if (mode === 'clear') {
      drawPurpleSunAndFlowingWaves();
      requestAnimationFrame(animate);
      return;
    }

    if (mode === 'mist') {
      drawDriftingClouds();
      requestAnimationFrame(animate);
      return;
    }

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -15;
        p.x = Math.random() * width;
      } else if (p.y < -20) {
        p.y = height + 15;
        p.x = Math.random() * width;
      }
      if (p.x > width + 20) p.x = -15;
      if (p.x < -20) p.x = width + 15;

      if (mode === 'rain') {
        ctx.strokeStyle = `rgba(169, 41, 255, ${p.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 2.5, p.y + 11);
        ctx.stroke();
      } else if (mode === 'snow') {
        drawSnowflake(p);
      } else {
        const pulse = mode === 'night' ? 0.5 + 0.5 * Math.sin(p.angle * 3) : 1;
        ctx.fillStyle = `rgba(201, 107, 255, ${p.alpha * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(animate);
  };

  const cachedMode = localStorage.getItem('zenon_weather_mode_v4') || 'mist';
  const cachedTemp = localStorage.getItem('zenon_weather_temp_v4');
  const cachedSunrise = localStorage.getItem('zenon_weather_sunrise_v4');
  const cachedSunset = localStorage.getItem('zenon_weather_sunset_v4');
  if (cachedSunrise) sunriseMs = Number(cachedSunrise);
  if (cachedSunset) sunsetMs = Number(cachedSunset);

  buildParticles(cachedMode);
  updateWeatherPillUI(cachedTemp ? Number(cachedTemp) : null, cachedMode);
  animate();

  const syncWeather = async () => {
    try {
      const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=29.9000&longitude=31.2667&current_weather=true&daily=sunrise,sunset&timezone=Africa%2FCairo&forecast_days=1');
      const data = await res.json();
      if (data && data.daily && Array.isArray(data.daily.sunrise) && Array.isArray(data.daily.sunset)) {
        const sr = Date.parse(data.daily.sunrise[0]);
        const ss = Date.parse(data.daily.sunset[0]);
        if (!isNaN(sr) && !isNaN(ss)) {
          sunriseMs = sr;
          sunsetMs = ss;
          localStorage.setItem('zenon_weather_sunrise_v4', String(sr));
          localStorage.setItem('zenon_weather_sunset_v4', String(ss));
        }
      }
      if (data && data.current_weather) {
        const cw = data.current_weather;
        const nextMode = resolveWeatherMode(cw);
        localStorage.setItem('zenon_weather_mode_v4', nextMode);
        localStorage.setItem('zenon_weather_temp_v4', String(cw.temperature));
        updateWeatherPillUI(Number(cw.temperature), nextMode);
        if (nextMode !== mode) {
          buildParticles(nextMode);
        }
      }
    } catch (e) {}
  };

  syncWeather();
  setInterval(syncWeather, 900000);
}

function initBirthdayCountdown() {
  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMinutes');
  const sEl = document.getElementById('cdSeconds');
  if (!dEl) return;

  function updateCountdown() {
    const now = new Date();
    let targetYear = now.getFullYear();
    let nextBirthday = new Date(targetYear, 1, 14, 0, 0, 0);
    if (now >= nextBirthday) {
      nextBirthday = new Date(targetYear + 1, 1, 14, 0, 0, 0);
    }
    const diff = nextBirthday - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    dEl.textContent = String(days).padStart(2, '0');
    hEl.textContent = String(hours).padStart(2, '0');
    mEl.textContent = String(minutes).padStart(2, '0');
    sEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function initDiscordPage() {
  const container = document.getElementById('discordProfileRoot');
  if (!container) return;

  let fbData = {};
  let latestLanyard = {};

  const renderDiscord = () => {
    const d = latestLanyard;
    const user = d.discord_user || {};
    if (user.id && user.avatar) {
      document.getElementById('dcAvatar').src = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
    }

    let statusClass = 'presence-offline';
    let statusKey = 'discord_offline';
    if (d.discord_status === 'online' || d.discord_status === 'dnd') {
      statusClass = 'presence-online';
      statusKey = 'discord_online';
    } else if (d.discord_status === 'idle') {
      statusClass = 'presence-idle';
      statusKey = 'discord_idle';
    }

    const lastSeenText = formatExactLastSeen(fbData.lastSeenTs, fbData.lastSeen, getCurrentLang());
    const customStatus = (d.activities || []).find((a) => a.type === 4);
    const shortBio = customStatus && customStatus.state ? customStatus.state : (fbData.shortBio || '');
    const fullDesc = fbData.description || '';
    const badges = Array.isArray(fbData.badges) ? fbData.badges : [];

    document.getElementById('dcPresenceDot').className = `presence-dot ${statusClass}`;
    document.getElementById('dcDisplayName').textContent = user.global_name || user.username || 'zenon';
    document.getElementById('dcUsername').textContent = `@${user.username || 'zenon'}`;
    document.getElementById('dcStatusLabel').setAttribute('data-i18n', statusKey);
    document.getElementById('dcLastSeenExtra').textContent = statusKey !== 'discord_online' ? lastSeenText : '';
    document.getElementById('dcShortBio').textContent = shortBio;
    document.getElementById('dcDescription').textContent = fullDesc;

    const badgesWrap = document.getElementById('dcBadgesList');
    badgesWrap.innerHTML = badges.map((b) => `<span class="badge-chip">${ICONS.shield}<span>${b}</span></span>`).join('');
    applyLanguage(getCurrentLang());
  };

  subscribeFirebaseStream('discord', (data) => {
    fbData = data || {};
    renderDiscord();
  });

  if (typeof WebSocket !== 'undefined') {
    const connectLanyardWS = () => {
      const ws = new WebSocket('wss://api.lanyard.rest/socket');
      let hbInterval = null;
      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.op === 1 && msg.d && msg.d.heartbeat_interval) {
            ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_USER_ID } }));
            hbInterval = setInterval(() => {
              if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ op: 3 }));
              }
            }, msg.d.heartbeat_interval);
          } else if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')) {
            latestLanyard = msg.d || {};
            if (latestLanyard.discord_status === 'online' || latestLanyard.discord_status === 'idle') {
              const nowTs = Date.now();
              fbData.lastSeenTs = nowTs;
              fetch(`${FIREBASE_DB_URL}/discord.json`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ lastSeenTs: nowTs })
              }).catch(() => {});
            }
            renderDiscord();
          }
        } catch (e) {}
      };
      ws.onclose = () => {
        if (hbInterval) clearInterval(hbInterval);
        setTimeout(connectLanyardWS, 3000);
      };
    };
    connectLanyardWS();
  }
}

function initWhatsAppPage() {
  const container = document.getElementById('whatsappProfileRoot');
  if (!container) return;

  subscribeFirebaseStream('whatsapp', (data) => {
    const d = data || {};
    let statusClass = 'presence-offline';
    let statusKey = 'discord_offline';
    if (d.status === 'online') {
      statusClass = 'presence-online';
      statusKey = 'discord_online';
    } else if (d.status === 'idle') {
      statusClass = 'presence-idle';
      statusKey = 'discord_idle';
    }

    const lastSeenText = formatExactLastSeen(d.lastSeenTs, d.lastSeen, getCurrentLang());
    document.getElementById('waPresenceDot').className = `presence-dot ${statusClass}`;
    document.getElementById('waStatusLabel').setAttribute('data-i18n', statusKey);
    document.getElementById('waLastSeenExtra').textContent = statusKey !== 'discord_online' ? lastSeenText : '';
    document.getElementById('waShortBio').textContent = d.shortBio || '';
    document.getElementById('waDescription').textContent = d.description || '';

    const badges = [];
    if (d.metaVerified) badges.push('Meta Verified');
    if (d.metaOne) badges.push('Meta One');
    if (d.metaSafety) badges.push('Meta Safety');

    const badgesWrap = document.getElementById('waBadgesList');
    badgesWrap.innerHTML = badges.map((b) => `<span class="badge-chip">${ICONS.shield}<span>${b}</span></span>`).join('');
    applyLanguage(getCurrentLang());
  });
}

function initChessPage() {
  const profileRoot = document.getElementById('chessProfileRoot');
  if (profileRoot) {
    subscribeFirebaseStream('chess', (data) => {
      const d = data || {};
      const isOnline = d.status === 'online' || d.connected === true || d.isOnline === true;
      const dotEl = document.getElementById('chessPresenceDot') || document.querySelector('.chess-status-dot');
      const labelEl = document.getElementById('chessStatusLabel') || document.querySelector('.chess-status-text');
      const extraEl = document.getElementById('chessLastSeenExtra');

      if (dotEl) {
        dotEl.className = `presence-dot ${isOnline ? 'presence-online' : 'presence-offline'}`;
        dotEl.style.backgroundColor = isOnline ? '#22c55e' : '#a929ff';
      }

      const lastSeenText = formatExactLastSeen(d.lastSeenTs, d.lastSeen, getCurrentLang());
      if (labelEl) {
        if (extraEl) {
          labelEl.setAttribute('data-i18n', isOnline ? 'chess_online' : 'chess_offline');
          extraEl.textContent = isOnline ? '' : (lastSeenText || ' : --:--');
        } else {
          const lang = getCurrentLang();
          const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;
          labelEl.textContent = isOnline
            ? dict.chess_online
            : `${dict.chess_offline}${lastSeenText || ' : --:--'}`;
        }
      }
      applyLanguage(getCurrentLang());
    });
  }

  const fightsGrid = document.getElementById('chessFightsGrid');
  if (fightsGrid && fightsGrid.children.length === 0) {
    (async () => {
      let idx = 1;
      while (idx <= 50) {
        const fightUrl = `./fight${idx}.html`;
        try {
          const res = await fetch(fightUrl);
          if (!res.ok) break;
          const htmlText = await res.text();
          const doc = new DOMParser().parseFromString(htmlText, 'text/html');
          const titleEl = doc.querySelector('h1');
          if (!titleEl) break;
          const card = document.createElement('a');
          card.href = `./fight${idx}`;
          card.className = 'bento-card col-6';
          card.style.textDecoration = 'none';
          card.innerHTML = `<h3 class="card-title" data-auto-translate="true">${titleEl.textContent.trim()}</h3>`;
          fightsGrid.appendChild(card);
          idx++;
        } catch (e) {
          break;
        }
      }
      applyLanguage(getCurrentLang());
    })();
  }
}

async function initBlogListPage() {
  const grid = document.getElementById('blogCardsGrid');
  if (!grid) return;

  let index = 1;
  while (index <= 50) {
    const fileUrl = `./blog${index}.html`;
    try {
      const res = await fetch(fileUrl);
      if (!res.ok) break;
      const htmlText = await res.text();
      const doc = new DOMParser().parseFromString(htmlText, 'text/html');
      const titleEl = doc.querySelector('.blog-post-title');
      const bodyEl = doc.querySelector('.blog-post-body');
      const imgEl = doc.querySelector('.blog-post-hero-img');
      if (!titleEl || !bodyEl) break;

      const card = document.createElement('a');
      card.href = `./blog${index}`;
      card.className = 'bento-card col-6';
      card.style.textDecoration = 'none';
      const imgSrc = imgEl ? imgEl.getAttribute('src') : `./blog${index}.webp`;
      card.innerHTML = `
        <div class="blog-card-header-row">
          <img class="blog-card-thumb" src="${imgSrc}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">
          <h3 class="card-title" data-auto-translate="true">${titleEl.textContent.trim()}</h3>
        </div>
        <p class="blog-excerpt" data-auto-translate="true">${bodyEl.textContent.trim()}</p>
      `;
      grid.appendChild(card);
      index++;
    } catch (e) {
      break;
    }
  }
  applyLanguage(getCurrentLang());
}

document.addEventListener('DOMContentLoaded', () => {
  registerOfflineWorker();
  ensureFavicon();
  renderShell();
  const boltSlot = document.getElementById('batteryBolt');
  if (boltSlot) boltSlot.innerHTML = ICONS.bolt;
  applyLanguage(getCurrentLang());
  initHomeFeatures();
  initWeatherAtmosphere();
  initBirthdayCountdown();
  initDiscordPage();
  initWhatsAppPage();
  initChessPage();
  initBlogListPage();
});
