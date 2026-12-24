(function mountAppShell() {
  const rootMount = document.getElementById('app-root');
  if (!rootMount) return;
  rootMount.outerHTML = `
  <div id="telegram-only-screen" class="tg-only-screen">
    <div class="tg-wave-top"></div>
    <div class="tg-orbit-wrap">
      <div class="tg-orbit-ring">
        <span class="tg-orbit-dot od-1"></span>
        <span class="tg-orbit-dot od-2"></span>
        <span class="tg-orbit-dot od-3"></span>
        <span class="tg-orbit-dot od-4"></span>
      </div>
      <div class="tg-orbit-arc"></div>
      <div class="tg-center-app-icon"><i class="fas fa-wallet"></i></div>
    </div>
    <div class="tg-only-title">Earn <span>Wallet</span></div>
    <p class="tg-only-desc">Please open this Mini App inside Telegram to automatically connect your account and save rewards.</p>
    <button class="btn-open-tg" id="btn-open-telegram" onclick="openBotInTelegram()">
      <i class="fab fa-telegram-plane"></i> Open in Telegram
    </button>
    <div class="tg-wave-bottom"></div>
  </div>

  <div id="loader" class="loader-overlay">
    <div class="loader-card">
      <div class="loader-ring"></div>
      <div class="loader-title">Earn Wallet লোড হচ্ছে...</div>
      <div class="loader-sub" id="loader-sub-txt">দয়া করে কিছুক্ষণ অপেক্ষা করুন</div>
    </div>
  </div>

  <div id="system-block-screen" class="force-overlay" style="z-index:9800;">
    <div class="force-container" style="text-align:center;">
      <div class="force-icon-box" id="sys-block-icon"><i class="fas fa-screwdriver-wrench"></i></div>
      <div class="force-title" id="sys-block-title">অ্যাপ আপডেট চলছে</div>
      <div class="force-sub" id="sys-block-msg" style="margin-bottom:20px;">সিস্টেম আপডেটের জন্য অ্যাপটি সাময়িকভাবে বন্ধ রাখা হয়েছে।</div>
      <button class="btn-verify-all" style="background:linear-gradient(135deg,#E11D48,#FB7185);" onclick="openSupport()">
        <i class="fas fa-headset"></i> সাপোর্টে যোগাযোগ করুন
      </button>
    </div>
  </div>

  <div id="force-join-screen" class="force-overlay">
    <div class="force-container">
      <div class="force-icon-box"><i class="fab fa-telegram-plane"></i></div>
      <div class="force-title">চ্যানেলগুলোতে জয়েন করুন</div>
      <div class="force-sub">মিনি অ্যাপটি আনলক করতে এবং কাজ শুরু করতে নিচের সবগুলো চ্যানেলে জয়েন করে <b>Verify</b> বাটনে ক্লিক করুন।</div>
      <div class="force-progress-pill">
        <span><i class="fas fa-shield-check"></i> ভেরিফিকেশন স্ট্যাটাস</span>
        <span id="force-progress-txt">0 / 0 Joined</span>
      </div>
      <div id="force-channel-list" class="force-channel-list"></div>
      <button id="btn-verify-channels" class="btn-verify-all" onclick="verifyForceChannels()">
        <i class="fas fa-check-double"></i> Verify & Open App
      </button>
    </div>
  </div>

  <div id="toast" class="toast">Alert</div>

  <div id="app">
    <div class="header-wrap">
      <div class="top-pill-bar">
        <div class="user-pill">
          <img id="u-img" src="https://via.placeholder.com/45" onerror="this.src='https://via.placeholder.com/45'">
          <div class="user-info">
            <h3 id="u-name">...</h3>
            <p id="u-id">ID: ...</p>
          </div>
        </div>
        <button class="support-pill-btn" onclick="openSupport()" title="Support"><i class="fas fa-headset"></i></button>
      </div>
    </div>

    <div id="page-home" class="page-section active">
      <div class="home-center-wrap">
        <div class="live-ticker-card" id="live-ticker-card">
          <span class="live-badge"><span class="live-dot"></span> LIVE</span>
          <div class="live-msg-wrap" id="live-ticker-msg">স্বাগতম! লাইভ আপডেট এখানে দেখা যাবে...</div>
          <div class="live-type-ico lt-ad" id="live-ticker-ico"><i class="fas fa-bolt"></i></div>
        </div>
        
        <div class="balance-card">
          <div class="bal-orb-tl"></div>
          <div class="bal-orb-br"></div>
          <div class="bal-main-center">
            <div class="bal-clean-title">Total Balance</div>
            <div class="bal-amt"><span id="u-bal">0.00</span><span class="currency">TK</span></div>
            <div class="bal-sub-caption">আপনার বর্তমান উত্তোলনযোগ্য ব্যালেন্স</div>
          </div>
          <div class="stats-grid-3">
            <div class="stat-glass"><h4 id="u-earn">0.00</h4><p>Earned</p></div>
            <div class="stat-glass"><h4 id="u-ref">0</h4><p>Referrals</p></div>
            <div class="stat-glass"><h4 id="u-ads-today">0</h4><p>Ads Today</p></div>
          </div>
        </div>

        <div class="hub-section-title"><i class="fas fa-fire"></i> কাজ শুরু করুন ও আয় করুন</div>

        <div class="hub-big-stack">
          <div class="hub-hero-card hub-card-ads" onclick="goToTab('ads')">
            <div class="hub-left">
              <div class="hub-icon-circle hub-ads-icon"><i class="fas fa-circle-play"></i></div>
              <div class="hub-text">
                <h3>Watch Ads & Earn</h3>
                <p>প্রতিদিন ছোট অ্যাড দেখে ইনকাম করুন</p>
                <span class="hub-pill pill-rose" id="home-ads-pill">0 / 0 Watched • +0.50 TK</span>
              </div>
            </div>
            <div class="hub-arrow"><i class="fas fa-chevron-right"></i></div>
          </div>

          <div class="hub-hero-card hub-card-tasks" onclick="goToTab('tasks')">
            <div class="hub-left">
              <div class="hub-icon-circle hub-tasks-icon"><i class="fas fa-list-check"></i></div>
              <div class="hub-text">
                <h3>ডেইলি টাস্ক সমূহ</h3>
                <p>সহজ টাস্ক সম্পন্ন করে বড় রিওয়ার্ড পান</p>
                <span class="hub-pill pill-green" id="home-tasks-pill">0টি টাস্ক বাকি</span>
              </div>
            </div>
            <div class="hub-arrow"><i class="fas fa-chevron-right"></i></div>
          </div>
        </div>

        <div class="hub-mini-grid">
          <div class="hub-mini-card hub-mini-top" onclick="goToTab('leaderboard')">
            <div class="hub-mini-icon mini-top-icon"><i class="fas fa-trophy"></i></div>
            <h4>Leaderboard</h4>
            <span>টপ ১০ আর্নার দেখুন</span>
          </div>
          <div class="hub-mini-card hub-mini-ref" onclick="goToTab('referral')">
            <div class="hub-mini-icon mini-ref-icon"><i class="fas fa-users"></i></div>
            <h4>Invite & Earn</h4>
            <span id="home-ref-sub">রেফার বোনাস পান</span>
          </div>
        </div>
      </div>
    </div>

    <div id="page-ads" class="page-section">
      <div class="summary-white-card">
        <div class="summary-top">
          <div class="summary-title"><i class="fas fa-circle-play"></i> ডেইলি অ্যাড সমূহ</div>
          <span class="summary-badge" id="ads-page-counter">0/0 সম্পন্ন</span>
        </div>
        <div class="summary-desc">যেকোনো স্লটে ক্লিক করে অ্যাডটি সম্পূর্ণ দেখুন। সময় শেষ হওয়ার আগে অ্যাড কাটলে পয়েন্ট যোগ হবে না।</div>
        <div class="ads-summary-bar-bg"><div class="ads-summary-bar-fill" id="ads-summary-bar" style="width: 0%;"></div></div>
      </div>
      <div id="ad-area" class="ad-grid"></div>
    </div>

    <div id="page-tasks" class="page-section">
      <div class="summary-white-card">
        <div class="summary-top">
          <div class="summary-title"><i class="fas fa-list-check"></i> ডেইলি টাস্ক সমূহ</div>
          <span class="summary-badge" id="task-remaining-badge">0টি বাকি</span>
        </div>
        <div class="summary-desc">ওয়ান-টাইম টাস্ক একবার এবং ডেইলি টাস্ক প্রতিদিন সম্পন্ন করতে পারবেন। টেলিগ্রাম টাস্কে জয়েন করে Verify বাটনে ক্লিক করুন।</div>
      </div>
      <div id="task-area" class="task-list"></div>
    </div>

    <div id="page-referral" class="page-section">
      <div class="ref-hero-banner">
        <div class="ref-hero-title"><i class="fas fa-gift"></i> ইনভাইট করুন ও বোনাস পান</div>
        <div class="ref-hero-sub">প্রতি সফল রেফারে সরাসরি আপনার ব্যালেন্সে বোনাস যোগ হবে</div>
        <div class="ref-stats-row">
          <div class="ref-stat-glass"><b id="ref-stat-count">0</b><small>মোট রেফারেল</small></div>
          <div class="ref-stat-glass"><b id="ref-stat-bonus">5 TK</b><small>প্রতি রেফার বোনাস</small></div>
        </div>
      </div>
      <div class="premium-card">
        <div class="card-title"><i class="fas fa-link" style="color:var(--rose);"></i> আপনার রেফারেল লিংক</div>
        <div class="ref-steps-grid">
          <div class="ref-step-box"><div class="ref-step-num">১</div><p>লিংক কপি বা শেয়ার করুন</p></div>
          <div class="ref-step-box"><div class="ref-step-num">২</div><p>বন্ধু অ্যাপ ওপেন করবে</p></div>
          <div class="ref-step-box"><div class="ref-step-num">৩</div><p>সাথে সাথে বোনাস পান</p></div>
        </div>
        <div class="ref-link-box" id="ref-link-text">Loading...</div>
        <div class="flex-btns">
          <button class="btn-blue" onclick="shareLink()"><i class="fab fa-telegram-plane"></i> শেয়ার করুন</button>
          <button class="btn-dark" onclick="copyLink()"><i class="fas fa-copy"></i></button>
        </div>
      </div>
      <div class="premium-card">
        <div class="card-title"><i class="fas fa-video" style="color:var(--rose);"></i> কাজের টিউটোরিয়াল</div>
        <p style="font-size:0.84rem; color:var(--text-muted); font-weight:600;">কাজের নিয়ম ও উত্তোলন প্রক্রিয়া বুঝতে ভিডিওটি দেখে নিন।</p>
        <button class="btn-red" onclick="openTutorial()"><i class="fab fa-youtube"></i> টিউটোরিয়াল ভিডিও দেখুন</button>
      </div>
    </div>

    <div id="page-leaderboard" class="page-section">
      <div class="lb-top-row">
        <button class="lb-back-btn" onclick="goToTab('home')"><i class="fas fa-arrow-left"></i> Home</button>
        <div class="leaderboard-title">🏆 Top 10 Earners</div>
        <div style="width:65px;"></div>
      </div>
      <div class="podium-container" id="podium-area"></div>
      <div class="leader-list" id="leader-list-area"></div>
    </div>

    <div id="page-withdraw" class="page-section">
      <div class="premium-card">
        <div class="card-title"><i class="fas fa-money-bill-transfer" style="color:var(--rose);"></i> টাকা উত্তোলন (Withdraw)</div>
        <div class="wd-balance-banner">
          <div class="wd-bal-left"><small>Withdrawable Balance</small><h2 id="wd-bal-txt">0.00 TK</h2></div>
          <div class="wd-bal-icon"><i class="fas fa-wallet"></i></div>
        </div>
        <label style="display:block; font-size:0.78rem; font-weight:800; margin-bottom:10px; color:var(--text); text-transform:uppercase;">
          <i class="fas fa-credit-card" style="color:var(--rose); margin-right:5px;"></i> পেমেন্ট মেথড সিলেক্ট করুন
        </label>
        <div class="pm-grid" id="pm-grid-container"><p style="font-size:0.85rem; color:var(--text-muted);">Loading methods...</p></div>
        <input type="hidden" id="wd-method" value="">
        <div class="input-icon-wrap"><i class="fas fa-mobile-screen-button"></i><input type="text" id="wd-account" placeholder="অ্যাকাউন্ট নম্বর / ওয়ালেট অ্যাড্রেস"></div>
        <div class="input-icon-wrap"><i class="fas fa-coins"></i><input type="number" step="0.01" id="wd-amount" placeholder="উত্তোলনের পরিমাণ লিখুন"></div>
        <button id="btn-wd-submit" class="btn-main" onclick="requestWithdraw()"><i class="fas fa-paper-plane"></i> Request Withdraw</button>
        <div style="font-size: 0.78rem; color: var(--rose); text-align: center; margin-top: 12px; font-weight: 700;" id="wd-notice">...</div>
      </div>

      <div class="premium-card">
        <div class="card-title"><i class="fas fa-clock-rotate-left" style="color:var(--rose);"></i> উত্তোলন হিস্ট্রি (History)</div>
        <div class="history-list" id="wd-history-list"><p style="text-align:center; font-size:0.85rem; color:var(--text-muted); padding:10px;">Loading history...</p></div>
      </div>
    </div>
  </div>

  <div class="nav" id="bottom-nav" style="display:none;">
    <div class="nav-btn" data-tab="ads" onclick="goToTab('ads')"><i class="fas fa-circle-play"></i><span>Ads</span></div>
    <div class="nav-btn" data-tab="tasks" onclick="goToTab('tasks')"><i class="fas fa-list-check"></i><span>Tasks</span></div>
    <div class="nav-btn nav-center active" data-tab="home" onclick="goToTab('home')"><i class="fas fa-house"></i><span>Home</span></div>
    <div class="nav-btn" data-tab="referral" onclick="goToTab('referral')"><i class="fas fa-users"></i><span>Refer</span></div>
    <div class="nav-btn" data-tab="withdraw" onclick="goToTab('withdraw')"><i class="fas fa-wallet"></i><span>Wallet</span></div>
  </div>`;
})();

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('selectstart', e => {
  if (!e.target || !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) e.preventDefault();
});
document.addEventListener('keydown', e => {
  if (e.key === 'F12' || (e.ctrlKey && ['u', 'U', 's', 'S', 'c', 'C'].includes(e.key) && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) || (e.ctrlKey && e.shiftKey && ['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key))) {
    e.preventDefault();
  }
});

const firebaseConfig = {
  apiKey: "AIzaSyCG4ugKe8fLO3lRgjj1KKXvalV5GGjjIJY",
  authDomain: "violite-fb7ed.firebaseapp.com",
  projectId: "violite-fb7ed",
  storageBucket: "violite-fb7ed.firebasestorage.app",
  messagingSenderId: "601078688876",
  appId: "1:601078688876:web:6a9a12460711833ae2bc49",
  measurementId: "G-8XXJ02NQQY"
};
firebase.initializeApp(firebaseConfig);
const fs = firebase.firestore();
const SETTINGS_DOC = fs.collection('settings').doc('main');
const SUMMARY_DOC = fs.collection('public').doc('summary');
const inc = n => firebase.firestore.FieldValue.increment(n);

// ===== READ CACHE: রিফ্রেশ করলেও ৫ মিনিটের মধ্যে ডাটাবেজ থেকে পড়বে না =====
const CACHE_TTL = 5 * 60 * 1000;
let cacheAt = { config: 0, user: 0, summary: 0 };
let cacheUid = '';

function saveCache() {
  if (!cacheUid) return;
  try {
    localStorage.setItem('ew_cache_' + cacheUid, JSON.stringify({
      at: cacheAt, config: appState.config, user: appState.user, summary: appState.summary
    }));
  } catch (e) {}
}

function readCache() {
  try { return JSON.parse(localStorage.getItem('ew_cache_' + cacheUid)) || null; } catch (e) { return null; }
}

function isFresh(key) {
  const age = Date.now() - (cacheAt[key] || 0);
  return age >= 0 && age < CACHE_TTL;
}

function applyUser(u) {
  appState.user = u;
  if (!u.dailyAds) u.dailyAds = {};
  if (!u.taskHistory) u.taskHistory = {};
  if (!u.dailyTaskHistory) u.dailyTaskHistory = {};
}

function applySummary(s) {
  appState.summary = s || {};
  appState.taskCounts = appState.summary.taskCounts || {};
}

async function loadData(force) {
  const jobs = [];
  if (force || !isFresh('config')) jobs.push(SETTINGS_DOC.get().then(s => {
    if (s.exists) { appState.config = s.data(); cacheAt.config = Date.now(); }
  }));
  if (force || !isFresh('summary')) jobs.push(SUMMARY_DOC.get().then(s => {
    applySummary(s.exists ? s.data() : {}); cacheAt.summary = Date.now();
  }).catch(() => {}));
  let userMissing = false;
  if (force || !isFresh('user')) jobs.push(fs.collection('users').doc(cacheUid).get().then(s => {
    if (s.exists) { applyUser(s.data()); cacheAt.user = Date.now(); }
    else userMissing = true;
  }));
  await Promise.all(jobs);
  saveCache();
  return !userMissing;
}

async function resetDailyIfNeeded() {
  const today = todayStr();
  const u = appState.user;
  if (u.lastActive === today || u.banned === true || appState.config.maintenanceMode === true) return;
  try {
    await fs.collection('users').doc(cacheUid).update({ dailyAds: {}, dailyTaskHistory: {}, lastActive: today });
    u.dailyAds = {}; u.dailyTaskHistory = {}; u.lastActive = today;
    saveCache();
  } catch (e) {}
}

function refreshUI() {
  updateTextElements(); renderAds(); renderTasks(); startTicker();
}

// সার্ভার কোনো কাজ আটকে দিলে সাথে সাথে আসল ডাটা আনা হবে
async function forceReload() {
  try {
    await loadData(true);
    refreshUI();
    evaluateSystemBlockState();
  } catch (e) {}
}

const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;
if (tg) { try { tg.ready(); tg.expand(); } catch (e) {} }

let tgUser = null;

function resolveTelegramUser() {
  if (location.protocol === 'file:') return null;
  const host = String(location.hostname || '').toLowerCase();
  if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '') return null;
  if (!window.Telegram || !window.Telegram.WebApp) return null;

  const webapp = window.Telegram.WebApp;
  const hasInitData = typeof webapp.initData === 'string' && webapp.initData.trim().length > 10;
  const hasUser = Boolean(webapp.initDataUnsafe && webapp.initDataUnsafe.user && webapp.initDataUnsafe.user.id);

  if (hasInitData && hasUser) {
    try { sessionStorage.setItem('tg_verified_user', JSON.stringify(webapp.initDataUnsafe.user)); } catch (e) {}
    return webapp.initDataUnsafe.user;
  }

  const platform = String(webapp.platform || 'unknown').toLowerCase();
  if (platform !== 'unknown' && platform !== '') {
    try {
      const cached = sessionStorage.getItem('tg_verified_user');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.id) return parsed;
      }
    } catch (e) {}
  }
  return null;
}

