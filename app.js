const FIREBASE_DB_URL = 'https://zenon90-ebeb1-default-rtdb.firebaseio.com';
const DISCORD_USER_ID = '1566450003562598551';
const WEATHER_LAT = 29.9031;
const WEATHER_LON = 31.2611;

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
  lang: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  contact: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  follow: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>',
  heart: '<svg class="pulse-heart" width="16" height="16" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  bolt: '<svg width="11" height="11" viewBox="0 0 24 24" fill="#d580ff"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  shield: '<svg class="neon-icon" width="18" height="18" viewBox="0 0 24 24" stroke-width="2"><path d="M12 2l8 4v6c0 5.5-3.8 10-8 11-4.2-1-8-5.5-8-11V6l8-4z"/><polyline points="9 12 11 14 15 10"/></svg>',
  weather_clear: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  weather_night: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  weather_mist: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/></svg>',
  weather_rain: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9"/><line x1="8" y1="19" x2="8" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="16" y1="19" x2="16" y2="21"/></svg>',
  weather_snow: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>',
  weather_wind: '<svg class="neon-icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>'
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
    weather_clear: 'Clear',
    weather_night: 'Clear Night',
    weather_mist: 'Cloudy',
    weather_rain: 'Rainy',
    weather_snow: 'Snowy',
    weather_wind: 'Windy'
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'عني',
    nav_coding: 'البرمجة',
    nav_works: 'الأعمال',
    nav_blog: 'المدونة',
    nav_discord: 'ديسكورد',
    nav_whatsapp: 'واتساب',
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
    weather_clear: 'مشمس',
    weather_night: 'صافي ليلاً',
    weather_mist: 'غائم',
    weather_rain: 'ممطر',
    weather_snow: 'مثلج',
    weather_wind: 'عاصف'
  }
};

function getBasePath() {
  const depth = document.body.getAttribute('data-depth') || '0';
  return depth === '1' ? '..' : '.';
}

function applyBackgroundFix() {
  const base = getBasePath();
  let styleTag = document.getElementById('zenonDynamicBgStyle');
  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = 'zenonDynamicBgStyle';
    document.head.appendChild(styleTag);
  }
  styleTag.textContent = `body::before { background-image: linear-gradient(to bottom, rgba(7, 5, 12, 0.25) 0%, rgba(7, 5, 12, 0.65) 50%, rgba(0, 0, 0, 0.96) 85%, #000000 100%), url('${base}/back.png') !important; }`;
}

function ensureFavicon() {
  const base = getBasePath();
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/png';
  link.href = `${base}/logo.png`;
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
    const isArabic = /[\u0600-\u06FF]/.test(original);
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

function classifyWeatherEffect(code, windSpeed, temp, isDay) {
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86) || temp <= 3) {
    return 'snow';
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)) {
    return 'rain';
  }
  if (windSpeed >= 24) {
    return 'wind';
  }
  if (code === 45 || code === 48 || code === 2 || code === 3) {
    return 'mist';
  }
  if (isDay === 0) {
    return 'night';
  }
  return 'clear';
}

function updateWeatherBadge(mode, temp) {
  const iconSlot = document.getElementById('weatherIconSlot');
  const tempText = document.getElementById('weatherTempText');
  if (!iconSlot || !tempText) return;
  const iconKey = `weather_${mode}`;
  iconSlot.innerHTML = ICONS[iconKey] || ICONS.weather_clear;
  if (typeof temp === 'number') {
    tempText.innerHTML = `${Math.round(temp)}°C &bull; <span data-i18n="${iconKey}">${TRANSLATIONS[getCurrentLang()][iconKey]}</span>`;
  }
}

