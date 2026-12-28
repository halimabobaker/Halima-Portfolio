/* ============================================================
   Halima — Portfolio behaviour
   1. Language (EN / AR + RTL)   2. Nav (scroll state, active link, menu)
   3. Scroll reveal              4. Stat counters
   ============================================================ */

/* ---------- Preference storage ----------
   Some browsers block localStorage when the page is opened directly
   from disk (file://) or in private mode. Keep those failures quiet
   so the rest of the page still works — the site just won't remember
   the language between visits. */
const store = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* not available */ }
  }
};

/* ---------- 1. Language ---------- */
const STRINGS = {
  en: { title: 'Halima Zargoun — Mobile Developer', toggle: 'ع', dir: 'ltr' },
  ar: { title: 'حليمة زرقون — مطوّرة تطبيقات موبايل', toggle: 'EN', dir: 'rtl' }
};

const langToggle = document.getElementById('langToggle');
const langLabel  = document.getElementById('langLabel');

function applyLang(lang) {
  const conf = STRINGS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir  = conf.dir;
  document.title = conf.title;
  langLabel.textContent = conf.toggle;

  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    const value = el.dataset[lang];
    if (value) el.textContent = value;
  });

  store.set('lang', lang);
}

langToggle.addEventListener('click', () => {
  applyLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

/* ---------- Restore the saved language ---------- */
const savedLang = store.get('lang');
applyLang(savedLang || ((navigator.language || '').startsWith('ar') ? 'ar' : 'en'));

/* ---------- 2. Nav ---------- */
const nav      = document.getElementById('nav');
const navLinks = document.getElementById('navLinks');
const burger   = document.getElementById('burger');

// Shrink / blur the bar once the page scrolls
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
burger.addEventListener('click', () => {
  navLinks.classList.toggle('is-open');
  burger.classList.toggle('is-open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    burger.classList.remove('is-open');
  });
});

// Highlight the section currently in view
const sections = [...document.querySelectorAll('main section[id]')];
const linkFor  = id => navLinks.querySelector(`a[href="#${id}"]`);

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const link = linkFor(entry.target.id);
    navLinks.querySelectorAll('a').forEach(a => a.classList.remove('is-active'));
    if (link) link.classList.add('is-active');
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => navObserver.observe(section));

/* ---------- 3. Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    setTimeout(() => entry.target.classList.add('is-visible'), i * 90);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- 4. Stat counters ---------- */
function countUp(el) {
  const target = Number(el.dataset.count);
  const duration = 1200;
  const start = performance.now();

  const tick = now => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + (progress === 1 ? '+' : '');
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    countUp(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