let appState = {
  user: { id: '', balance: 0, totalEarned: 0, referrals: 0, banned: false, dailyAds: {}, taskHistory: {}, dailyTaskHistory: {} },
  config: { adSlots: [], webTasks: {}, forceChannels: {} },
  taskCounts: {},
  summary: {}
};

let isBooted = false;
let isForceVerified = false;
let maxLoaderTimer = null;
let selectedMinWd = 10;
let selectedMaxWd = 0;
let visitedChannels = {};
let channelErrors = {};
let firstClickTime = 0;
let cachedWithdrawHistory = [];

const roundAmt = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function maskAccount(acc) {
  const s = String(acc || '').trim();
  if (s.length <= 5) return s;
  return s.slice(0, 4) + '****' + s.slice(-2);
}

function openBotInTelegram() {
  const bot = String(appState.config.botUsername || '').trim().replace(/^@+/, '');
  const url = bot ? `https://t.me/${bot}` : 'https://t.me/';
  window.location.href = url;
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

function copyTextSafe(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}
function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); toast(successMsg); } catch (e) { toast('কপি করা যায়নি'); }
  document.body.removeChild(ta);
}

function todayStr() { return new Date().toISOString().slice(0, 10); }

function openExternalLink(url) {
  if (!url) return;
  if (tg && tg.openTelegramLink && url.includes('t.me/')) tg.openTelegramLink(url);
  else if (tg && tg.openLink) tg.openLink(url);
  else window.open(url, '_blank');
}