async function initWeatherParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'zenonWeatherCanvas';
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:2;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  let mode = 'clear';
  let currentTemp = null;
  try {
    const cachedRaw = sessionStorage.getItem('zenon_weather_mode_v4');
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw);
      if (Date.now() - parsed.ts < 900000) {
        mode = parsed.mode;
        currentTemp = parsed.temp;
      }
    }
    if (!cachedRaw || Date.now() - JSON.parse(cachedRaw).ts >= 900000) {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${WEATHER_LAT}&longitude=${WEATHER_LON}&current=temperature_2m,is_day,weather_code,wind_speed_10m`;
      const res = await fetch(url);
      const data = await res.json();
      if (data && data.current) {
        const c = data.current;
        currentTemp = c.temperature_2m;
        mode = classifyWeatherEffect(c.weather_code, c.wind_speed_10m, c.temperature_2m, c.is_day);
        sessionStorage.setItem('zenon_weather_mode_v4', JSON.stringify({ mode, temp: currentTemp, ts: Date.now() }));
      }
    }
  } catch (e) {
    mode = 'clear';
  }

  updateWeatherBadge(mode, currentTemp);

  const clouds = [];
  const fogLayers = [];
  const particles = [];

  if (mode === 'mist') {
    for (let i = 0; i < 8; i++) {
      clouds.push({
        x: (width / 7) * i - 60,
        y: 66 + Math.random() * 115,
        scale: 1.15 + Math.random() * 0.75,
        vx: 0.28 + Math.random() * 0.32,
        alpha: 0.28 + Math.random() * 0.12
      });
    }
    for (let j = 0; j < 11; j++) {
      fogLayers.push({
        x: Math.random() * width,
        y: (height / 10) * j + 30,
        rx: 280 + Math.random() * 220,
        ry: 65 + Math.random() * 45,
        vx: (j % 2 === 0 ? 1 : -1) * (0.32 + Math.random() * 0.35),
        alpha: 0.12 + Math.random() * 0.06
      });
    }
  } else {
    const countMap = { rain: 55, snow: 42, wind: 36, night: 34, clear: 30 };
    const total = countMap[mode] || 30;
    for (let i = 0; i < total; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.5 + Math.random() * 2.5,
        vx: mode === 'wind' ? (2.5 + Math.random() * 2.5) : (mode === 'rain' ? -0.6 : (-0.35 + Math.random() * 0.7)),
        vy: mode === 'rain' ? (5.5 + Math.random() * 4) : (mode === 'snow' ? (0.8 + Math.random() * 1.1) : (mode === 'clear' ? (-0.25 - Math.random() * 0.45) : (0.15 + Math.random() * 0.35))),
        alpha: 0.25 + Math.random() * 0.55,
        angle: Math.random() * Math.PI * 2,
        spin: -0.02 + Math.random() * 0.04
      });
    }
  }

  const drawCloudShape = (c) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    const grad = ctx.createRadialGradient(0, 0, 12, 0, 0, 135);
    grad.addColorStop(0, `rgba(195, 90, 255, ${c.alpha})`);
    grad.addColorStop(0.55, `rgba(140, 40, 210, ${c.alpha * 0.72})`);
    grad.addColorStop(1, 'rgba(73, 0, 122, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(-55, 8, 44, 0, Math.PI * 2);
    ctx.arc(-12, -10, 58, 0, Math.PI * 2);
    ctx.arc(38, -5, 50, 0, Math.PI * 2);
    ctx.arc(76, 12, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const drawFogWisp = (f) => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.scale(1, f.ry / f.rx);
    const grad = ctx.createRadialGradient(0, 0, 15, 0, 0, f.rx);
    grad.addColorStop(0, `rgba(185, 75, 255, ${f.alpha})`);
    grad.addColorStop(0.6, `rgba(125, 30, 195, ${f.alpha * 0.6})`);
    grad.addColorStop(1, 'rgba(73, 0, 122, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, f.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const drawSnowCrystal = (x, y, r) => {
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    ctx.stroke();
  };

  function animate() {
    ctx.clearRect(0, 0, width, height);

    if (mode === 'mist') {
      for (let j = 0; j < fogLayers.length; j++) {
        const f = fogLayers[j];
        f.x += f.vx;
        if (f.x - f.rx > width) f.x = -f.rx;
        if (f.x + f.rx < 0) f.x = width + f.rx;
        drawFogWisp(f);
      }
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.x += c.vx;
        if (c.x - 160 > width) {
          c.x = -160;
          c.y = 66 + Math.random() * 115;
        }
        drawCloudShape(c);
      }
      requestAnimationFrame(animate);
      return;
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;

      if (mode === 'snow') {
        p.x += Math.sin(p.angle) * 0.35;
      }

      if (p.y > height + 15) {
        p.y = -10;
        p.x = Math.random() * width;
      } else if (p.y < -15) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x > width + 15) p.x = -10;
      if (p.x < -15) p.x = width + 10;

      if (mode === 'rain') {
        ctx.strokeStyle = `rgba(181, 137, 214, ${p.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 1.5, p.y + 11);
        ctx.stroke();
      } else if (mode === 'snow') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.strokeStyle = `rgba(213, 128, 255, ${p.alpha})`;
        ctx.lineWidth = 1.1;
        drawSnowCrystal(0, 0, p.r + 2.2);
        ctx.restore();
      } else if (mode === 'wind') {
        ctx.fillStyle = `rgba(181, 137, 214, ${p.alpha * 0.85})`;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r * 2.2, p.r * 0.7, 0.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'night') {
        const pulse = 0.5 + 0.5 * Math.sin(p.angle * 2);
        ctx.fillStyle = `rgba(213, 128, 255, ${p.alpha * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(169, 41, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

function renderShell() {
  const base = getBasePath();
  const headerHTML = `
    <header class="topbar">
      <a class="topbar-logo-link" href="https://zenon90.github.io">
        <img class="topbar-logo" src="${base}/logo.png" alt="Zenon Logo">
      </a>
      <span class="topbar-name">zenon</span>
      <button class="sidebar-toggle" id="openSidebarBtn" aria-label="Menu">${ICONS.menu}</button>
    </header>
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
      <button class="nav-item" id="langSwitchBtn" type="button">${ICONS.lang}<span data-i18n="nav_lang">Language</span></button>
      <a class="nav-item" href="${base}/contact/">${ICONS.contact}<span data-i18n="nav_contact">Talk to me</span></a>
      <a class="nav-item" href="${base}/follow/">${ICONS.follow}<span data-i18n="nav_follow">Follow me</span></a>
    </aside>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <a class="footer-hand-link" href="https://zenon90.github.io/docs/no.ai">
        <span>made fully by hand with zero AI-generated code</span>
        ${ICONS.heart}
      </a>
      <div class="footer-brand">
        <img src="${base}/logo.png" alt="Zenon">
        <span>zenon90.github.io</span>
      </div>
      <div>zenon 90 © 2026 - 2027</div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', headerHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  const openBtn = document.getElementById('openSidebarBtn');
  const closeBtn = document.getElementById('closeSidebarBtn');
  const overlay = document.getElementById('sidebarOverlay');
  const drawer = document.getElementById('sidebarDrawer');

  const toggleDrawer = (state) => {
    drawer.classList.toggle('open', state);
    overlay.classList.toggle('active', state);
  };

  openBtn.addEventListener('click', () => toggleDrawer(true));
  closeBtn.addEventListener('click', () => toggleDrawer(false));
  overlay.addEventListener('click', () => toggleDrawer(false));

  document.getElementById('langSwitchBtn').addEventListener('click', () => {
    const nextLang = getCurrentLang() === 'en' ? 'ar' : 'en';
    applyLanguage(nextLang);
    toggleDrawer(false);
  });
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
      const imgEl = doc.querySelector('.blog-post-image');
      if (!titleEl || !bodyEl) break;

      const imgSrc = imgEl ? imgEl.getAttribute('src') : `./blog${index}.png`;
      const thumbHTML = imgSrc
        ? `<img class="blog-card-thumb" src="${imgSrc}" alt="" onerror="this.style.display='none'">`
        : '';

      const card = document.createElement('a');
      card.href = `./blog${index}`;
      card.className = 'bento-card col-6';
      card.style.textDecoration = 'none';
      card.innerHTML = `
        <div class="blog-card-header">
          ${thumbHTML}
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
  applyBackgroundFix();
  ensureFavicon();
  renderShell();
  initWeatherParticles();
  const boltSlot = document.getElementById('batteryBolt');
  if (boltSlot) boltSlot.innerHTML = ICONS.bolt;
  applyLanguage(getCurrentLang());
  initHomeFeatures();
  initBirthdayCountdown();
  initDiscordPage();
  initWhatsAppPage();
  initBlogListPage();
});