function goToTab(tabId) {
  if (!isSystemAllowed()) return;
  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(n => n.classList.remove('active'));
  const pageEl = document.getElementById('page-' + tabId);
  if (pageEl) pageEl.classList.add('active');
  const navEl = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  if (navEl) navEl.classList.add('active');
  if (tabId === 'leaderboard') loadLeaderboard();
  if (tabId === 'withdraw') loadWithdrawHistory();
  if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isSystemAllowed() {
  if (appState.config && appState.config.maintenanceMode === true) return false;
  if (appState.user && appState.user.banned === true) return false;
  return true;
}

function evaluateSystemBlockState() {
  const blockEl = document.getElementById('system-block-screen');
  const iconEl = document.getElementById('sys-block-icon');
  const titleEl = document.getElementById('sys-block-title');
  const msgEl = document.getElementById('sys-block-msg');
  if (!blockEl) return true;

  if (appState.config && appState.config.maintenanceMode === true) {
    if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
    document.getElementById('loader').style.display = 'none';
    document.getElementById('app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('force-join-screen').classList.remove('show');
    iconEl.innerHTML = '<i class="fas fa-screwdriver-wrench"></i>';
    iconEl.style.background = 'linear-gradient(135deg,#F59E0B,#D97706)';
    titleEl.innerText = 'অ্যাপ আপডেট চলছে';
    msgEl.innerText = appState.config.maintenanceMsg || 'সিস্টেম আপডেটের জন্য অ্যাপটি সাময়িকভাবে বন্ধ রাখা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    blockEl.classList.add('show');
    return false;
  }

  if (appState.user && appState.user.banned === true) {
    if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
    document.getElementById('loader').style.display = 'none';
    document.getElementById('app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('force-join-screen').classList.remove('show');
    iconEl.innerHTML = '<i class="fas fa-ban"></i>';
    iconEl.style.background = 'linear-gradient(135deg,#DC2626,#991B1B)';
    titleEl.innerText = 'অ্যাকাউন্ট ব্যান করা হয়েছে';
    msgEl.innerText = 'নিয়ম ভঙ্গের কারণে আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে। আনব্যান করতে চাইলে সাপোর্টে যোগাযোগ করুন।';
    blockEl.classList.add('show');
    return false;
  }

  blockEl.classList.remove('show');
  if (isBooted && isForceVerified) {
    document.getElementById('app').style.display = 'block';
    document.getElementById('bottom-nav').style.display = 'flex';
  }
  return true;
}

async function sendTelegramBotMessage(chatId, htmlText) {
  const botToken = String(appState.config.botToken || '').trim();
  const target = String(chatId || '').trim();
  if (!botToken || !target) return;
  try {
    await fetch(`https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: target, text: htmlText, parse_mode: 'HTML', disable_web_page_preview: true })
    });
  } catch (e) {}
}

function notifyAdminNewUser(user, refBy) {
  if (appState.config.notifNewUserAdmin === false) return;
  const adminChatId = String(appState.config.adminChatId || '').trim();
  if (!adminChatId) return;
  const msg =
    `🆕 <b>New User Joined!</b>\n\n` +
    `👤 <b>Name:</b> ${escHtml(user.name)}\n` +
    `🆔 <b>User ID:</b> <code>${escHtml(user.id)}</code>\n` +
    `🤝 <b>Referred By:</b> ${refBy ? `<code>${escHtml(refBy)}</code>` : 'Direct'}\n` +
    `⏰ <b>Time:</b> ${new Date().toLocaleString()}`;
  sendTelegramBotMessage(adminChatId, msg);
}

function notifyUserTaskComplete(taskName, reward, newBal, sym) {
  if (appState.config.notifTaskUser === false) return;
  const uid = (tgUser && tgUser.id) ? String(tgUser.id) : String(appState.user.id || '');
  if (!uid) return;
  const msg =
    `✅ <b>টাস্ক সম্পন্ন হয়েছে!</b>\n\n` +
    `📌 <b>টাস্ক:</b> ${escHtml(taskName)}\n` +
    `🎁 <b>রিওয়ার্ড:</b> +${reward} ${escHtml(sym)}\n` +
    `💰 <b>নতুন ব্যালেন্স:</b> ${Number(newBal).toFixed(2)} ${escHtml(sym)}`;
  sendTelegramBotMessage(uid, msg);
}

function notifyUserWithdrawPending(details) {
  if (appState.config.notifWdUser === false) return;
  const uid = String(details.userId || '');
  if (!uid) return;
  const msg =
    `⏳ <b>উইথড্র রিকুয়েস্ট জমা হয়েছে!</b>\n\n` +
    `💳 <b>মেথড:</b> ${escHtml(details.method)}\n` +
    `📱 <b>নম্বর/অ্যাড্রেস:</b> <code>${escHtml(details.account)}</code>\n` +
    `💸 <b>পরিমাণ:</b> ${details.amount} ${escHtml(details.sym)}\n` +
    `💰 <b>অবশিষ্ট ব্যালেন্স:</b> ${Number(details.remainingBal).toFixed(2)} ${escHtml(details.sym)}\n` +
    `📌 <b>স্ট্যাটাস:</b> Pending (শীঘ্রই যাচাই করে পাঠানো হবে)`;
  sendTelegramBotMessage(uid, msg);
}

function notifyPaymentProofChannelPending(details) {
  if (appState.config.notifPaymentChannel === false) return;
  const channelId = String(appState.config.paymentChannelId || '').trim();
  if (!channelId) return;
  let chatTarget = channelId;
  if (!chatTarget.startsWith('@') && !chatTarget.startsWith('-')) chatTarget = '@' + chatTarget;
  const msg =
    `⏳ <b>New Withdrawal Pending!</b>\n\n` +
    `👤 <b>User:</b> ${escHtml(details.userName)} (<code>${escHtml(details.userId)}</code>)\n` +
    `💳 <b>Method:</b> ${escHtml(details.method)}\n` +
    `📱 <b>Account:</b> <code>${escHtml(maskAccount(details.account))}</code>\n` +
    `💸 <b>Amount:</b> ${details.amount} ${escHtml(details.sym)}\n` +
    `🧾 <b>ID:</b> <code>${escHtml(details.wdId)}</code>\n` +
    `📌 <b>Status:</b> Pending ⏳`;
  sendTelegramBotMessage(chatTarget, msg);
}

async function notifyAdminViaBot(details) {
  if (appState.config.notifWdAdmin === false) return;
  const adminChatId = String(appState.config.adminChatId || '').trim();
  if (!adminChatId) return;
  const msg =
    `🔔 <b>New Withdrawal Request!</b>\n\n` +
    `👤 <b>User Name:</b> ${escHtml(details.userName)}\n` +
    `🆔 <b>User ID:</b> <code>${escHtml(details.userId)}</code>\n` +
    `💳 <b>Method:</b> ${escHtml(details.method)}\n` +
    `📱 <b>Account Number:</b> <code>${escHtml(details.account)}</code>\n` +
    `💸 <b>Withdraw Amount:</b> ${details.amount} ${escHtml(details.sym)}\n` +
    `💰 <b>Remaining Balance:</b> ${Number(details.remainingBal).toFixed(2)} ${escHtml(details.sym)}\n` +
    `📊 <b>Previous Balance:</b> ${Number(details.prevBal).toFixed(2)} ${escHtml(details.sym)}\n` +
    `🧾 <b>Request ID:</b> <code>${escHtml(details.wdId)}</code>`;
  await sendTelegramBotMessage(adminChatId, msg);
}

let liveFeedEvents = [];
let liveFeedIndex = 0;
let liveFeedTimer = null;

function buildLiveWrite(type, text) {
  const slot = 's' + Math.floor(Math.random() * 15);
  const name = String(appState.user.name || (tgUser && tgUser.first_name) || 'User').slice(0, 60);
  return { ['live.' + slot]: { type, name, text: String(text || '').slice(0, 195), time: Date.now() }, lastSlot: slot };
}

function pushLiveActivity(type, text) {
  // write বাঁচাতে একজনের অ্যাডের খবর ১০ মিনিটে একবার
  if (type === 'ad') {
    try {
      if (Date.now() - Number(localStorage.getItem('ew_live_ad') || 0) < 10 * 60 * 1000) return;
      localStorage.setItem('ew_live_ad', String(Date.now()));
    } catch (e) {}
  }
  SUMMARY_DOC.update(buildLiveWrite(type, text)).catch(() => {});
}

function showTickerItem(item) {
  const msgEl = document.getElementById('live-ticker-msg');
  const icoEl = document.getElementById('live-ticker-ico');
  if (!msgEl || !icoEl || !item) return;

  msgEl.classList.add('switching');
  setTimeout(() => {
    msgEl.innerText = item.text || 'লাইভ আপডেট...';
    let cls = 'lt-ad', iconHtml = '<i class="fas fa-coins"></i>';
    if (item.type === 'withdraw') { cls = 'lt-wd'; iconHtml = '<i class="fas fa-wallet"></i>'; }
    else if (item.type === 'task') { cls = 'lt-task'; iconHtml = '<i class="fas fa-circle-check"></i>'; }
    else if (item.type === 'join') { cls = 'lt-join'; iconHtml = '<i class="fas fa-user-plus"></i>'; }
    icoEl.className = `live-type-ico ${cls}`;
    icoEl.innerHTML = iconHtml;
    msgEl.classList.remove('switching');
  }, 180);
}

function startTicker() {
  const arr = Object.values((appState.summary && appState.summary.live) || {})
    .filter(d => d && d.text)
    .sort((a, b) => (b.time || 0) - (a.time || 0));
  if (arr.length > 0) {
    liveFeedEvents = arr;
    liveFeedIndex = 0;
    showTickerItem(liveFeedEvents[0]);
  }
  if (!liveFeedTimer) {
    liveFeedTimer = setInterval(() => {
      if (liveFeedEvents.length > 1) {
        liveFeedIndex = (liveFeedIndex + 1) % liveFeedEvents.length;
        showTickerItem(liveFeedEvents[liveFeedIndex]);
      }
    }, 3500);
  }
}

function getForceChannelsList() {
  const raw = appState.config.forceChannels;
  if (!raw) return [];
  const arr = [];
  if (Array.isArray(raw)) {
    raw.forEach((ch, idx) => {
      if (ch && ch.name && ch.link) arr.push({ key: 'ch_' + idx, ...ch });
    });
  } else {
    Object.keys(raw).forEach(k => {
      const ch = raw[k];
      if (ch && ch.name && ch.link) arr.push({ key: k, ...ch });
    });
  }
  return arr;
}

function extractChatId(ch) {
  if (ch.chatId && String(ch.chatId).trim() !== '') {
    let id = String(ch.chatId).trim();
    if (!id.startsWith('@') && !id.startsWith('-')) id = '@' + id;
    return id;
  }
  const match = String(ch.link || '').match(/t\.me\/([a-zA-Z0-9_]{4,})/);
  if (match && match[1] && !match[1].startsWith('joinchat')) return '@' + match[1];
  return null;
}

async function checkTelegramChannelMemberDetailed(botToken, chatId, userId) {
  try {
    const url = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/getChatMember?chat_id=${encodeURIComponent(chatId)}&user_id=${encodeURIComponent(userId)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.ok && data.result) {
      const st = data.result.status;
      const isMember = ['member', 'administrator', 'creator'].includes(st) || (st === 'restricted' && data.result.is_member === true);
      return { ok: true, isMember: isMember };
    }
    return { ok: false, isMember: false, error: (data && data.description) ? data.description : 'Verification failed' };
  } catch (e) {
    return { ok: false, isMember: false, error: 'Network error' };
  }
}

async function checkTelegramChannelMember(botToken, chatId, userId) {
  const res = await checkTelegramChannelMemberDetailed(botToken, chatId, userId);
  return res.ok && res.isMember;
}

function renderForceChannels() {
  const channels = getForceChannelsList();
  const listEl = document.getElementById('force-channel-list');
  listEl.innerHTML = '';

  let doneCount = 0;
  channels.forEach(ch => {
    const isVisited = !!visitedChannels[ch.key];
    const hasErr = !!channelErrors[ch.key];
    const isVerifiedCh = visitedChannels[ch.key] === 'verified';
    if (isVisited) doneCount++;

    let cardCls = isVerifiedCh ? 'verified' : (hasErr ? 'error' : (isVisited ? 'visited' : ''));
    let statusTxt = isVerifiedCh
      ? 'জয়েন ভেরিফাই সম্পন্ন ✓'
      : (hasErr ? channelErrors[ch.key] : (isVisited ? 'ওপেন হয়েছে • Verify করুন' : 'জয়েন করা বাধ্যতামূলক'));
    let btnCls = isVerifiedCh ? 'done-btn' : (isVisited ? 'joined-btn' : '');
    let btnTxt = isVerifiedCh ? '<i class="fas fa-check"></i> Joined' : (isVisited ? '<i class="fas fa-up-right-from-square"></i> Re-open' : '<i class="fab fa-telegram"></i> Join');

    const card = document.createElement('div');
    card.className = `force-ch-card ${cardCls}`;
    card.innerHTML = `
      <div class="force-ch-left">
        <div class="force-ch-avatar"><i class="fab fa-telegram-plane"></i></div>
        <div class="force-ch-info">
          <h4>${ch.name}</h4>
          <span class="force-ch-status">${statusTxt}</span>
        </div>
      </div>
      <button class="btn-join-ch ${btnCls}">${btnTxt}</button>
    `;
    card.querySelector('.btn-join-ch').onclick = () => {
      if (!firstClickTime) firstClickTime = Date.now();
      visitedChannels[ch.key] = true;
      delete channelErrors[ch.key];
      renderForceChannels();
      openExternalLink(ch.link);
    };
    listEl.appendChild(card);
  });

  document.getElementById('force-progress-txt').innerText = `${doneCount} / ${channels.length} Joined`;
}

function showForceJoinGate() {
  if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
  if (!evaluateSystemBlockState()) return;
  document.getElementById('loader').style.display = 'none';
  document.getElementById('app').style.display = 'none';
  document.getElementById('bottom-nav').style.display = 'none';
  document.getElementById('force-join-screen').classList.add('show');
  renderForceChannels();
}

async function checkForceJoinGateOnBoot() {
  if (!evaluateSystemBlockState()) return;
  const channels = getForceChannelsList();
  if (channels.length === 0) { unlockMainApp(); return; }

  const botToken = String(appState.config.botToken || '').trim();
  const isRealTgUser = tgUser && tgUser.id;

  if (botToken && isRealTgUser) {
    const checksPromise = Promise.all(channels.map(async ch => {
      const chatId = extractChatId(ch);
      if (!chatId) return false;
      const ok = await checkTelegramChannelMember(botToken, chatId, tgUser.id);
      if (ok) visitedChannels[ch.key] = 'verified';
      return ok;
    }));
    const timeoutPromise = new Promise(resolve => setTimeout(() => resolve(null), 1200));
    const results = await Promise.race([checksPromise, timeoutPromise]);

    if (Array.isArray(results) && results.every(Boolean)) { unlockMainApp(); return; }
    const savedKeys = appState.user.verifiedChannels || {};
    if (!Array.isArray(results) && channels.every(ch => savedKeys[ch.key] === true)) { unlockMainApp(); return; }
  } else {
    const savedKeys = appState.user.verifiedChannels || {};
    if (channels.every(ch => savedKeys[ch.key] === true)) { unlockMainApp(); return; }
  }

  showForceJoinGate();
}

async function verifyForceChannels() {
  if (!evaluateSystemBlockState()) return;
  const channels = getForceChannelsList();
  if (channels.length === 0) { unlockMainApp(); return; }

  const btn = document.getElementById('btn-verify-channels');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ভেরিফাই হচ্ছে...';
  channelErrors = {};

  const botToken = String(appState.config.botToken || '').trim();
  const isRealTgUser = tgUser && tgUser.id;

  try {
    let allPassed = true;
    if (botToken && isRealTgUser) {
      const checks = await Promise.all(channels.map(async ch => {
        const chatId = extractChatId(ch);
        if (chatId) {
          const ok = await checkTelegramChannelMember(botToken, chatId, tgUser.id);
          if (ok) { visitedChannels[ch.key] = 'verified'; return true; }
          channelErrors[ch.key] = 'আপনি এই চ্যানেলে জয়েন করেননি!';
          return false;
        }
        if (!visitedChannels[ch.key]) {
          channelErrors[ch.key] = 'দয়া করে আগে Join বাটনে ক্লিক করুন!';
          return false;
        }
        visitedChannels[ch.key] = 'verified';
        return true;
      }));
      allPassed = checks.every(Boolean);
    } else {
      for (const ch of channels) {
        if (!visitedChannels[ch.key]) { allPassed = false; channelErrors[ch.key] = 'দয়া করে আগে Join বাটনে ক্লিক করুন!'; }
      }
      if (allPassed && (Date.now() - firstClickTime) < 3000) {
        allPassed = false;
        toast('অনুগ্রহ করে চ্যানেলে জয়েন করে ২-৩ সেকেন্ড পর Verify করুন!');
      }
    }

    renderForceChannels();

    if (!allPassed) {
      toast('সবগুলো চ্যানেলে জয়েন না করলে অ্যাপ ওপেন হবে না!');
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      return;
    }

    const verifiedMap = {};
    channels.forEach(ch => { verifiedMap[ch.key] = true; });
    await fs.collection('users').doc(String(appState.user.id)).update({ verifiedChannels: verifiedMap });
    appState.user.verifiedChannels = verifiedMap;
    saveCache();

    toast('ভেরিফিকেশন সফল হয়েছে! স্বাগতম!');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    unlockMainApp();
  } catch (e) {
    toast('ভেরিফাই করতে সমস্যা হয়েছে, আবার চেষ্টা করুন!');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-check-double"></i> Verify & Open App';
  }
}

function unlockMainApp() {
  if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
  isForceVerified = true;
  document.getElementById('loader').style.display = 'none';
  document.getElementById('force-join-screen').classList.remove('show');
  if (!evaluateSystemBlockState()) return;
  document.getElementById('app').style.display = 'block';
  document.getElementById('bottom-nav').style.display = 'flex';
}

function getActiveAdSlots() {
  if (appState.config.adsEnabled === false) return [];
  const raw = appState.config.adSlots;
  if (!raw) return [];
  const list = [];
  if (Array.isArray(raw)) {
    raw.forEach((slot, idx) => {
      if (slot && slot.network && slot.network !== 'none' && String(slot.id || '').trim() !== '') list.push({ key: String(idx), ...slot });
    });
  } else {
    Object.keys(raw).forEach(k => {
      const slot = raw[k];
      if (slot && slot.network && slot.network !== 'none' && String(slot.id || '').trim() !== '') list.push({ key: String(k), ...slot });
    });
  }
  return list;
}

function loadMonetagScript(zoneId) {
  return new Promise((resolve) => {
    const id = String(zoneId || '').trim();
    if (!id) return resolve(false);
    if (typeof window['show_' + id] === 'function') return resolve(true);

    let existing = document.querySelector(`script[data-zone="${id}"]`);
    if (!existing) {
      existing = document.createElement('script');
      existing.src = 'https://libtl.com/sdk.js';
      existing.setAttribute('data-zone', id);
      existing.setAttribute('data-sdk', 'show_' + id);
      existing.async = true;
      document.head.appendChild(existing);
    }

    let attempts = 0;
    const iv = setInterval(() => {
      attempts++;
      if (typeof window['show_' + id] === 'function') { clearInterval(iv); resolve(true); }
      else if (attempts > 25) { clearInterval(iv); resolve(false); }
    }, 200);
  });
}

function preloadAds() {
  const slots = getActiveAdSlots();
  slots.forEach(slot => {
    if (slot.network === 'monetag' && slot.id) loadMonetagScript(slot.id);
    else if (slot.network === 'adsgram' && !document.getElementById('adsg-script')) {
      const sc = document.createElement('script');
      sc.id = 'adsg-script'; sc.src = 'https://sad.adsgram.ai/js/sad.min.js';
      document.body.appendChild(sc);
    } else if (slot.network === 'gigapub' && !document.getElementById('giga-script')) {
      const sc = document.createElement('script');
      sc.id = 'giga-script'; sc.src = 'https://ad.gigapub.tech/script?id=' + (slot.id || '1');
      document.body.appendChild(sc);
    }
  });
}

let slotLocks = {};
let isAntiAdSkipActive = false;

async function watchAd(slotKey) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  if (slotLocks[slotKey] || isAntiAdSkipActive) return;
  const slots = getActiveAdSlots();
  const slot = slots.find(s => s.key === String(slotKey));
  if (!slot) return toast('এই অ্যাড স্লটটি বর্তমানে বন্ধ আছে!');
  const dayLimit = Number(slot.limit || appState.config.dailyAdLimit || 10);
  if (Number(appState.user.dailyAds[slotKey] || 0) >= dayLimit) return toast('আজকের লিমিট শেষ!');

  slotLocks[slotKey] = true;
  isAntiAdSkipActive = true;

  const requiredTime = parseInt(appState.config.adDuration || 15);
  const startTime = Date.now();
  let isBackgrounded = false;

  const visibilityHandler = () => { if (document.visibilityState === 'hidden') isBackgrounded = true; };
  document.addEventListener('visibilitychange', visibilityHandler);

  try {
    toast(`অ্যাড লোড হচ্ছে... (কমপক্ষে ${requiredTime} সেঃ দেখুন)`);
    let success = false;

    if (slot.network === 'monetag') {
      const ready = await loadMonetagScript(slot.id);
      if (ready && typeof window['show_' + slot.id] === 'function') {
        await window['show_' + slot.id]({ ymid: String(appState.user.id) });
        success = true;
      } else throw new Error("Ad SDK লোড হয়নি, একটু পর চেষ্টা করুন!");
    } else if (slot.network === 'gigapub') {
      if (typeof window.showGiga === 'function') { await window.showGiga(); success = true; }
      else throw new Error("Please wait, Ad loading...");
    } else if (slot.network === 'adsgram') {
      if (typeof window.Adsgram === 'undefined') throw new Error("Adsgram SDK Not Ready");
      const adCtrl = window.Adsgram.init({ blockId: String(slot.id || '23393') });
      const res = await adCtrl.show();
      if (!res || res.done !== true) throw new Error("Ad Closed");
      success = true;
    }

    const elapsedTime = (Date.now() - startTime) / 1000;
    if (isBackgrounded) throw new Error("Ad Skipped! App backgrounded.");
    if (elapsedTime < requiredTime - 2) throw new Error(`Ad Skipped! কমপক্ষে ${requiredTime} সেঃ দেখুন।`);

    if (success) {
      const r = Number(slot.reward || appState.config.adReward || 0.5);
      const sym = appState.config.currencySymbol || 'TK';
      // increment: আগে পড়তে হয় না, সার্ভারের আসল ব্যালেন্সের সাথে যোগ হয়
      await fs.collection('users').doc(String(appState.user.id)).update({
        balance: inc(r),
        totalEarned: inc(r),
        [`dailyAds.${slotKey}`]: inc(1)
      });
      const u = appState.user;
      u.balance = roundAmt(Number(u.balance || 0) + r);
      u.totalEarned = roundAmt(Number(u.totalEarned || 0) + r);
      u.dailyAds[slotKey] = Number(u.dailyAds[slotKey] || 0) + 1;
      saveCache(); updateTextElements(); renderAds();

      const uname = appState.user.name || (tgUser && tgUser.first_name) || 'User';
      pushLiveActivity('ad', `${uname} অ্যাড দেখে +${r} ${sym} পেয়েছেন!`);
      toast('সফল! +' + r + ' ' + sym);
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    }
  } catch (e) {
    if (e.code === 'permission-denied') { forceReload(); toast('রিওয়ার্ড যোগ করা যায়নি!'); }
    else toast(e.message || 'বিজ্ঞাপন দেখা সম্পূর্ণ হয়নি!');
  } finally {
    document.removeEventListener('visibilitychange', visibilityHandler);
    slotLocks[slotKey] = false;
    isAntiAdSkipActive = false;
  }
}

function updateTextElements() {
  const sym = appState.config.currencySymbol || "TK";
  const refBonus = appState.config.refBonus || 5;
  const minWd = Number(appState.config.minWithdraw || 10);
  const minWdRef = Number(appState.config.minWithdrawReferrals || 0);

  document.getElementById('u-bal').innerText = Number(appState.user.balance || 0).toFixed(2);
  document.getElementById('u-earn').innerText = Number(appState.user.totalEarned || 0).toFixed(2);
  document.getElementById('u-ref').innerText = appState.user.referrals || 0;
  document.getElementById('wd-bal-txt').innerText = Number(appState.user.balance || 0).toFixed(2) + " " + sym;
  document.getElementById('ref-stat-count').innerText = appState.user.referrals || 0;
  document.getElementById('ref-stat-bonus').innerText = refBonus + " " + sym;
  document.getElementById('home-ref-sub').innerText = `+${refBonus} ${sym} / রেফার`;

  document.querySelectorAll('.currency').forEach(el => el.innerText = sym);
  document.getElementById('ref-link-text').innerText = getRefLink();

  const baseWdNotice = appState.config.withdrawNotice || `Minimum withdraw: ${minWd} ${sym}`;
  document.getElementById('wd-notice').innerText = minWdRef > 0
    ? `${baseWdNotice} • উইথড্র করতে কমপক্ষে ${minWdRef}টি রেফার প্রয়োজন (আপনার আছে: ${appState.user.referrals || 0}টি)`
    : baseWdNotice;

  loadPaymentMethods();
  if (Array.isArray(appState.user.wdHistory)) { cachedWithdrawHistory = appState.user.wdHistory; renderWithdrawHistoryList(cachedWithdrawHistory); }
}

function renderAds() {
  const el = document.getElementById('ad-area');
  el.innerHTML = '';
  const activeSlots = getActiveAdSlots();
  const defaultLimit = Number(appState.config.dailyAdLimit || 10);
  const defaultReward = Number(appState.config.adReward || 0.5);
  const sym = appState.config.currencySymbol || "TK";

  if (activeSlots.length === 0) {
    document.getElementById('u-ads-today').innerText = 0;
    document.getElementById('ads-page-counter').innerText = 'বন্ধ আছে';
    document.getElementById('ads-summary-bar').style.width = '0%';
    document.getElementById('home-ads-pill').innerText = 'বর্তমানে অ্যাড বন্ধ রয়েছে';
    el.innerHTML = `
      <div class="ads-off-box">
        <i class="fas fa-circle-pause"></i>
        <h4>বিজ্ঞাপন সিস্টেম বর্তমানে বন্ধ রয়েছে</h4>
        <p>অ্যাডমিন নতুন অ্যাড স্লট যুক্ত করলে এখানে দেখতে পাবেন।</p>
      </div>`;
    return;
  }

  let totalWatchedToday = 0;
  let totalCapacity = 0;
  const icons = ['fa-play', 'fa-circle-play', 'fa-bolt', 'fa-gem'];

  activeSlots.forEach((slot, idx) => {
    const limit = Number(slot.limit || defaultLimit);
    const reward = Number(slot.reward || defaultReward);
    const done = (appState.user.dailyAds && appState.user.dailyAds[slot.key]) ? Number(appState.user.dailyAds[slot.key]) : 0;
    const isMax = done >= limit;

    totalWatchedToday += done;
    totalCapacity += limit;

    const colorClass = 'slot-' + (idx % 4);
    const icon = icons[idx % 4];
    const title = slot.name || `Ad Slot ${idx + 1}`;

    el.innerHTML += `
      <div class="ad-card ${colorClass} ${isMax ? 'disabled' : ''}" onclick="${isMax ? '' : `watchAd('${slot.key}')`}">
        <div class="ad-inner">
          <div class="ad-icon-wrap"><i class="fas ${icon}"></i></div>
          <h4>${title}</h4>
          <div class="reward-pill"><i class="fas fa-coins"></i> +${reward} ${sym}</div>
          <div class="progress-pill">${done}/${limit} Watched</div>
        </div>
      </div>`;
  });

  const pct = totalCapacity > 0 ? Math.min(100, Math.round((totalWatchedToday / totalCapacity) * 100)) : 0;
  document.getElementById('u-ads-today').innerText = totalWatchedToday;
  document.getElementById('ads-page-counter').innerText = `${totalWatchedToday}/${totalCapacity} সম্পন্ন`;
  document.getElementById('ads-summary-bar').style.width = `${pct}%`;
  document.getElementById('home-ads-pill').innerText = `${totalWatchedToday} / ${totalCapacity} Watched • +${defaultReward} ${sym}`;
}

let activeTaskTimers = {};

function getTaskCompletedCount(taskId, taskObj) {
  const fromCfg = Number((taskObj && taskObj.completedCount) || 0);
  const fromCol = Number((appState.taskCounts && appState.taskCounts[taskId]) || 0);
  return Math.max(fromCfg, fromCol);
}

function isTaskCompletedByUser(taskId, taskObj) {
  const type = (taskObj && taskObj.type === 'daily') ? 'daily' : 'onetime';
  if (type === 'daily') return !!(appState.user.dailyTaskHistory && appState.user.dailyTaskHistory[taskId] === todayStr());
  return !!(appState.user.taskHistory && appState.user.taskHistory[taskId] === true);
}

function extractTaskChatId(t) {
  if (t && t.chatId && String(t.chatId).trim() !== '') {
    let id = String(t.chatId).trim();
    if (!id.startsWith('@') && !id.startsWith('-')) id = '@' + id;
    return id;
  }
  const url = String((t && t.url) || '').trim();
  const match = url.match(/^https?:\/\/(?:t\.me|telegram\.me)\/([a-zA-Z0-9_]{4,})\/?$/i);
  if (match && match[1] && !match[1].startsWith('joinchat') && !match[1].toLowerCase().endsWith('bot')) {
    return '@' + match[1];
  }
  return null;
}

function isTelegramVerifyTask(t) {
  if (!t) return false;
  if (t.verifyType === 'web') return false;
  if (t.verifyType === 'tg_join') return true;
  if (t.chatId && String(t.chatId).trim() !== '') return true;
  return Boolean(extractTaskChatId(t));
}

function renderTasks() {
  const el = document.getElementById('task-area');
  const tasks = appState.config.webTasks || {};
  const sym = appState.config.currencySymbol || "TK";
  const allKeys = Object.keys(tasks).filter(k => tasks[k] && tasks[k].name);

  let availableCount = 0;
  allKeys.forEach(k => {
    const t = tasks[k];
    const isDone = isTaskCompletedByUser(k, t);
    const maxLimit = Number(t.maxLimit || t.limit || t.maxUsers || 0);
    const completedCount = getTaskCompletedCount(k, t);
    const isFull = maxLimit > 0 && completedCount >= maxLimit;
    if (!isDone && !isFull) availableCount++;
  });

  document.getElementById('task-remaining-badge').innerText = `${availableCount}টি বাকি`;
  document.getElementById('home-tasks-pill').innerText = `${availableCount}টি টাস্ক বাকি`;

  allKeys.sort((a, b) => Number(isTaskCompletedByUser(a, tasks[a])) - Number(isTaskCompletedByUser(b, tasks[b])));

  if (allKeys.length === 0) {
    el.innerHTML = '<div style="text-align:center; padding:28px; color:var(--text-muted); background:rgba(255,255,255,0.94); border-radius:20px; border:1px solid #fff; font-weight:700;">বর্তমানে কোনো টাস্ক নেই।</div>';
    return;
  }

  el.innerHTML = '';

  allKeys.forEach(k => {
    const t = tasks[k];
    const taskType = (t.type === 'daily') ? 'daily' : 'onetime';
    const isTgTask = isTelegramVerifyTask(t);
    const isDone = isTaskCompletedByUser(k, t);
    const maxLimit = Number(t.maxLimit || t.limit || t.maxUsers || 0);
    const completedCount = getTaskCompletedCount(k, t);
    const isFull = maxLimit > 0 && completedCount >= maxLimit;
    const pct = maxLimit > 0 ? Math.min(100, Math.round((completedCount / maxLimit) * 100)) : 100;
    const remaining = maxLimit > 0 ? Math.max(0, maxLimit - completedCount) : 0;

    let btnHtml = '';
    if (isDone) btnHtml = `<button class="btn-act btn-completed" disabled>সম্পন্ন ✓</button>`;
    else if (isFull) btnHtml = `<button class="btn-act btn-full" disabled>পূর্ণ হয়েছে</button>`;
    else if (activeTaskTimers[k] === 'verifying') btnHtml = `<button id="btn-${k}" class="btn-act btn-wait" disabled><i class="fas fa-spinner fa-spin"></i> যাচাই...</button>`;
    else if (activeTaskTimers[k] === 'ready') {
      if (isTgTask) btnHtml = `<button id="btn-${k}" class="btn-act btn-claim" onclick="verifyAndClaimTask('${k}')">Verify ✓</button>`;
      else btnHtml = `<button id="btn-${k}" class="btn-act btn-claim" onclick="claimTask('${k}')">ক্লেইম 🎁</button>`;
    } else if (typeof activeTaskTimers[k] === 'number') btnHtml = `<button id="btn-${k}" class="btn-act btn-wait" disabled>${activeTaskTimers[k]}s</button>`;
    else btnHtml = `<button id="btn-${k}" class="btn-act btn-start" onclick="runTask('${k}')">শুরু করুন</button>`;

    const leftStatusHtml = isFull
      ? `<span class="meta-left-dot full-dot"><span class="dot-circle"></span> লিমিট পূর্ণ হয়েছে</span>`
      : (maxLimit > 0
          ? `<span class="meta-left-dot"><span class="dot-circle"></span> খালি আছে (${remaining} জন বাকি)</span>`
          : `<span class="meta-left-dot"><span class="dot-circle"></span> খালি আছে (আনলিমিটেড)</span>`);

    const rightCountHtml = maxLimit > 0
      ? `<span class="meta-right-count">সম্পন্ন: ${completedCount}/${maxLimit} জন (${pct}%)</span>`
      : `<span class="meta-right-count">সম্পন্ন: ${completedCount} জন</span>`;

    const typePill = taskType === 'daily'
      ? `<span class="task-type-pill type-daily">Daily</span>`
      : `<span class="task-type-pill type-onetime">One-Time</span>`;

    const tgPill = isTgTask
      ? `<span class="task-type-pill" style="background:#DBEAFE; color:#1D4ED8;"><i class="fab fa-telegram-plane"></i> Join Verify</span>`
      : '';

    el.innerHTML += `
      <div class="task-card">
        <div class="task-top">
          <div class="task-left">
            <img src="${t.icon || 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png'}" class="task-icon" onerror="this.src='https://cdn-icons-png.flaticon.com/512/2111/2111646.png'">
            <div class="task-info">
              <h4>${t.name}</h4>
              <div class="task-sub-badges">
                <span class="task-reward-txt">+ ${Number(t.reward || 0).toFixed(2)} ${sym}</span>
                ${typePill}${tgPill}
              </div>
            </div>
          </div>
          ${btnHtml}
        </div>
        <div class="task-meta">
          <div class="task-meta-top">${leftStatusHtml}${rightCountHtml}</div>
          <div class="task-bar-bg"><div class="task-bar-fill" style="width:${pct}%"></div></div>
        </div>
      </div>`;
  });
}

function runTask(id) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  const t = appState.config.webTasks[id];
  if (!t) return;
  if (isTaskCompletedByUser(id, t)) return toast(t.type === 'daily' ? 'আজকের এই ডেইলি টাস্কটি ইতিমধ্যে সম্পন্ন করেছেন!' : 'আপনি এই ওয়ান-টাইম টাস্কটি একবার সম্পন্ন করেছেন!');

  const maxLimit = Number(t.maxLimit || t.limit || t.maxUsers || 0);
  if (maxLimit > 0 && getTaskCompletedCount(id, t) >= maxLimit) return toast('দুঃখিত, এই টাস্কটির মেম্বার লিমিট পূর্ণ হয়ে গেছে!');

  const isTgTask = isTelegramVerifyTask(t);
  openExternalLink(t.url);

  let s = Math.max(1, parseInt(t.duration || appState.config.taskDuration || 15));
  activeTaskTimers[id] = s;
  const btn = document.getElementById('btn-' + id);
  if (btn) { btn.className = 'btn-act btn-wait'; btn.disabled = true; btn.innerText = s + 's'; }

  const iv = setInterval(() => {
    s--;
    const liveBtn = document.getElementById('btn-' + id);
    if (s < 0) {
      clearInterval(iv);
      activeTaskTimers[id] = 'ready';
      if (liveBtn) {
        liveBtn.className = 'btn-act btn-claim';
        liveBtn.disabled = false;
        if (isTgTask) {
          liveBtn.innerText = 'Verify ✓';
          liveBtn.onclick = () => verifyAndClaimTask(id);
        } else {
          liveBtn.innerText = 'ক্লেইম 🎁';
          liveBtn.onclick = () => claimTask(id);
        }
      }
    } else {
      activeTaskTimers[id] = s;
      if (liveBtn) liveBtn.innerText = s + 's';
    }
  }, 1000);
}

async function verifyAndClaimTask(id) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  const t = appState.config.webTasks[id];
  if (!t) return toast('টাস্কটি আর উপলব্ধ নেই!');
  if (isTaskCompletedByUser(id, t)) return toast('এই টাস্কটি আগেই সম্পন্ন হয়েছে!');

  const botToken = String(appState.config.botToken || '').trim();
  const chatId = extractTaskChatId(t);
  const uid = (tgUser && tgUser.id) ? String(tgUser.id) : String(appState.user.id || '');

  if (!botToken) return toast('ভেরিফিকেশনের জন্য অ্যাডমিন প্যানেলে Bot Token সেট করুন!');
  if (!chatId || !uid) return toast('চ্যানেল/গ্রুপের Chat ID পাওয়া যায়নি!');

  activeTaskTimers[id] = 'verifying';
  const btn = document.getElementById('btn-' + id);
  if (btn) {
    btn.className = 'btn-act btn-wait';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> যাচাই...';
  }

  try {
    const check = await checkTelegramChannelMemberDetailed(botToken, chatId, uid);
    if (!check.ok) {
      activeTaskTimers[id] = 'ready';
      if (String(check.error || '').toLowerCase().includes('inaccessible') || String(check.error || '').toLowerCase().includes('chat not found')) {
        toast('ভেরিফাই ব্যর্থ! বটটি চ্যানেল/গ্রুপের Admin নয় বা Chat ID ভুল।');
      } else {
        toast('ভেরিফাই করা যায়নি! আগে চ্যানেল/গ্রুপে জয়েন করে আবার Verify করুন।');
      }
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      renderTasks();
      return;
    }

    if (!check.isMember) {
      activeTaskTimers[id] = 'ready';
      toast('আপনি এখনো এই চ্যানেল/গ্রুপে জয়েন করেননি! আগে জয়েন করে Verify করুন।');
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      renderTasks();
      return;
    }

    await claimTask(id, true);
  } catch (e) {
    activeTaskTimers[id] = 'ready';
    toast('ভেরিফাই করতে সমস্যা হয়েছে! আবার চেষ্টা করুন।');
    renderTasks();
  }
}

async function claimTask(id, fromVerify) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  const btn = document.getElementById('btn-' + id);
  if (btn && !fromVerify) { btn.disabled = true; btn.innerText = '...'; }

  try {
    const t = (appState.config.webTasks || {})[id];
    if (!t) throw new Error('টাস্কটি আর উপলব্ধ নেই!');
    if (isTaskCompletedByUser(id, t)) throw new Error('এই টাস্কটি আগেই সম্পন্ন হয়েছে!');
    const curMax = Number(t.maxLimit || t.limit || t.maxUsers || 0);
    if (curMax > 0 && getTaskCompletedCount(id, t) >= curMax) throw new Error('দুঃখিত! এই টাস্কটির লিমিট পূর্ণ হয়ে গেছে।');

    const u = appState.user;
    const sym = appState.config.currencySymbol || 'TK';
    const today = todayStr();
    const isDaily = t.type === 'daily';
    const reward = Number(t.reward || 0);
    const uname = u.name || (tgUser && tgUser.first_name) || 'User';

    const userUpd = { balance: inc(reward), totalEarned: inc(reward) };
    if (isDaily) userUpd[`dailyTaskHistory.${id}`] = today;
    else userUpd[`taskHistory.${id}`] = true;

    const batch = fs.batch();
    batch.update(fs.collection('users').doc(String(u.id)), userUpd);
    batch.update(SUMMARY_DOC, {
      [`taskCounts.${id}`]: inc(1),
      lastTask: id,
      ...buildLiveWrite('task', `${uname} টাস্ক করে +${reward} ${sym} পেয়েছেন!`)
    });
    await batch.commit();

    u.balance = roundAmt(Number(u.balance || 0) + reward);
    u.totalEarned = roundAmt(Number(u.totalEarned || 0) + reward);
    if (isDaily) u.dailyTaskHistory[id] = today;
    else u.taskHistory[id] = true;
    appState.taskCounts[id] = getTaskCompletedCount(id, t) + 1;
    appState.summary.taskCounts = appState.taskCounts;
    saveCache();

    delete activeTaskTimers[id];
    updateTextElements(); renderTasks();
    notifyUserTaskComplete(t.name || 'Task', reward, u.balance, sym);
    toast(fromVerify ? `ভেরিফাই সফল! +${reward} ${sym}` : `টাস্ক সফল! +${reward} ${sym}`);
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  } catch (e) {
    delete activeTaskTimers[id];
    if (e.code === 'permission-denied') { await forceReload(); toast('ক্লেইম হয়নি! লিমিট পূর্ণ অথবা আগেই নেওয়া হয়েছে।'); }
    else toast(e.message || 'ক্লেইম করতে সমস্যা হয়েছে!');
    renderTasks();
  }
}

function getConfiguredPaymentMethods() {
  const methods = [];
  if (appState.config.paymentMethodsList && Object.keys(appState.config.paymentMethodsList).length > 0) {
    Object.keys(appState.config.paymentMethodsList).forEach(k => {
      const pm = appState.config.paymentMethodsList[k];
      if (pm && pm.name) {
        methods.push({
          name: pm.name,
          image: pm.image || 'https://cdn-icons-png.flaticon.com/512/888/888870.png',
          minWithdraw: Number(pm.minWithdraw || appState.config.minWithdraw || 10),
          maxWithdraw: Number(pm.maxWithdraw || 0)
        });
      }
    });
  } else if (appState.config.paymentMethods && appState.config.paymentMethods.length > 0) {
    appState.config.paymentMethods.forEach(m => {
      methods.push({
        name: m,
        image: 'https://cdn-icons-png.flaticon.com/512/888/888870.png',
        minWithdraw: Number(appState.config.minWithdraw || 10),
        maxWithdraw: 0
      });
    });
  }
  return methods;
}

function loadPaymentMethods() {
  const container = document.getElementById('pm-grid-container');
  const sym = appState.config.currencySymbol || "TK";
  const currentSelected = document.getElementById('wd-method').value;
  container.innerHTML = '';

  const methods = getConfiguredPaymentMethods();
  if (methods.length === 0) {
    container.innerHTML = '<p style="font-size:0.85rem; color:var(--text-muted); grid-column:span 2;">No payment methods available.</p>';
    return;
  }

  let matchedIndex = methods.findIndex(m => m.name === currentSelected);
  if (matchedIndex === -1) matchedIndex = 0;

  methods.forEach((pm, idx) => {
    const isActive = idx === matchedIndex;
    const maxTxt = pm.maxWithdraw > 0 ? `${pm.maxWithdraw}` : '∞';

    const card = document.createElement('div');
    card.className = `pm-card ${isActive ? 'active' : ''}`;
    card.innerHTML = `
      <img src="${pm.image}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/888/888870.png'">
      <span>${pm.name}</span>
      <small>Min ${pm.minWithdraw} • Max ${maxTxt} ${sym}</small>
    `;
    card.onclick = () => selectPaymentMethod(card, pm);
    container.appendChild(card);

    if (isActive) applyMethodLimits(pm);
  });
}

function selectPaymentMethod(cardEl, pm) {
  document.querySelectorAll('.pm-card').forEach(c => c.classList.remove('active'));
  cardEl.classList.add('active');
  applyMethodLimits(pm);
}

function applyMethodLimits(pm) {
  document.getElementById('wd-method').value = pm.name;
  selectedMinWd = Number(pm.minWithdraw || appState.config.minWithdraw || 10);
  selectedMaxWd = Number(pm.maxWithdraw || 0);
}

async function requestWithdraw() {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে উইথড্র করা সম্ভব নয়!');
  const method = document.getElementById('wd-method').value;
  const account = document.getElementById('wd-account').value.trim();
  const amount = Number(document.getElementById('wd-amount').value);
  const sym = appState.config.currencySymbol || 'TK';
  const minWd = selectedMinWd || Number(appState.config.minWithdraw || 10);
  const maxWd = selectedMaxWd || 0;
  const minWdRef = Number(appState.config.minWithdrawReferrals || 0);
  const userRefs = Number(appState.user.referrals || 0);

  if (!method || !account || !amount || amount <= 0) return toast('সবগুলো ঘর সঠিকভাবে পূরণ করুন');
  if (minWdRef > 0 && userRefs < minWdRef) return toast(`টাকা উত্তোলনের জন্য কমপক্ষে ${minWdRef}টি রেফার প্রয়োজন! (আপনার আছে ${userRefs}টি)`);
  if (amount < minWd) return toast(`${method}-এর সর্বনিম্ন উইথড্র ${minWd} ${sym}`);
  if (maxWd > 0 && amount > maxWd) return toast(`${method}-এর সর্বোচ্চ উইথড্র ${maxWd} ${sym}`);
  if (amount > Number(appState.user.balance || 0)) return toast('আপনার পর্যাপ্ত ব্যালেন্স নেই!');

  const btn = document.getElementById('btn-wd-submit');
  btn.disabled = true;

  try {
    const userRef = fs.collection('users').doc(String(appState.user.id));
    const uname = appState.user.name || (tgUser && tgUser.first_name) || 'User';
    const wdId = 'WD' + Date.now();
    let prevBal = 0;
    let remainingBal = 0;
    let history = [];
    await ensureHistory();

    await fs.runTransaction(async tx => {
      const uSnap = await tx.get(userRef);
      if (!uSnap.exists) throw new Error('ইউজার পাওয়া যায়নি!');
      const u = uSnap.data();
      if (u.banned === true) throw new Error('আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে!');
      if (minWdRef > 0 && Number(u.referrals || 0) < minWdRef) throw new Error(`কমপক্ষে ${minWdRef}টি রেফার প্রয়োজন!`);
      prevBal = Number(u.balance || 0);
      if (roundAmt(prevBal) < amount) throw new Error('আপনার পর্যাপ্ত ব্যালেন্স নেই!');
      remainingBal = Math.max(0, roundAmt(prevBal - amount));

      const record = { key: wdId, method, account, amount, status: 'pending', timestamp: Date.now() };
      history = [record, ...(u.wdHistory || [])].slice(0, 50);
      tx.update(userRef, { balance: remainingBal, wdHistory: history });
      tx.set(fs.collection('withdrawals').doc(wdId), {
        userId: String(appState.user.id),
        userName: uname,
        method: method,
        account: account,
        amount: amount,
        status: 'pending',
        timestamp: Date.now()
      });
    });

    appState.user.balance = remainingBal;
    appState.user.wdHistory = history;
    saveCache(); updateTextElements();

    const wdDetails = {
      userName: uname,
      userId: appState.user.id,
      method: method,
      account: account,
      amount: amount,
      sym: sym,
      remainingBal: remainingBal,
      prevBal: prevBal,
      wdId: wdId
    };

    pushLiveActivity('withdraw', `${uname} ${amount} ${sym} (${method}) উইথড্র করেছেন!`);
    notifyAdminViaBot(wdDetails);
    notifyUserWithdrawPending(wdDetails);
    notifyPaymentProofChannelPending(wdDetails);

    document.getElementById('wd-account').value = '';
    document.getElementById('wd-amount').value = '';
    toast('উইথড্র রিকুয়েস্ট সফলভাবে পাঠানো হয়েছে!');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    loadWithdrawHistory();
  } catch (e) {
    if (e.code === 'permission-denied') forceReload();
    toast(e.message || 'রিকুয়েস্ট পাঠাতে সমস্যা হয়েছে!');
  } finally {
    btn.disabled = false;
  }
}

function renderWithdrawHistoryList(items) {
  const el = document.getElementById('wd-history-list');
  if (!el) return;
  const sym = appState.config.currencySymbol || 'TK';
  const configuredMethods = getConfiguredPaymentMethods();

  if (items.length === 0) {
    el.innerHTML = '<p style="text-align:center; font-size:0.84rem; color:var(--text-muted); padding:14px;">এখনো কোনো উত্তোলন হিস্ট্রি নেই।</p>';
    return;
  }

  const sorted = [...items].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  el.innerHTML = '';
  sorted.forEach(w => {
    const date = new Date(w.timestamp || Date.now()).toLocaleDateString();
    const badgeClass = w.status === 'approved' ? 'badge-approved' : (w.status === 'rejected' ? 'badge-rejected' : 'badge-pending');
    const statusText = w.status === 'approved' ? 'Approved' : (w.status === 'rejected' ? 'Rejected' : 'Pending');
    const pmMatch = configuredMethods.find(m => m.name.toLowerCase() === String(w.method || '').toLowerCase());
    const methodImg = pmMatch ? pmMatch.image : 'https://cdn-icons-png.flaticon.com/512/888/888870.png';

    el.innerHTML += `
      <div class="history-item">
        <div class="history-left-wrap">
          <img src="${methodImg}" class="history-method-icon" onerror="this.src='https://cdn-icons-png.flaticon.com/512/888/888870.png'">
          <div class="history-left">
            <b>${w.method || 'Method'}</b>
            <small>${w.account} • ${date}</small>
          </div>
        </div>
        <div class="history-right">
          <span class="history-amt">-${w.amount} ${sym}</span>
          <span class="status-badge ${badgeClass}">${statusText}</span>
        </div>
      </div>`;
  });
}

// পুরনো ইউজারের হিস্ট্রি একবারই তুলে ইউজার ডকে রাখা হয়
async function ensureHistory() {
  if (Array.isArray(appState.user.wdHistory)) return;
  const snap = await fs.collection('withdrawals').where('userId', '==', String(appState.user.id)).limit(50).get();
  const arr = [];
  snap.forEach(doc => {
    const d = doc.data();
    arr.push({ key: doc.id, method: d.method || '', account: d.account || '', amount: d.amount || 0, status: d.status || 'pending', timestamp: d.timestamp || 0 });
  });
  arr.sort((a, b) => b.timestamp - a.timestamp);
  await fs.collection('users').doc(String(appState.user.id)).update({ wdHistory: arr });
  appState.user.wdHistory = arr;
  saveCache();
}

async function loadWithdrawHistory() {
  if (!appState.user || !appState.user.id) return;
  try {
    await ensureHistory();
    cachedWithdrawHistory = appState.user.wdHistory;
    renderWithdrawHistoryList(cachedWithdrawHistory);
  } catch (e) {}
}

function getRefLink() { return `https://t.me/${String(appState.config.botUsername || "bot").replace(/^@+/, '')}/app?startapp=${appState.user.id}`; }
function copyLink() { copyTextSafe(getRefLink(), 'রেফার লিংক কপি হয়েছে!'); }
function shareLink() { openExternalLink(`https://t.me/share/url?url=${encodeURIComponent(getRefLink())}&text=${encodeURIComponent('Join now and start earning!')}`); }
function openTutorial() { if (appState.config.tutorialLink) openExternalLink(appState.config.tutorialLink); else toast('টিউটোরিয়াল লিংক যুক্ত করা হয়নি'); }
function openSupport() { if (appState.config.supportLink) openExternalLink(appState.config.supportLink); else toast('সাপোর্ট লিংক যুক্ত করা হয়নি'); }

async function loadLeaderboard() {
  const sym = appState.config.currencySymbol || "TK";
  try {
    // অ্যাডমিনের তৈরি তালিকা (০ read); ৬ ঘণ্টার বেশি পুরনো হলে সরাসরি আনা হবে
    let users = appState.summary.leaderboard;
    const age = Date.now() - Number(appState.summary.leaderboardAt || 0);
    if (!Array.isArray(users) || age > 6 * 60 * 60 * 1000) {
      const snap = await fs.collection('users').where('balance', '>', 0).orderBy('balance', 'desc').limit(10).get();
      users = [];
      snap.forEach(doc => {
        const d = doc.data();
        users.push({ name: d.name || '', photo: d.photo || '', balance: d.balance || 0, referrals: d.referrals || 0 });
      });
      appState.summary.leaderboard = users;
      appState.summary.leaderboardAt = Date.now();
      saveCache();
    }

    let p1 = '', p2 = '', p3 = '', listHtml = '';
    users.forEach((u, i) => {
      const pic = u.photo || 'https://via.placeholder.com/100';
      const name = u.name ? u.name.substring(0, 10) : 'User';
      const bal = Number(u.balance || 0).toFixed(2);
      const refs = u.referrals || 0;
      const safeImg = `onerror="this.src='https://via.placeholder.com/100'"`;
      const statsHtml = `<div class="rank-stats-col"><div class="rank-badge badge-bal">${bal} ${sym}</div><div class="rank-badge badge-ref"><i class="fas fa-users"></i> ${refs} Refs</div></div>`;

      if (i === 0) p1 = `<div class="podium-item rank-1"><i class="fas fa-crown crown"></i><img src="${pic}" class="podium-img" ${safeImg}><div class="rank-name">${name}</div>${statsHtml}</div>`;
      else if (i === 1) p2 = `<div class="podium-item rank-2"><i class="fas fa-crown crown"></i><img src="${pic}" class="podium-img" ${safeImg}><div class="rank-name">${name}</div>${statsHtml}</div>`;
      else if (i === 2) p3 = `<div class="podium-item rank-3"><i class="fas fa-crown crown"></i><img src="${pic}" class="podium-img" ${safeImg}><div class="rank-name">${name}</div>${statsHtml}</div>`;
      else listHtml += `<div class="leader-row"><div class="leader-left"><div class="rank-num">#${i + 1}</div><img src="${pic}" ${safeImg}><span>${name}</span></div><div class="leader-right-stats"><span class="leader-right-bal">${bal} ${sym}</span><span class="leader-right-ref"><i class="fas fa-users"></i> ${refs} Refs</span></div></div>`;
    });

    document.getElementById('podium-area').innerHTML = p2 + p1 + p3;
    document.getElementById('leader-list-area').innerHTML = listHtml || '<p style="text-align:center; color:var(--text-muted); font-size:0.85rem;">আরও ইউজার নেই</p>';
  } catch (e) {
    toast('লিডারবোর্ড লোড করতে সমস্যা হয়েছে');
  }
}

window.onload = async () => {
  tgUser = resolveTelegramUser();
  if (!tgUser) {
    document.getElementById('loader').style.display = 'none';
    document.getElementById('app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('telegram-only-screen').classList.add('show');
    SETTINGS_DOC.get().then(s => { if (s.exists) appState.config = s.data(); }).catch(() => {});
    return;
  }

  const uid = String(tgUser.id);
  document.getElementById('u-name').innerText = tgUser.first_name || 'User';
  document.getElementById('u-id').innerText = 'ID: ' + uid;
  if (tgUser.photo_url) document.getElementById('u-img').src = tgUser.photo_url;

  maxLoaderTimer = setTimeout(() => {
    if (!isBooted) {
      isBooted = true;
      if (!evaluateSystemBlockState()) return;
      const channels = getForceChannelsList();
      const savedKeys = (appState.user && appState.user.verifiedChannels) || {};
      const allSaved = channels.length === 0 || channels.every(ch => savedKeys[ch.key] === true);
      if (allSaved) unlockMainApp();
      else showForceJoinGate();
    }
  }, 1900);

  try {
    cacheUid = uid;
    const cached = readCache();
    if (cached && cached.user && cached.user.id) {
      cacheAt = cached.at || cacheAt;
      appState.config = cached.config || appState.config;
      applyUser(cached.user);
      applySummary(cached.summary);
      if (cached.user.lastActive !== todayStr()) cacheAt.user = 0;
    }

    const exists = await loadData(false);

    if (!exists) {
      const newUser = {
        id: uid, name: tgUser.first_name || 'User', photo: tgUser.photo_url || '',
        balance: 0, totalEarned: 0, referrals: 0, banned: false, dailyAds: {}, taskHistory: {}, dailyTaskHistory: {}, verifiedChannels: {}, wdHistory: [], lastActive: todayStr(), createdAt: Date.now()
      };
      await fs.collection('users').doc(uid).set(newUser);
      applyUser(newUser);
      cacheAt.user = Date.now();
      saveCache();

      pushLiveActivity('join', `${newUser.name} এইমাত্র অ্যাপে জয়েন করেছেন!`);

      let refBy = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) ? tg.initDataUnsafe.start_param : null;
      if (!refBy) { const urlParams = new URLSearchParams(window.location.search); refBy = urlParams.get('tgWebAppStartParam') || urlParams.get('startapp'); }
      notifyAdminNewUser(newUser, (refBy && String(refBy) !== uid) ? refBy : null);

      if (refBy && String(refBy) !== uid && /^\d+$/.test(String(refBy))) {
        const rBonus = Number(appState.config.refBonus || 5);
        fs.collection('users').doc(String(refBy)).update({
          referrals: inc(1), balance: inc(rBonus), totalEarned: inc(rBonus)
        }).catch(() => {});
      }
    }

    preloadAds();
    await resetDailyIfNeeded();
    refreshUI();
    isBooted = true;
    await checkForceJoinGateOnBoot();

    // অ্যাপ খোলা রেখে পরে ফিরে এলে, ক্যাশ পুরনো হলে তবেই নতুন করে পড়বে
    document.addEventListener('visibilitychange', async () => {
      if (document.visibilityState !== 'visible' || isAntiAdSkipActive) return;
      if (isFresh('user') && isFresh('config') && isFresh('summary')) return;
      try {
        await loadData(false);
        await resetDailyIfNeeded();
        refreshUI();
        evaluateSystemBlockState();
      } catch (e) {}
    });
  } catch (err) {
    if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
    document.getElementById('loader').style.display = 'flex';
    document.getElementById('loader-sub-txt').innerText = 'সার্ভার সংযোগে সমস্যা হয়েছে! একটু পর চেষ্টা করুন।';
    toast('অ্যাপ লোড হতে সমস্যা হয়েছে!');
  }
};
