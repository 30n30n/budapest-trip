// =========================================================================
// CONSTANTS, I18N (EN / FA) & PLACEHOLDER DEFAULTS
// =========================================================================
const STORAGE_KEY = 'bp_planner_ios_v1';
const ACTIVE_TRIP_KEY = 'bp_active_trip_id';
const LANG_KEY = 'bp_app_lang';

let currentLang = localStorage.getItem(LANG_KEY) || 'en';

const I18N = {
  en: {
    trip: 'Trip',
    daily: 'Daily Plan',
    flights: 'Flights',
    accommodation: 'Accommodation',
    things: 'Things to Do',
    expenses: 'Expenses',
    packing: 'Packing',
    bookings: 'Bookings',
    notes: 'Notes',
    activeTravel: 'Active Travel',
    newTravel: 'New Travel',
    signOut: 'Sign Out',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    all: 'All',
    allDays: 'All Days',
    addActivity: 'Add Activity',
    addFlight: 'Add Flight',
    addStay: 'Add Stay',
    addExpense: 'Add Expense',
    addBooking: 'Add Booking',
    addNote: 'Add Note',
    addItem: 'Add Item',
    deleteTitle: 'Delete this item?',
    deleteMsg: 'This action cannot be undone.',
    synced: 'Synced to cloud',
    syncing: 'Syncing...',
    loading: 'Loading trip...',
    preview: 'Preview Mode • Local Save',
    boardingCountdown: 'Boarding Countdown',
    days: 'Days',
    hours: 'Hours',
    totalExpenses: 'Total Expenses',
    totalSpent: 'Total Spent',
    expensesLogged: 'Expenses Logged',
    topCategory: 'Top Category',
    spendingBreakdown: 'Spending Breakdown',
    byCategory: 'By Category',
    allExpenses: 'All Expenses',
    noExpenses: 'No expenses logged yet.',
    placesToSee: 'Places to See',
    foodToTry: 'Food to Try',
    openThings: 'Open Things to Do →',
    refreshLive: 'Refresh live',
    refreshing: 'Refreshing...',
    scanEntrance: 'Scan at Entrance',
    packed: 'packed',
    spent: 'spent'
  },
  fa: {
    trip: 'سفر',
    daily: 'برنامه روزانه',
    flights: 'پروازها',
    accommodation: 'اقامتگاه',
    things: 'دیدنی‌ها',
    expenses: 'هزینه‌ها',
    packing: 'چمدان',
    bookings: 'رزروها',
    notes: 'یادداشت‌ها',
    activeTravel: 'سفر فعال',
    newTravel: 'سفر جدید',
    signOut: 'خروج',
    cancel: 'انصراف',
    save: 'ذخیره',
    delete: 'حذف',
    edit: 'ویرایش',
    add: 'افزودن',
    all: 'همه',
    allDays: 'همه روزها',
    addActivity: 'افزودن برنامه',
    addFlight: 'افزودن پرواز',
    addStay: 'افزودن اقامتگاه',
    addExpense: 'ثبت هزینه',
    addBooking: 'افزودن رزرو',
    addNote: 'افزودن یادداشت',
    addItem: 'افزودن مورد',
    deleteTitle: 'این مورد حذف شود؟',
    deleteMsg: 'این عملیات قابل بازگشت نیست.',
    synced: 'همگام با کلود',
    syncing: 'در حال همگام‌سازی...',
    loading: 'در حال بارگذاری...',
    preview: 'حالت پیش‌نمایش • ذخیره محلی',
    boardingCountdown: 'شمارش معکوس پرواز',
    days: 'روز',
    hours: 'ساعت',
    totalExpenses: 'مجموع هزینه‌ها',
    totalSpent: 'کل هزینه',
    expensesLogged: 'تعداد هزینه‌ها',
    topCategory: 'بیشترین دسته',
    spendingBreakdown: 'تفکیک هزینه‌ها',
    byCategory: 'بر اساس دسته‌بندی',
    allExpenses: 'همه هزینه‌ها',
    noExpenses: 'هنوز هزینه‌ای ثبت نشده است.',
    placesToSee: 'مکان‌های دیدنی',
    foodToTry: 'غذاهای پیشنهادی',
    openThings: 'مشاهده دیدنی‌ها ←',
    refreshLive: 'به‌روزرسانی زنده',
    refreshing: 'در حال دریافت...',
    scanEntrance: 'اسکن در ورودی',
    packed: 'آماده شده',
    spent: 'هزینه شده'
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

window.setAppLang = (lang) => {
  currentLang = lang === 'fa' ? 'fa' : 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'fa' ? 'rtl' : 'ltr';

  const enBtn = document.getElementById('lang-en-btn');
  const faBtn = document.getElementById('lang-fa-btn');
  if (enBtn && faBtn) {
    enBtn.className = `flex-1 py-1.5 rounded-xl text-xs font-semibold transition ${currentLang === 'en' ? 'bg-[#272242] text-white shadow-sm' : 'text-[#5e587a] hover:bg-white/70'}`;
    faBtn.className = `flex-1 py-1.5 rounded-xl text-xs font-semibold transition ${currentLang === 'fa' ? 'bg-[#272242] text-white shadow-sm' : 'text-[#5e587a] hover:bg-white/70'}`;
  }

  document.querySelectorAll('#nav-links .nav-item').forEach(btn => {
    const labelSpan = btn.querySelector('span > span');
    if (labelSpan && I18N[currentLang][btn.dataset.tab]) {
      labelSpan.textContent = t(btn.dataset.tab);
    }
  });

  const activeLabel = document.getElementById('active-travel-label');
  if (activeLabel) activeLabel.textContent = t('activeTravel');
  const newTravelBtnSpan = document.querySelector('#new-travel-btn span');
  if (newTravelBtnSpan) newTravelBtnSpan.textContent = t('newTravel');
  const signOutLabel = document.getElementById('sign-out-label');
  if (signOutLabel) signOutLabel.textContent = t('signOut');
  const modalCancel = document.getElementById('modal-cancel');
  if (modalCancel) modalCancel.textContent = t('cancel');
  const modalSave = document.getElementById('modal-save-btn');
  if (modalSave) modalSave.textContent = t('save');
  const confirmTitle = document.getElementById('confirm-title');
  if (confirmTitle) confirmTitle.textContent = t('deleteTitle');
  const confirmCancel = document.getElementById('confirm-cancel');
  if (confirmCancel) confirmCancel.textContent = t('cancel');
  const confirmOk = document.getElementById('confirm-ok');
  if (confirmOk) confirmOk.textContent = t('delete');

  renderTripSwitcher();
  renderAll();
};

const TRIP_DAYS = [
  { key: '2027-01-11', label: 'Day 1 • Mon, Jan 11', short: 'Mon 11', subtitle: 'Arrival' },
  { key: '2027-01-12', label: 'Day 2 • Tue, Jan 12', short: 'Tue 12', subtitle: 'Day 2' },
  { key: '2027-01-13', label: 'Day 3 • Wed, Jan 13', short: 'Wed 13', subtitle: 'Day 3' },
  { key: '2027-01-14', label: 'Day 4 • Thu, Jan 14', short: 'Thu 14', subtitle: 'Day 4' },
  { key: '2027-01-15', label: 'Day 5 • Fri, Jan 15', short: 'Fri 15', subtitle: 'Departure' }
];

const EXPENSE_CATEGORIES = [
  'Flights', 'Parking', 'Accommodation', 'Transport', 'Food', 'Entrance', 'Drinks', 'Shopping', 'Other'
];

const CATEGORY_COLORS = {
  'Flights': '#6366f1',
  'Parking': '#14b8a6',
  'Accommodation': '#a855f7',
  'Transport': '#3b82f6',
  'Food': '#f59e0b',
  'Entrance': '#ec4899',
  'Drinks': '#06b6d4',
  'Shopping': '#fb7185',
  'Other': '#94a3b8'
};

const PASTEL_CLASSES = [
  'pastel-blush', 'pastel-cream', 'pastel-mint', 'pastel-sky', 'pastel-lavender', 'pastel-peach', 'pastel-teal'
];

const THINGS_CATEGORIES = [
  { key: 'placesToSee', label: 'Places to See', icon: 'landmark' },
  { key: 'activities', label: 'Things to Do', icon: 'sparkles' },
  { key: 'foodToTry', label: 'Food to Try', icon: 'utensils' }
];

const PACKING_SECTIONS = [
  { key: 'sina_backpack', label: "Sina's Backpack", shortLabel: "Sina's Backpack", icon: 'backpack', badge: 'Backpack', pastel: 'pastel-sky' },
  { key: 'mercedes_backpack', label: "Mercedes's Backpack", shortLabel: "Mercedes's Backpack", icon: 'backpack', badge: 'Backpack', pastel: 'pastel-blush' },
  { key: 'sina_wear', label: "Sina — What to Wear", shortLabel: "Sina — Wear", icon: 'shirt', badge: 'Outfit', pastel: 'pastel-mint' },
  { key: 'mercedes_wear', label: "Mercedes — What to Wear", shortLabel: "Mercedes — Wear", icon: 'shirt', badge: 'Outfit', pastel: 'pastel-lavender' }
];

const DEFAULT_DATA = {
  trip: {
    greetingName: 'Sina & Mercedes',
    destination: 'Budapest, Hungary',
    dateRange: 'January 11 – January 15, 2027'
  },
  flights: [],
  parking: [],
  lounge: [],
  accommodation: [],
  accommodationNotes: [],
  placesToSee: [],
  activities: [],
  foodToTry: [],
  expenses: [],
  packing: [],
  bookings: [],
  notes: [],
  dailyPlan: []
};

// Dynamic multi-trip state
let currentTripId = localStorage.getItem(ACTIVE_TRIP_KEY) || 'budapest-2027';
let tripsList = [
  { id: 'budapest-2027', name: 'Budapest 2027', year: '2027', city: 'Budapest', dateRange: 'Jan 11–15, 2027' }
];
let tripsIndexRef = null;

function createEmptyTripData(name, city, year, dateRange) {
  return {
    trip: {
      greetingName: 'Sina & Mercedes',
      destination: city || name,
      dateRange: dateRange || year || ''
    },
    flights: [], parking: [], lounge: [], accommodation: [], accommodationNotes: [],
    placesToSee: [], activities: [], foodToTry: [], expenses: [], packing: [],
    bookings: [], notes: [], dailyPlan: []
  };
}

// =========================================================================
// FIREBASE CONFIGURATION
// =========================================================================
const firebaseConfig = {
  apiKey: "AIzaSyAKVCciksaAz7CcdRtXFzAqkm5s7sx4-Uw",
  authDomain: "budapest-planner.firebaseapp.com",
  projectId: "budapest-planner",
  storageBucket: "budapest-planner.firebasestorage.app",
  messagingSenderId: "685364934277",
  appId: "1:685364934277:web:9d7fd778afb7293af41bec",
  measurementId: "G-J5JY5ZK13H"
};

const IS_DEMO_MODE = !firebaseConfig.apiKey || firebaseConfig.apiKey === "YOUR_API_KEY";
let db = null;
let auth = null;
let tripDocRef = null;
let firestoreUnsubscribe = null;
let isRemoteUpdate = false;

// =========================================================================
// APP STATE & CORE UTILITIES
// =========================================================================
let state = loadState();
let currentTab = 'trip';
let dailyFilter = 'All';
let thingsFilter = 'All';
let expenseFilter = 'All';
let packingFilter = 'All';
let expenseChart = null;
let lastWeatherCity = '';

const DEFAULT_WEATHER = {
  city: '',
  updated: 'Loading forecast...',
  currentTemp: '—',
  feelsLike: '—',
  condition: 'Live forecast',
  wind: '—',
  humidity: '—',
  rainChance: '—',
  icon: 'cloud-sun',
  days: []
};
let weatherState = JSON.parse(JSON.stringify(DEFAULT_WEATHER));
let weatherLoading = false;

function normalizeState(parsed) {
  return {
    ...JSON.parse(JSON.stringify(DEFAULT_DATA)),
    ...parsed,
    flights: Array.isArray(parsed.flights) ? parsed.flights : [],
    parking: Array.isArray(parsed.parking) ? parsed.parking : [],
    lounge: Array.isArray(parsed.lounge) ? parsed.lounge : [],
    accommodation: Array.isArray(parsed.accommodation) ? parsed.accommodation : [],
    accommodationNotes: Array.isArray(parsed.accommodationNotes) ? parsed.accommodationNotes : [],
    placesToSee: Array.isArray(parsed.placesToSee) ? parsed.placesToSee : [],
    activities: Array.isArray(parsed.activities) ? parsed.activities : [],
    foodToTry: Array.isArray(parsed.foodToTry) ? parsed.foodToTry : [],
    expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
    packing: Array.isArray(parsed.packing) ? parsed.packing : [],
    bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
    notes: Array.isArray(parsed.notes) ? parsed.notes : [],
    dailyPlan: Array.isArray(parsed.dailyPlan) ? parsed.dailyPlan : []
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(`${STORAGE_KEY}_${currentTripId}`) || localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeState(JSON.parse(saved));
  } catch (e) {
    console.warn('Could not load saved state, using defaults:', e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState(toastMsg) {
  try {
    localStorage.setItem(`${STORAGE_KEY}_${currentTripId}`, JSON.stringify(state));
    if (!IS_DEMO_MODE && tripDocRef && auth && auth.currentUser && !isRemoteUpdate) {
      updateSyncIndicator(t('syncing'), 'amber');
      tripDocRef.set(state)
        .then(() => updateSyncIndicator(t('synced'), 'emerald'))
        .catch(err => {
          console.error('Firestore write failed:', err);
          updateSyncIndicator('Cloud sync error', 'rose');
          showToast('Cloud sync error', 'error');
        });
    } else if (IS_DEMO_MODE) {
      updateSyncIndicator(t('preview'), 'emerald');
    }
    if (toastMsg) showToast(toastMsg);
  } catch (e) {
    console.error('Could not save state:', e);
    showToast('Could not save changes', 'error');
  }
}

function updateSyncIndicator(text, tone = 'emerald') {
  const el = document.getElementById('sync-text');
  const dot = document.getElementById('sync-dot');
  if (el) el.textContent = text;
  if (dot) {
    dot.className = 'w-1.5 h-1.5 rounded-full inline-block ' + (
      tone === 'amber' ? 'bg-amber-400 animate-pulse' :
      tone === 'rose' ? 'bg-rose-500' : 'bg-emerald-500'
    );
  }
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getTotalExpenses() {
  return state.expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
}

function parseFlightDate(dateStr, timeStr) {
  if (!dateStr) return null;
  let y, m, d;
  if (dateStr.includes('/')) {
    const parts = dateStr.split('/').map(Number);
    if (parts.length !== 3) return null;
    [d, m, y] = parts;
  } else if (dateStr.includes('-')) {
    const parts = dateStr.split('-').map(Number);
    if (parts.length !== 3) return null;
    [y, m, d] = parts;
  } else {
    return null;
  }
  let hh = 12, mm = 0;
  if (timeStr && timeStr.includes(':')) {
    [hh, mm] = timeStr.split(':').map(Number);
  }
  return new Date(y, m - 1, d, hh || 0, mm || 0);
}

function getFlightCountdownDetails() {
  const outbound = state.flights && state.flights.length ? state.flights[0] : null;
  const target = outbound ? parseFlightDate(outbound.date, outbound.departure) : null;
  const startRef = new Date('2026-12-28T00:00:00');
  const now = new Date();
  const diffMs = target ? (target - now) : 0;

  const subLabel = target
    ? target.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + (outbound && outbound.departure ? ` • ${outbound.departure}` : '')
    : 'Set flight date';

  if (!target || diffMs <= 0) {
    return { days: 0, hours: 0, subLabel, progress: target ? 100 : 0 };
  }

  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  const totalSpan = target - startRef;
  const elapsed = Math.max(0, now - startRef);
  const rawPct = totalSpan > 0 ? (elapsed / totalSpan) * 100 : 8;
  const progress = Math.min(94, Math.max(8, Math.round(rawPct)));

  return { days, hours, subLabel, progress };
}

function getActiveCityName() {
  const activeTripMeta = tripsList.find(tr => tr.id === currentTripId);
  if (activeTripMeta && activeTripMeta.city) return activeTripMeta.city;
  return (state.trip && state.trip.destination) ? state.trip.destination.split(',')[0].trim() : 'Trip';
}

function renderCityBackground() {
  const el = document.getElementById('bg-city');
  if (!el) return;
  const rawCity = getActiveCityName();
  const city = rawCity.toLowerCase();
  const label = escapeHtml(rawCity.toUpperCase());

  if (city.includes('budapest')) {
    el.innerHTML = `
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="54%" y="260" text-anchor="middle" fill="#6353a8" fill-opacity="0.09" font-size="155" font-weight="800" letter-spacing="18" font-family="Plus Jakarta Sans, Inter, sans-serif">${label}</text>
        <circle cx="1100" cy="220" r="95" fill="#fde3a7" fill-opacity="0.6"/>
        <circle cx="1100" cy="220" r="62" fill="#fffaf0" fill-opacity="0.88"/>
        <path d="M0 720 Q 220 530 480 630 T 980 620 T 1440 560 L 1440 900 L 0 900 Z" fill="#b9a3e8" fill-opacity="0.48"/>
        <g fill="#8c75c7" fill-opacity="0.68">
          <rect x="820" y="645" width="460" height="85" rx="6"/>
          <path d="M985 645 Q1050 485 1115 645 Z"/>
          <rect x="1042" y="472" width="16" height="36" rx="4"/>
          <polygon points="845,645 860,575 875,645"/>
          <polygon points="910,645 926,548 942,645"/>
          <polygon points="1160,645 1176,548 1192,645"/>
          <polygon points="1225,645 1240,575 1255,645"/>
        </g>
        <path d="M0 728 Q360 708 720 732 T1440 720 L 1440 900 L 0 900 Z" fill="#9bcdf8" fill-opacity="0.58"/>
      </svg>`;
  } else if (city.includes('barcelona')) {
    el.innerHTML = `
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="54%" y="255" text-anchor="middle" fill="#b86b86" fill-opacity="0.10" font-size="145" font-weight="800" letter-spacing="16" font-family="Plus Jakarta Sans, Inter, sans-serif">${label}</text>
        <circle cx="1110" cy="200" r="108" fill="#fcd88c" fill-opacity="0.62"/>
        <circle cx="1110" cy="200" r="64" fill="#fffaf0" fill-opacity="0.9"/>
        <path d="M0 725 Q 260 540 580 665 T 1180 645 T 1440 585 L 1440 900 L 0 900 Z" fill="#f3b6c6" fill-opacity="0.48"/>
        <g fill="#9f89d8" fill-opacity="0.72">
          <rect x="850" y="630" width="240" height="110" rx="8"/>
          <polygon points="878,630 898,465 918,630"/>
          <polygon points="918,630 940,405 962,630"/>
          <polygon points="958,630 982,335 1006,630"/>
          <polygon points="1002,630 1024,405 1046,630"/>
          <polygon points="1042,630 1060,468 1078,630"/>
          <circle cx="982" cy="326" r="9" fill="#fffaf0"/>
        </g>
        <path d="M0 735 Q360 708 720 740 T1440 718 L 1440 900 L 0 900 Z" fill="#8dc5f8" fill-opacity="0.58"/>
        <g stroke="#ffffff" stroke-opacity="0.72" stroke-width="3" stroke-linecap="round">
          <path d="M180 788 Q245 776 310 788"/>
          <path d="M560 812 Q635 800 710 812"/>
          <path d="M980 792 Q1055 780 1130 792"/>
        </g>
      </svg>`;
  } else {
    el.innerHTML = `
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="54%" y="255" text-anchor="middle" fill="#6353a8" fill-opacity="0.09" font-size="145" font-weight="800" letter-spacing="16" font-family="Plus Jakarta Sans, Inter, sans-serif">${label}</text>
        <circle cx="1090" cy="220" r="92" fill="#fcd88c" fill-opacity="0.56"/>
        <path d="M0 730 Q 320 535 640 680 T 1280 605 L 1440 645 L 1440 900 L 0 900 Z" fill="#bda8ec" fill-opacity="0.46"/>
        <path d="M0 750 Q 400 700 800 755 T 1440 722 L 1440 900 L 0 900 Z" fill="#8dc5f8" fill-opacity="0.52"/>
      </svg>`;
  }
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast-enter pointer-events-auto px-4 py-2.5 rounded-2xl text-xs font-semibold shadow-lg border backdrop-blur-md flex items-center gap-2 ${
    type === 'error'
      ? 'bg-rose-600/95 text-white border-rose-500'
      : 'bg-[#272242]/92 text-white border-white/20'
  }`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 2400);
}

function confirmAction(message, onConfirm) {
  const overlay = document.getElementById('confirm-overlay');
  const msgEl = document.getElementById('confirm-message');
  if (!overlay || !msgEl) return;
  msgEl.textContent = message;
  overlay.classList.remove('hidden');
  const cleanup = () => overlay.classList.add('hidden');
  document.getElementById('confirm-ok').onclick = () => { cleanup(); onConfirm(); };
  document.getElementById('confirm-cancel').onclick = cleanup;
}

function openModal(title, fields, onSave) {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent = title;
  const fieldsEl = document.getElementById('modal-fields');
  const form = document.getElementById('modal-form');

  fieldsEl.innerHTML = fields.map(f => {
    const val = f.value !== undefined && f.value !== null ? escapeHtml(f.value) : '';
    if (f.type === 'textarea') {
      return `
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-[#6e688a] mb-1.5">${escapeHtml(f.label)}</label>
          <textarea dir="auto" name="${f.name}" rows="${f.rows || 3}" ${f.required ? 'required' : ''} placeholder="${escapeHtml(f.placeholder || '')}" class="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#272242] focus:outline-none focus:ring-2 focus:ring-indigo-300 transition">${val}</textarea>
        </div>`;
    } else if (f.type === 'select') {
      const opts = f.options.map(o => `<option value="${escapeHtml(o)}" ${o === f.value ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('');
      return `
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-[#6e688a] mb-1.5">${escapeHtml(f.label)}</label>
          <select name="${f.name}" class="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#272242] focus:outline-none focus:ring-2 focus:ring-indigo-300 transition">${opts}</select>
        </div>`;
    }
    return `
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-wider text-[#6e688a] mb-1.5">${escapeHtml(f.label)}</label>
        <input dir="auto" type="${f.type || 'text'}" name="${f.name}" value="${val}" ${f.step ? `step="${f.step}"` : ''} ${f.required ? 'required' : ''} placeholder="${escapeHtml(f.placeholder || '')}" class="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#272242] focus:outline-none focus:ring-2 focus:ring-indigo-300 transition" />
      </div>`;
  }).join('');

  overlay.classList.remove('hidden');
  const close = () => overlay.classList.add('hidden');
  document.getElementById('modal-close').onclick = close;
  document.getElementById('modal-cancel').onclick = close;

  form.onsubmit = (e) => {
    e.preventDefault();
    const data = {};
    for (const [k, v] of new FormData(form).entries()) data[k] = String(v).trim();
    onSave(data);
    close();
  };
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('#nav-links .nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `page-${tab}`);
  });
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar && overlay) {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
  }
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.switchTab = switchTab;

function renderAll() {
  renderCityBackground();
  renderTripPage();
  renderDailyPlanPage();
  renderFlightsPage();
  renderAccommodationPage();
  renderThingsPage();
  renderExpensesPage();
  renderPackingPage();
  renderBookingsPage();
  renderNotesPage();
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

// Weather helpers
function mapWmoCode(code) {
  if (code === 0) return { cond: 'Clear sky', icon: 'sun' };
  if (code <= 2) return { cond: 'Partly sunny', icon: 'cloud-sun' };
  if (code === 3) return { cond: 'Cloudy', icon: 'cloud' };
  if (code >= 45 && code <= 48) return { cond: 'Foggy', icon: 'cloud-fog' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { cond: 'Light rain', icon: 'cloud-rain' };
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return { cond: 'Snow', icon: 'cloud-snow' };
  return { cond: 'Cloudy', icon: 'cloud' };
}

function maybeAutoFetchWeather() {
  const city = getActiveCityName();
  if (!city || city === 'Trip' || weatherLoading) return;
  if (lastWeatherCity.toLowerCase() !== city.toLowerCase() || !weatherState.days.length) {
    lastWeatherCity = city;
    refreshLiveWeather(true);
  }
}

window.refreshLiveWeather = async (silent = false) => {
  if (weatherLoading) return;
  weatherLoading = true;
  renderAll();
  const cityName = getActiveCityName();
  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`);
    const geoData = await geoRes.json();
    const loc = (geoData.results && geoData.results[0]) ? geoData.results[0] : { latitude: 47.4979, longitude: 19.0402 };
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&wind_speed_unit=mph&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Network response not ok');
    const data = await res.json();
    const cur = data.current || {};
    const curMap = mapWmoCode(cur.weather_code ?? 3);
    const daily = data.daily || {};
    const days = (daily.time || []).slice(0, 7).map((iso, idx) => {
      const d = new Date(iso + 'T12:00:00');
      const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '');
      const m = mapWmoCode((daily.weather_code || [])[idx] ?? 3);
      const pop = (daily.precipitation_probability_max || [])[idx];
      return {
        day: label,
        hi: Math.round((daily.temperature_2m_max || [])[idx] ?? 12),
        lo: Math.round((daily.temperature_2m_min || [])[idx] ?? 6),
        cond: m.cond,
        pop: pop !== undefined ? `${pop}% precip` : '—',
        icon: m.icon
      };
    });
    weatherState = {
      city: cityName,
      updated: `Live • ${cityName}`,
      currentTemp: Math.round(cur.temperature_2m ?? 12),
      feelsLike: Math.round(cur.apparent_temperature ?? 11),
      condition: curMap.cond,
      wind: `${Math.round(cur.wind_speed_10m ?? 9)} mph`,
      humidity: `${Math.round(cur.relative_humidity_2m ?? 60)}%`,
      rainChance: days.length ? days[0].pop : '10%',
      icon: curMap.icon,
      days: days.length ? days : []
    };
    lastWeatherCity = cityName;
    if (!silent) showToast(`Live weather updated for ${cityName}`);
  } catch (err) {
    console.warn('Weather fetch failed:', err);
    if (!silent) showToast('Could not fetch live weather', 'error');
  } finally {
    weatherLoading = false;
    renderAll();
  }
};

// =========================================================================
// PAGE 1: TRIP DASHBOARD
// =========================================================================
function renderTripPage() {
  const container = document.getElementById('page-trip');
  const activeTripMeta = tripsList.find(t => t.id === currentTripId);
  const displayDest = getActiveCityName();
  const displayDates = (activeTripMeta && activeTripMeta.dateRange) ? activeTripMeta.dateRange : (state.trip?.dateRange || '');
  const totalSpent = getTotalExpenses();
  const placesCount = state.placesToSee.length;
  const activitiesCount = state.activities.length;
  const foodCount = state.foodToTry.length;
  const totalThings = placesCount + activitiesCount + foodCount;
  const packedCount = state.packing.filter(i => i.packed).length;
  const countdown = getFlightCountdownDetails();

  const flightText = state.flights.length ? `${state.flights[0].originCode} ⇄ ${state.flights[0].destCode}` : '—';
  const flightRef = state.flights.length && state.flights[0].bookingRef ? state.flights[0].bookingRef : '—';
  const flightNo = state.flights.length && state.flights[0].flightNo ? state.flights[0].flightNo : 'Flight';
  const originCode = state.flights.length && state.flights[0].originCode ? state.flights[0].originCode : 'TRN';
  const originCity = state.flights.length && state.flights[0].origin ? state.flights[0].origin : 'Origin';
  const destCode = state.flights.length && state.flights[0].destCode ? state.flights[0].destCode : 'DEST';
  const destCity = state.flights.length && state.flights[0].destination ? state.flights[0].destination : displayDest;
  const parkText = state.parking.length ? (state.parking[0].provider || 'Parking') : '—';
  const hotelText = state.accommodation.length ? state.accommodation[0].name : '—';

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pt-1">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5e587a] mb-2">
            ${escapeHtml(displayDest.toUpperCase())}${displayDates ? ` &nbsp;•&nbsp; ${escapeHtml(displayDates.toUpperCase())}` : ''}
          </p>
          <h2 class="text-4xl sm:text-5xl font-bold text-[#272242] tracking-tight leading-[1.08]">
            ${currentLang === 'fa' ? 'سلام،<br class="hidden sm:block" /> سینا و مرسدس' : 'Hello,<br class="hidden sm:block" /> Sina & Mercedes'}
          </h2>
          <p class="text-base text-[#5e587a] font-medium mt-2">${escapeHtml(displayDest)}</p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 lg:justify-end">
          <div class="frosted-pill px-4 py-2 rounded-full flex items-center gap-2 text-xs font-semibold text-[#272242]">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span class="ltr-keep">€${totalSpent.toFixed(2)}</span>
            <span>${t('spent')}</span>
          </div>
          <div class="frosted-pill px-3.5 py-1.5 rounded-full flex items-center gap-2.5 text-xs font-semibold text-[#272242]">
            <span class="w-7 h-7 rounded-full border-2 border-indigo-300 bg-white/90 flex items-center justify-center text-[11px] font-bold text-[#272242]">${totalThings}</span>
            <span>${packedCount} ${t('packed')}</span>
          </div>
        </div>
      </div>

      <div class="flight-tracker-card rounded-[28px] p-5 sm:p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <i data-lucide="plane-takeoff" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-600">${t('boardingCountdown')}</p>
              <p class="text-sm font-bold text-[#272242] ltr-keep">${escapeHtml(flightNo)} &nbsp;•&nbsp; Ref: <span class="font-mono">${escapeHtml(flightRef)}</span></p>
            </div>
          </div>
          <div class="flex items-center gap-2 self-start sm:self-center">
            <div class="px-4 py-2 rounded-2xl bg-white/90 border border-indigo-100 shadow-sm text-center min-w-[72px]">
              <p class="text-xl font-extrabold text-indigo-950 leading-none">${countdown.days}</p>
              <p class="text-[9px] font-bold uppercase tracking-wider text-indigo-500 mt-1">${t('days')}</p>
            </div>
            <div class="px-4 py-2 rounded-2xl bg-white/90 border border-indigo-100 shadow-sm text-center min-w-[72px]">
              <p class="text-xl font-extrabold text-indigo-950 leading-none">${countdown.hours}</p>
              <p class="text-[9px] font-bold uppercase tracking-wider text-indigo-500 mt-1">${t('hours')}</p>
            </div>
          </div>
        </div>

        <div class="space-y-2.5">
          <div class="flex items-end justify-between gap-2 ltr-keep">
            <div>
              <p class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1e1b4b]">${escapeHtml(originCode)}</p>
              <p class="text-xs font-medium text-[#5e587a]">${escapeHtml(originCity)}</p>
            </div>
            <div class="text-center pb-0.5">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50/90 border border-indigo-100 text-[11px] font-bold text-indigo-700">
                <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                ${escapeHtml(countdown.subLabel)}
              </span>
            </div>
            <div class="text-right">
              <p class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1e1b4b]">${escapeHtml(destCode)}</p>
              <p class="text-xs font-medium text-[#5e587a]">${escapeHtml(destCity)}</p>
            </div>
          </div>
          <div class="relative py-4 flex items-center ltr-keep">
            <div class="w-full h-2.5 rounded-full bg-indigo-100/80 border border-white/90 overflow-hidden relative shadow-inner">
              <div class="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-violet-500 transition-all duration-700" style="width: ${countdown.progress}%"></div>
            </div>
            <span class="absolute left-0 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white shadow-sm"></span>
            <span class="absolute right-0 w-3.5 h-3.5 rounded-full bg-violet-500 border-2 border-white shadow-sm"></span>
            <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 text-white flex items-center justify-center plane-glow transition-all duration-700" style="left: ${countdown.progress}%">
              <i data-lucide="plane" class="w-4 h-4 rotate-45"></i>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button onclick="switchTab('flights')" class="frosted-panel rounded-2xl p-4 text-start hover:scale-[1.01] transition">
          <div class="flex items-center justify-between text-[#5e587a] mb-2">
            <span class="text-[11px] uppercase tracking-wider font-semibold">${t('flights')}</span>
            <i data-lucide="plane" class="w-4 h-4 text-indigo-500"></i>
          </div>
          <p class="text-xl font-bold text-[#272242] ltr-keep">${escapeHtml(flightText)}</p>
          <p class="text-[11px] text-[#6e688a] mt-0.5 ltr-keep">Ref: ${escapeHtml(flightRef)}</p>
        </button>

        <button onclick="switchTab('flights')" class="frosted-panel rounded-2xl p-4 text-start hover:scale-[1.01] transition">
          <div class="flex items-center justify-between text-[#5e587a] mb-2">
            <span class="text-[11px] uppercase tracking-wider font-semibold">Parking</span>
            <i data-lucide="car" class="w-4 h-4 text-teal-600"></i>
          </div>
          <p class="text-xl font-bold text-[#272242] truncate">${escapeHtml(parkText)}</p>
          <p class="text-[11px] text-[#6e688a] mt-0.5">${state.parking.length} entry(s)</p>
        </button>

        <button onclick="switchTab('accommodation')" class="frosted-panel rounded-2xl p-4 text-start hover:scale-[1.01] transition">
          <div class="flex items-center justify-between text-[#5e587a] mb-2">
            <span class="text-[11px] uppercase tracking-wider font-semibold">${t('accommodation')}</span>
            <i data-lucide="bed-double" class="w-4 h-4 text-violet-500"></i>
          </div>
          <p class="text-xl font-bold text-[#272242] truncate">${escapeHtml(hotelText)}</p>
          <p class="text-[11px] text-[#6e688a] mt-0.5">${state.accommodation.length} stay(s)</p>
        </button>

        <button onclick="switchTab('expenses')" class="frosted-panel rounded-2xl p-4 text-start hover:scale-[1.01] transition">
          <div class="flex items-center justify-between text-[#5e587a] mb-2">
            <span class="text-[11px] uppercase tracking-wider font-semibold">${t('totalExpenses')}</span>
            <i data-lucide="wallet" class="w-4 h-4 text-rose-500"></i>
          </div>
          <p class="text-xl font-bold text-[#272242] ltr-keep">€${totalSpent.toFixed(2)}</p>
          <p class="text-[11px] text-[#6e688a] mt-0.5">${state.expenses.length} item(s)</p>
        </button>
      </div>

      <div class="weather-twilight-card rounded-[28px] p-5 sm:p-6 space-y-5 text-white">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center text-sky-200 shadow-sm shrink-0">
              <i data-lucide="${weatherState.icon}" class="w-7 h-7"></i>
            </div>
            <div>
              <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-200 mb-0.5">${escapeHtml(displayDest)}</p>
              <div class="flex items-baseline gap-2.5 ltr-keep">
                <span class="text-4xl font-extrabold tracking-tight text-white">${weatherState.currentTemp === '—' ? '—' : `${weatherState.currentTemp}°C`}</span>
                <span class="text-sm font-semibold text-sky-100">${escapeHtml(weatherState.condition)}</span>
              </div>
              <p class="text-xs text-indigo-100/85 mt-0.5 font-medium ltr-keep">
                Feels ${weatherState.feelsLike === '—' ? '—' : `${weatherState.feelsLike}°C`} • ${escapeHtml(weatherState.wind)} • ${escapeHtml(weatherState.humidity)} • ${escapeHtml(weatherState.rainChance)}
              </p>
            </div>
          </div>
          <button onclick="refreshLiveWeather(false)" ${weatherLoading ? 'disabled' : ''} class="px-4 py-2 rounded-full text-xs font-bold text-indigo-950 bg-white hover:bg-sky-50 shadow-sm transition flex items-center gap-1.5 self-start sm:self-center ${weatherLoading ? 'opacity-60' : ''}">
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5 ${weatherLoading ? 'animate-spin' : ''}"></i>
            <span>${weatherLoading ? t('refreshing') : t('refreshLive')}</span>
          </button>
        </div>

        ${weatherState.days.length ? `
          <div class="flex gap-2.5 overflow-x-auto pb-1 ltr-keep">
            ${weatherState.days.map(d => `
              <div class="weather-day-pill rounded-2xl p-3.5 min-w-[132px] flex-1 flex flex-col justify-between gap-2">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-semibold text-white whitespace-nowrap">${escapeHtml(d.day)}</span>
                  <i data-lucide="${d.icon}" class="w-4 h-4 text-sky-200 shrink-0"></i>
                </div>
                <div class="flex items-baseline gap-1.5">
                  <span class="text-xl font-bold text-white">${d.hi}°</span>
                  <span class="text-xs font-medium text-indigo-200/85">/ ${d.lo}°</span>
                </div>
                <div>
                  <p class="text-[11px] font-semibold text-white/95 truncate">${escapeHtml(d.cond)}</p>
                  <p class="text-[10px] font-medium text-sky-200/90 mt-0.5">${escapeHtml(d.pop)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<p class="text-xs text-indigo-100/80">${weatherLoading ? t('refreshing') : `Loading forecast for ${escapeHtml(displayDest)}...`}</p>`}
      </div>

      <div class="frosted-panel rounded-[28px] p-5 sm:p-7 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 class="text-2xl font-bold text-[#272242]">${t('things')}</h3>
          <button onclick="switchTab('things')" class="px-5 py-3 rounded-full bg-[#272242] hover:bg-[#3a335f] text-white text-xs font-semibold shadow-sm transition self-start sm:self-center">
            ${t('openThings')}
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <button onclick="setThingsFilter('placesToSee'); switchTab('things');" class="pastel-sky rounded-3xl p-4 text-start hover:shadow-md transition flex flex-col justify-between min-h-[108px]">
            <div class="flex items-center justify-between">
              <div class="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-indigo-600 shadow-sm"><i data-lucide="landmark" class="w-4 h-4"></i></div>
              <span class="text-2xl font-bold text-[#272242]">${placesCount}</span>
            </div>
            <p class="text-base font-bold text-[#272242] mt-3">${t('placesToSee')}</p>
          </button>
          <button onclick="setThingsFilter('activities'); switchTab('things');" class="pastel-mint rounded-3xl p-4 text-start hover:shadow-md transition flex flex-col justify-between min-h-[108px]">
            <div class="flex items-center justify-between">
              <div class="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-emerald-600 shadow-sm"><i data-lucide="sparkles" class="w-4 h-4"></i></div>
              <span class="text-2xl font-bold text-[#272242]">${activitiesCount}</span>
            </div>
            <p class="text-base font-bold text-[#272242] mt-3">${t('things')}</p>
          </button>
          <button onclick="setThingsFilter('foodToTry'); switchTab('things');" class="pastel-peach rounded-3xl p-4 text-start hover:shadow-md transition flex flex-col justify-between min-h-[108px]">
            <div class="flex items-center justify-between">
              <div class="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-amber-600 shadow-sm"><i data-lucide="utensils" class="w-4 h-4"></i></div>
              <span class="text-2xl font-bold text-[#272242]">${foodCount}</span>
            </div>
            <p class="text-base font-bold text-[#272242] mt-3">${t('foodToTry')}</p>
          </button>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// PAGE 2: DAILY PLAN (DYNAMIC DATES FROM FLIGHTS)
// =========================================================================
function getActiveTripDays() {
  const outbound = state.flights && state.flights.length ? state.flights[0] : null;
  const ret = state.flights && state.flights.length > 1 ? state.flights[state.flights.length - 1] : null;

  const start = outbound ? parseFlightDate(outbound.date, '00:00') : null;
  const end = ret ? parseFlightDate(ret.date, '00:00') : null;

  if (start && end && end >= start) {
    const days = [];
    const cur = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
    let i = 1;
    while (cur <= last && i <= 30) {
      const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
      const short = cur.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
      const longDate = cur.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const subtitle = i === 1 ? 'Arrival' : (cur.getTime() === last.getTime() ? 'Departure' : `Day ${i}`);
      days.push({ key: iso, label: `Day ${i} • ${longDate}`, short, subtitle });
      cur.setDate(cur.getDate() + 1);
      i++;
    }
    return days;
  }
  return TRIP_DAYS;
}

function renderDailyPlanPage() {
  const container = document.getElementById('page-daily');
  if (!container) return;
  if (!Array.isArray(state.dailyPlan)) state.dailyPlan = [];
  const activeDays = getActiveTripDays();
  if (dailyFilter !== 'All' && !activeDays.some(d => d.key === dailyFilter)) {
    dailyFilter = 'All';
  }
  const visibleDays = dailyFilter === 'All' ? activeDays : activeDays.filter(d => d.key === dailyFilter);

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('daily')}</h2>
        <button onclick="addDailyItem('${dailyFilter === 'All' ? activeDays[0].key : dailyFilter}')" class="px-5 py-2.5 rounded-full bg-[#272242] hover:bg-[#3a335f] text-white text-xs font-semibold shadow-sm transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addActivity')}
        </button>
      </div>

      <div class="flex flex-wrap gap-2">
        <button onclick="setDailyFilter('All')" class="px-4 py-2 rounded-full text-xs font-semibold transition ${dailyFilter === 'All' ? 'bg-[#272242] text-white shadow-sm' : 'frosted-pill text-[#5e587a] hover:bg-white'}">
          ${t('allDays')} (${state.dailyPlan.length})
        </button>
        ${activeDays.map(d => {
          const count = state.dailyPlan.filter(i => i.day === d.key).length;
          return `<button onclick="setDailyFilter('${d.key}')" class="px-4 py-2 rounded-full text-xs font-semibold transition ${dailyFilter === d.key ? 'bg-[#272242] text-white shadow-sm' : 'frosted-pill text-[#5e587a] hover:bg-white'}">${escapeHtml(d.short)} (${count})</button>`;
        }).join('')}
      </div>

      <div class="space-y-5">
        ${visibleDays.map((d, dIdx) => {
          const items = state.dailyPlan.filter(i => i.day === d.key);
          const doneCount = items.filter(i => i.done).length;
          return `
            <div class="frosted-panel rounded-[28px] p-5 sm:p-6 space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/80">
                <div>
                  <h3 class="text-2xl font-bold text-[#272242]">${escapeHtml(d.label)}</h3>
                  <p class="text-xs text-[#6e688a] mt-0.5">${escapeHtml(d.subtitle)} • ${doneCount}/${items.length}</p>
                </div>
                <button onclick="addDailyItem('${d.key}')" class="frosted-pill px-3.5 py-2 rounded-full text-xs font-semibold text-[#272242] hover:bg-white transition flex items-center gap-1.5 self-start sm:self-center">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i> ${escapeHtml(d.short)}
                </button>
              </div>
              ${items.length === 0 ? `<p class="text-xs text-[#6e688a] italic py-6 text-center border border-dashed border-[#272242]/15 rounded-2xl bg-white/30">—</p>` : `
                <div class="space-y-3">
                  ${items.map((item, idx) => `
                    <div class="${PASTEL_CLASSES[(dIdx + idx) % PASTEL_CLASSES.length]} rounded-2xl p-4 flex items-start justify-between gap-3 shadow-sm">
                      <div class="flex items-start gap-3 min-w-0 flex-1">
                        <button onclick="toggleDailyItem('${item.id}')" class="mt-0.5 w-7 h-7 rounded-full border-2 flex items-center justify-center transition shrink-0 ${item.done ? 'bg-white border-white text-emerald-600 shadow-sm' : 'bg-white/40 border-white/90 hover:bg-white/80 text-transparent'}"><i data-lucide="check" class="w-3.5 h-3.5"></i></button>
                        <div class="min-w-0 flex-1">
                          ${item.time ? `<span class="inline-block px-2.5 py-0.5 rounded-full bg-white/80 text-[10px] font-bold uppercase tracking-wider text-[#272242] mb-1">${escapeHtml(item.time)}</span>` : ''}
                          <p dir="auto" class="text-sm sm:text-base font-bold text-[#272242] text-start ${item.done ? 'line-through opacity-55' : ''}">${escapeHtml(item.title)}</p>
                          ${item.details ? `<p dir="auto" class="text-xs text-[#4d4766] mt-1 whitespace-pre-wrap leading-relaxed text-start ${item.done ? 'opacity-50' : ''}">${escapeHtml(item.details)}</p>` : ''}
                        </div>
                      </div>
                      <div class="flex items-center gap-1 shrink-0">
                        <button onclick="editDailyItem('${item.id}')" class="p-1.5 rounded-lg bg-white/50 hover:bg-white text-[#4c4666] transition"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                        <button onclick="deleteDailyItem('${item.id}')" class="p-1.5 rounded-lg bg-white/50 hover:bg-rose-500 hover:text-white text-[#4c4666] transition"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

window.setDailyFilter = (k) => { dailyFilter = k; renderAll(); };
window.addDailyItem = (defaultDayKey) => {
  const activeDays = getActiveTripDays();
  const dayOptions = activeDays.map(d => d.label);
  const currentDay = activeDays.find(d => d.key === defaultDayKey) || activeDays[0];
  openModal(t('addActivity'), [
    { name: 'dayLabel', label: 'Day', type: 'select', options: dayOptions, value: currentDay.label },
    { name: 'time', label: 'Time Slot', placeholder: '09:00 / Morning / Evening' },
    { name: 'title', label: 'Title', required: true },
    { name: 'details', label: 'Details', type: 'textarea', rows: 4 }
  ], (data) => {
    const chosen = activeDays.find(d => d.label === data.dayLabel) || activeDays[0];
    state.dailyPlan.push({ id: generateId('day'), day: chosen.key, time: data.time, title: data.title, details: data.details, done: false });
    saveState('Saved');
    renderAll();
  });
};
window.toggleDailyItem = (id) => {
  const item = state.dailyPlan.find(x => x.id === id);
  if (item) { item.done = !item.done; saveState(); renderAll(); }
};
window.editDailyItem = (id) => {
  const item = state.dailyPlan.find(x => x.id === id);
  if (!item) return;
  const activeDays = getActiveTripDays();
  const dayOptions = activeDays.map(d => d.label);
  const currentDay = activeDays.find(d => d.key === item.day) || activeDays[0];
  openModal(t('edit'), [
    { name: 'dayLabel', label: 'Day', type: 'select', options: dayOptions, value: currentDay.label },
    { name: 'time', label: 'Time Slot', value: item.time },
    { name: 'title', label: 'Title', value: item.title, required: true },
    { name: 'details', label: 'Details', type: 'textarea', rows: 4, value: item.details }
  ], (data) => {
    const chosen = activeDays.find(d => d.label === data.dayLabel) || activeDays[0];
    Object.assign(item, { day: chosen.key, time: data.time, title: data.title, details: data.details });
    saveState('Updated');
    renderAll();
  });
};
window.deleteDailyItem = (id) => confirmAction(t('deleteMsg'), () => {
  state.dailyPlan = state.dailyPlan.filter(x => x.id !== id);
  saveState('Deleted');
  renderAll();
});

// =========================================================================
// PAGE 3: FLIGHTS, PARKING & LOUNGE
// =========================================================================
function renderFlightsPage() {
  const container = document.getElementById('page-flights');
  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('flights')}</h2>
        <button onclick="addFlight()" class="frosted-pill px-4 py-2.5 rounded-full text-xs font-semibold text-[#272242] hover:bg-white transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addFlight')}
        </button>
      </div>

      <div class="space-y-4">
        ${state.flights.length === 0 ? `<div class="frosted-panel rounded-[28px] p-8 text-center text-xs text-[#6e688a]">—</div>` : state.flights.map((fl, idx) => `
          <div class="${idx % 2 === 0 ? 'pastel-sky' : 'pastel-lavender'} rounded-[28px] p-6 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div class="flex items-center gap-2.5">
                <span class="px-3 py-1 rounded-full bg-white/80 text-xs font-semibold text-[#272242] shadow-sm">${escapeHtml(fl.type)}</span>
                <span class="text-sm font-semibold text-[#272242] ltr-keep">${escapeHtml(fl.airline)} • ${escapeHtml(fl.flightNo)}</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="toggleCheckIn('${fl.id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition shadow-sm ${fl.checkedIn ? 'bg-emerald-500 text-white' : 'bg-white/80 text-[#272242] hover:bg-white'}">
                  <i data-lucide="${fl.checkedIn ? 'check-circle-2' : 'clock'}" class="w-3.5 h-3.5"></i>
                  ${fl.checkedIn ? 'Checked In' : 'Pending'}
                </button>
                <button onclick="editFlight('${fl.id}')" class="p-2 rounded-full bg-white/60 hover:bg-white text-[#272242] transition"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                <button onclick="deleteFlight('${fl.id}')" class="p-2 rounded-full bg-white/60 hover:bg-rose-500 hover:text-white text-[#272242] transition"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
              </div>
            </div>
            <div class="grid grid-cols-3 items-center gap-4 ltr-keep">
              <div>
                <p class="text-3xl sm:text-4xl font-bold text-[#272242]">${escapeHtml(fl.originCode)}</p>
                <p class="text-xs text-[#544e6f]">${escapeHtml(fl.origin)}</p>
                <p class="text-sm font-bold text-[#272242] mt-1">${escapeHtml(fl.departure)}</p>
              </div>
              <div class="text-center">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-[#544e6f] mb-1.5">${escapeHtml(fl.date)}</p>
                <div class="flex items-center gap-2">
                  <div class="h-[2px] flex-1 bg-white/80 rounded"></div>
                  <i data-lucide="plane" class="w-4 h-4 text-[#272242]"></i>
                  <div class="h-[2px] flex-1 bg-white/80 rounded"></div>
                </div>
                <p class="text-[11px] text-[#544e6f] mt-1.5">Ref: <span class="font-mono font-bold text-[#272242]">${escapeHtml(fl.bookingRef)}</span></p>
              </div>
              <div class="text-right">
                <p class="text-3xl sm:text-4xl font-bold text-[#272242]">${escapeHtml(fl.destCode)}</p>
                <p class="text-xs text-[#544e6f]">${escapeHtml(fl.destination)}</p>
                <p class="text-sm font-bold text-[#272242] mt-1">${escapeHtml(fl.arrival)}</p>
              </div>
            </div>
            <div class="boarding-divider my-5"></div>
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#423c5c]">
              <p><span class="font-semibold text-[#272242]">Passengers:</span> ${escapeHtml(fl.passengers)}</p>
              ${fl.notes ? `<span dir="auto" class="px-3 py-1 rounded-full bg-white/65 font-medium">${escapeHtml(fl.notes)}</span>` : ''}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h3 class="text-2xl font-bold text-[#272242]">Airport Parking</h3>
            <button onclick="addParking()" class="text-xs font-semibold text-[#272242] hover:opacity-70 flex items-center gap-1"><i data-lucide="plus" class="w-3.5 h-3.5"></i> ${t('add')}</button>
          </div>
          ${state.parking.map(pk => `
            <div class="frosted-panel rounded-[28px] p-6 space-y-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h4 class="font-semibold text-[#272242]">${escapeHtml(pk.provider)}</h4>
                  <p class="text-xs text-[#6e688a] mt-0.5">${escapeHtml(pk.type)}</p>
                </div>
                <div class="flex gap-1">
                  <button onclick="editParking('${pk.id}')" class="p-1.5 rounded-lg hover:bg-white text-[#5e587a] transition"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                  <button onclick="deleteParking('${pk.id}')" class="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500 transition"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div class="p-3 rounded-2xl bg-white/75 border border-white"><p class="text-[10px] uppercase text-[#6e688a] font-semibold">Booking #</p><p class="font-mono font-bold text-[#272242] mt-0.5">${escapeHtml(pk.bookingNumber)}</p></div>
                <div class="p-3 rounded-2xl bg-white/75 border border-white"><p class="text-[10px] uppercase text-[#6e688a] font-semibold">PIN</p><p class="font-mono font-bold text-indigo-700 mt-0.5">${escapeHtml(pk.pinCode)}</p></div>
              </div>
              <div class="space-y-1.5 text-xs text-[#4d4766]">
                <p><span class="font-semibold text-[#272242]">Address:</span> ${escapeHtml(pk.address)}</p>
                <p><span class="font-semibold text-[#272242]">Phone:</span> <span class="ltr-keep">${escapeHtml(pk.phone)}</span></p>
                <p><span class="font-semibold text-[#272242]">Cost:</span> <span class="text-teal-700 font-semibold">${escapeHtml(pk.cost)}</span></p>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h3 class="text-2xl font-bold text-[#272242]">Lounge & Fast Track</h3>
            <button onclick="addLounge()" class="text-xs font-semibold text-[#272242] hover:opacity-70 flex items-center gap-1"><i data-lucide="plus" class="w-3.5 h-3.5"></i> ${t('add')}</button>
          </div>
          ${state.lounge.map(lg => `
            <div class="pastel-cream rounded-[28px] p-6 space-y-3 shadow-sm">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-white/80 flex items-center justify-center text-amber-600 shadow-sm"><i data-lucide="crown" class="w-5 h-5"></i></div>
                  <div><h4 class="font-semibold text-[#272242]">${escapeHtml(lg.title)}</h4></div>
                </div>
                <div class="flex gap-1">
                  <button onclick="editLounge('${lg.id}')" class="p-1.5 rounded-lg hover:bg-white/80 text-[#5e587a] transition"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                  <button onclick="deleteLounge('${lg.id}')" class="p-1.5 rounded-lg hover:bg-rose-500 hover:text-white text-[#5e587a] transition"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </div>
              </div>
              <p dir="auto" class="text-sm text-[#3f3957] text-start">${escapeHtml(lg.access)}</p>
              ${lg.notes ? `<div dir="auto" class="p-3 rounded-2xl bg-white/60 text-xs text-[#4d4766] text-start">${escapeHtml(lg.notes)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

window.toggleCheckIn = (id) => {
  const fl = state.flights.find(x => x.id === id);
  if (fl) { fl.checkedIn = !fl.checkedIn; saveState(); renderAll(); }
};
window.addFlight = () => openModal(t('addFlight'), [
  { name: 'type', label: 'Type', placeholder: 'Outbound / Return', required: true },
  { name: 'airline', label: 'Airline', required: true },
  { name: 'flightNo', label: 'Flight Number', required: true },
  { name: 'origin', label: 'Origin City', required: true },
  { name: 'originCode', label: 'Origin Code', required: true },
  { name: 'destination', label: 'Destination City', required: true },
  { name: 'destCode', label: 'Destination Code', required: true },
  { name: 'date', label: 'Date (DD/MM/YYYY)', required: true },
  { name: 'departure', label: 'Departure Time (HH:MM)', required: true },
  { name: 'arrival', label: 'Arrival Time (HH:MM)', required: true },
  { name: 'bookingRef', label: 'Booking Ref', required: true },
  { name: 'passengers', label: 'Passengers', required: true },
  { name: 'notes', label: 'Notes', type: 'textarea' }
], (data) => { state.flights.push({ id: generateId('fl'), ...data, checkedIn: false }); saveState('Saved'); renderAll(); });
window.editFlight = (id) => {
  const fl = state.flights.find(x => x.id === id);
  if (!fl) return;
  openModal(t('edit'), [
    { name: 'type', label: 'Type', value: fl.type, required: true },
    { name: 'airline', label: 'Airline', value: fl.airline, required: true },
    { name: 'flightNo', label: 'Flight Number', value: fl.flightNo, required: true },
    { name: 'origin', label: 'Origin City', value: fl.origin, required: true },
    { name: 'originCode', label: 'Origin Code', value: fl.originCode, required: true },
    { name: 'destination', label: 'Destination City', value: fl.destination, required: true },
    { name: 'destCode', label: 'Destination Code', value: fl.destCode, required: true },
    { name: 'date', label: 'Date (DD/MM/YYYY)', value: fl.date, required: true },
    { name: 'departure', label: 'Departure Time (HH:MM)', value: fl.departure, required: true },
    { name: 'arrival', label: 'Arrival Time (HH:MM)', value: fl.arrival, required: true },
    { name: 'bookingRef', label: 'Booking Ref', value: fl.bookingRef, required: true },
    { name: 'passengers', label: 'Passengers', value: fl.passengers, required: true },
    { name: 'notes', label: 'Notes', type: 'textarea', value: fl.notes }
  ], (data) => { Object.assign(fl, data); saveState('Updated'); renderAll(); });
};
window.deleteFlight = (id) => confirmAction(t('deleteMsg'), () => { state.flights = state.flights.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

window.addParking = () => openModal('Add Parking', [
  { name: 'provider', label: 'Provider', required: true },
  { name: 'bookingNumber', label: 'Booking #' },
  { name: 'pinCode', label: 'PIN Code' },
  { name: 'address', label: 'Address' },
  { name: 'type', label: 'Type & Transfer' },
  { name: 'phone', label: 'Phone' },
  { name: 'cost', label: 'Cost' }
], (data) => { state.parking.push({ id: generateId('pk'), ...data }); saveState('Saved'); renderAll(); });
window.editParking = (id) => {
  const pk = state.parking.find(x => x.id === id);
  if (!pk) return;
  openModal(t('edit'), [
    { name: 'provider', label: 'Provider', value: pk.provider, required: true },
    { name: 'bookingNumber', label: 'Booking #', value: pk.bookingNumber },
    { name: 'pinCode', label: 'PIN Code', value: pk.pinCode },
    { name: 'address', label: 'Address', value: pk.address },
    { name: 'type', label: 'Type & Transfer', value: pk.type },
    { name: 'phone', label: 'Phone', value: pk.phone },
    { name: 'cost', label: 'Cost', value: pk.cost }
  ], (data) => { Object.assign(pk, data); saveState('Updated'); renderAll(); });
};
window.deleteParking = (id) => confirmAction(t('deleteMsg'), () => { state.parking = state.parking.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

window.addLounge = () => openModal('Add Lounge', [
  { name: 'title', label: 'Title', required: true },
  { name: 'access', label: 'Access Details', required: true },
  { name: 'notes', label: 'Notes', type: 'textarea' }
], (data) => { state.lounge.push({ id: generateId('lg'), ...data }); saveState('Saved'); renderAll(); });
window.editLounge = (id) => {
  const lg = state.lounge.find(x => x.id === id);
  if (!lg) return;
  openModal(t('edit'), [
    { name: 'title', label: 'Title', value: lg.title, required: true },
    { name: 'access', label: 'Access Details', value: lg.access, required: true },
    { name: 'notes', label: 'Notes', type: 'textarea', value: lg.notes }
  ], (data) => { Object.assign(lg, data); saveState('Updated'); renderAll(); });
};
window.deleteLounge = (id) => confirmAction(t('deleteMsg'), () => { state.lounge = state.lounge.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// PAGE 4: ACCOMMODATION
// =========================================================================
function renderAccommodationPage() {
  const container = document.getElementById('page-accommodation');
  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('accommodation')}</h2>
        <button onclick="addAccommodation()" class="frosted-pill px-4 py-2.5 rounded-full text-xs font-semibold text-[#272242] hover:bg-white transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addStay')}
        </button>
      </div>
      ${state.accommodation.length === 0 ? `<div class="frosted-panel rounded-[28px] p-8 text-center text-xs text-[#6e688a]">—</div>` : state.accommodation.map(acc => `
        <div class="frosted-panel rounded-[28px] p-6 sm:p-8 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/80 pb-5">
            <div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-xs font-semibold text-[#272242] shadow-sm mb-3"><i data-lucide="bed-double" class="w-3.5 h-3.5 text-violet-500"></i> ${escapeHtml(acc.stay)}</span>
              <h3 class="text-3xl sm:text-4xl font-bold text-[#272242]">${escapeHtml(acc.name)}</h3>
              <p class="text-sm text-[#5e587a] mt-1.5 flex items-center gap-1.5"><i data-lucide="map-pin" class="w-4 h-4 shrink-0"></i> ${escapeHtml(acc.location)}</p>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="editAccommodation('${acc.id}')" class="px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-semibold text-[#272242] shadow-sm transition flex items-center gap-1.5"><i data-lucide="pencil" class="w-3.5 h-3.5"></i> ${t('edit')}</button>
              <button onclick="deleteAccommodation('${acc.id}')" class="p-2 rounded-full bg-white/80 hover:bg-rose-500 hover:text-white text-[#5e587a] shadow-sm transition"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="pastel-mint rounded-2xl p-4"><p class="text-[10px] uppercase font-semibold text-[#3f5e4d]">Check-in</p><p class="text-sm font-semibold text-[#272242] mt-1">${escapeHtml(acc.checkIn)}</p></div>
            <div class="pastel-peach rounded-2xl p-4"><p class="text-[10px] uppercase font-semibold text-[#6e4b34]">Check-out</p><p class="text-sm font-semibold text-[#272242] mt-1">${escapeHtml(acc.checkOut)}</p></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div><p class="text-[11px] font-semibold uppercase text-[#6e688a]">Room Type</p><p class="text-[#272242] mt-0.5">${escapeHtml(acc.roomType || '—')}</p></div>
            <div><p class="text-[11px] font-semibold uppercase text-[#6e688a]">Breakfast</p><p class="text-emerald-700 font-semibold mt-0.5">${escapeHtml(acc.breakfast || '—')}</p></div>
            <div><p class="text-[11px] font-semibold uppercase text-[#6e688a]">Phone</p><p class="text-[#272242] font-mono text-xs mt-0.5">${escapeHtml(acc.phone || '—')}</p></div>
            <div><p class="text-[11px] font-semibold uppercase text-[#6e688a]">Cancellation</p><p class="text-rose-600 font-semibold text-xs mt-0.5">${escapeHtml(acc.cancellation || '—')}</p></div>
            <div class="md:col-span-2 p-4 rounded-2xl bg-white/65 border border-white"><p class="text-[11px] font-semibold uppercase text-[#6e688a]">Cost Breakdown</p><p class="text-[#272242] font-medium mt-1">${escapeHtml(acc.priceBreakdown || '—')}</p></div>
          </div>
        </div>
      `).join('')}
      <div class="frosted-panel rounded-[28px] p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-2xl font-bold text-[#272242]">Stay Notes</h3>
          <button onclick="addAccNote()" class="text-xs font-semibold text-[#272242] hover:opacity-70 flex items-center gap-1"><i data-lucide="plus" class="w-3.5 h-3.5"></i> ${t('addNote')}</button>
        </div>
        ${state.accommodationNotes.length === 0 ? `<p class="text-xs text-[#6e688a] italic py-4 text-center">—</p>` : `
          <div class="space-y-2.5">${state.accommodationNotes.map(n => `
            <div class="flex items-start justify-between gap-3 p-4 rounded-2xl bg-white/75 border border-white">
              <div class="min-w-0 flex-1"><p dir="auto" class="text-sm font-semibold text-[#272242] text-start">${escapeHtml(n.title)}</p><p dir="auto" class="text-xs text-[#5e587a] mt-0.5 text-start whitespace-pre-wrap">${escapeHtml(n.body)}</p></div>
              <div class="flex gap-1 shrink-0">
                <button onclick="editAccNote('${n.id}')" class="p-1.5 rounded-lg hover:bg-white text-[#5e587a]"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                <button onclick="deleteAccNote('${n.id}')" class="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
              </div>
            </div>`).join('')}</div>`}
      </div>
    </div>
  `;
}

window.addAccommodation = () => openModal(t('addStay'), [
  { name: 'name', label: 'Property Name', required: true },
  { name: 'location', label: 'Address', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'checkIn', label: 'Check-in' },
  { name: 'checkOut', label: 'Check-out' },
  { name: 'stay', label: 'Summary' },
  { name: 'roomType', label: 'Room Type' },
  { name: 'breakfast', label: 'Breakfast' },
  { name: 'cancellation', label: 'Cancellation' },
  { name: 'priceBreakdown', label: 'Cost Breakdown', type: 'textarea' }
], (data) => { state.accommodation.push({ id: generateId('acc'), ...data }); saveState('Saved'); renderAll(); });
window.editAccommodation = (id) => {
  const acc = state.accommodation.find(x => x.id === id);
  if (!acc) return;
  openModal(t('edit'), [
    { name: 'name', label: 'Property Name', value: acc.name, required: true },
    { name: 'location', label: 'Address', value: acc.location, required: true },
    { name: 'phone', label: 'Phone', value: acc.phone },
    { name: 'checkIn', label: 'Check-in', value: acc.checkIn },
    { name: 'checkOut', label: 'Check-out', value: acc.checkOut },
    { name: 'stay', label: 'Summary', value: acc.stay },
    { name: 'roomType', label: 'Room Type', value: acc.roomType },
    { name: 'breakfast', label: 'Breakfast', value: acc.breakfast },
    { name: 'cancellation', label: 'Cancellation', value: acc.cancellation },
    { name: 'priceBreakdown', label: 'Cost Breakdown', type: 'textarea', value: acc.priceBreakdown }
  ], (data) => { Object.assign(acc, data); saveState('Updated'); renderAll(); });
};
window.deleteAccommodation = (id) => confirmAction(t('deleteMsg'), () => { state.accommodation = state.accommodation.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });
window.addAccNote = () => openModal(t('addNote'), [
  { name: 'title', label: 'Title', required: true },
  { name: 'body', label: 'Note', type: 'textarea', required: true }
], (data) => { state.accommodationNotes.push({ id: generateId('an'), ...data }); saveState('Saved'); renderAll(); });
window.editAccNote = (id) => {
  const n = state.accommodationNotes.find(x => x.id === id);
  if (!n) return;
  openModal(t('edit'), [
    { name: 'title', label: 'Title', value: n.title, required: true },
    { name: 'body', label: 'Note', type: 'textarea', value: n.body, required: true }
  ], (data) => { Object.assign(n, data); saveState('Updated'); renderAll(); });
};
window.deleteAccNote = (id) => confirmAction(t('deleteMsg'), () => { state.accommodationNotes = state.accommodationNotes.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// PAGE 5: THINGS TO DO
// =========================================================================
function renderThingsPage() {
  const container = document.getElementById('page-things');
  const totalCount = state.placesToSee.length + state.activities.length + state.foodToTry.length;
  const visibleCats = thingsFilter === 'All' ? THINGS_CATEGORIES : THINGS_CATEGORIES.filter(c => c.key === thingsFilter);

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('things')}</h2>
        <button onclick="addThingItem('${thingsFilter === 'All' ? 'placesToSee' : thingsFilter}')" class="px-5 py-2.5 rounded-full bg-[#272242] hover:bg-[#3a335f] text-white text-xs font-semibold shadow-sm transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addItem')}
        </button>
      </div>
      <div class="flex flex-wrap gap-2">
        <button onclick="setThingsFilter('All')" class="px-4 py-2 rounded-full text-xs font-semibold transition ${thingsFilter === 'All' ? 'bg-[#272242] text-white shadow-sm' : 'frosted-pill text-[#5e587a] hover:bg-white'}">${t('all')} (${totalCount})</button>
        ${THINGS_CATEGORIES.map(c => `<button onclick="setThingsFilter('${c.key}')" class="px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition ${thingsFilter === c.key ? 'bg-[#272242] text-white shadow-sm' : 'frosted-pill text-[#5e587a] hover:bg-white'}"><i data-lucide="${c.icon}" class="w-3.5 h-3.5"></i><span>${c.label}</span><span>(${state[c.key].length})</span></button>`).join('')}
      </div>
      <div class="space-y-5">
        ${visibleCats.map(cat => {
          const list = state[cat.key] || [];
          return `
            <div class="frosted-panel rounded-[28px] p-6 space-y-5">
              <div class="flex items-center justify-between gap-3">
                <h3 class="text-2xl font-bold text-[#272242]">${cat.label}</h3>
                <button onclick="addThingItem('${cat.key}')" class="frosted-pill px-3.5 py-2 rounded-full text-xs font-semibold text-[#272242] hover:bg-white transition">+ ${t('add')}</button>
              </div>
              ${list.length === 0 ? `<p class="text-xs text-[#6e688a] italic py-6 text-center">—</p>` : `
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  ${list.map((item, idx) => `
                    <div class="${PASTEL_CLASSES[idx % PASTEL_CLASSES.length]} rounded-3xl p-4 flex flex-col justify-between min-h-[124px] shadow-sm">
                      <div class="flex items-start justify-between gap-2">
                        <span class="px-2.5 py-1 rounded-full bg-white/75 text-[10px] font-semibold uppercase text-[#272242]">${item.done ? 'Done' : 'Planned'}</span>
                        <button onclick="toggleThingItem('${cat.key}', '${item.id}')" class="w-8 h-8 rounded-full border-2 flex items-center justify-center transition ${item.done ? 'bg-white border-white text-emerald-600 shadow-sm' : 'bg-white/40 border-white/90 text-transparent'}"><i data-lucide="check" class="w-4 h-4"></i></button>
                      </div>
                      <div class="my-2.5">
                        <p dir="auto" class="text-base font-bold text-[#272242] text-start ${item.done ? 'line-through opacity-55' : ''}">${escapeHtml(item.name)}</p>
                        ${item.location ? `<p class="text-xs text-[#4d4766] mt-0.5">${escapeHtml(item.location)}</p>` : ''}
                        ${item.note ? `<p dir="auto" class="text-xs text-[#5e587a] mt-1 text-start">${escapeHtml(item.note)}</p>` : ''}
                      </div>
                      <div class="flex items-center justify-end gap-1">
                        <button onclick="editThingItem('${cat.key}', '${item.id}')" class="p-1.5 rounded-lg bg-white/50 hover:bg-white text-[#4c4666]"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                        <button onclick="deleteThingItem('${cat.key}', '${item.id}')" class="p-1.5 rounded-lg bg-white/50 hover:bg-rose-500 hover:text-white text-[#4c4666]"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                      </div>
                    </div>`).join('')}
                </div>`}
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

window.setThingsFilter = (key) => { thingsFilter = key; renderAll(); };
window.addThingItem = (defaultKey) => {
  const catLabels = THINGS_CATEGORIES.map(c => c.label);
  const currentCat = THINGS_CATEGORIES.find(c => c.key === defaultKey) || THINGS_CATEGORIES[0];
  openModal(t('addItem'), [
    { name: 'categoryLabel', label: 'Category', type: 'select', options: catLabels, value: currentCat.label },
    { name: 'name', label: 'Name', required: true },
    { name: 'location', label: 'Location' },
    { name: 'note', label: 'Notes', type: 'textarea' }
  ], (data) => {
    const chosen = THINGS_CATEGORIES.find(c => c.label === data.categoryLabel) || THINGS_CATEGORIES[0];
    state[chosen.key].unshift({ id: generateId('th'), name: data.name, location: data.location, note: data.note, done: false });
    saveState('Saved');
    renderAll();
  });
};
window.toggleThingItem = (key, id) => {
  const item = state[key].find(x => x.id === id);
  if (item) { item.done = !item.done; saveState(); renderAll(); }
};
window.editThingItem = (key, id) => {
  const item = state[key].find(x => x.id === id);
  if (!item) return;
  openModal(t('edit'), [
    { name: 'name', label: 'Name', value: item.name, required: true },
    { name: 'location', label: 'Location', value: item.location },
    { name: 'note', label: 'Notes', type: 'textarea', value: item.note }
  ], (data) => { Object.assign(item, data); saveState('Updated'); renderAll(); });
};
window.deleteThingItem = (key, id) => confirmAction(t('deleteMsg'), () => { state[key] = state[key].filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// PAGE 6: EXPENSES
// =========================================================================
function renderExpensesPage() {
  const container = document.getElementById('page-expenses');
  const total = getTotalExpenses();
  const catTotals = {};
  state.expenses.forEach(e => {
    const cat = e.category || 'Other';
    catTotals[cat] = (catTotals[cat] || 0) + (parseFloat(e.amount) || 0);
  });
  const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const topCat = sortedCats.length ? sortedCats[0][0] : '—';
  const topCatAmt = sortedCats.length ? sortedCats[0][1] : 0;
  const filtered = expenseFilter === 'All' ? state.expenses : state.expenses.filter(e => e.category === expenseFilter);

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('expenses')}</h2>
        <button onclick="addExpense()" class="px-5 py-2.5 rounded-full bg-[#272242] hover:bg-[#3a335f] text-white text-xs font-semibold shadow-sm transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addExpense')}
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div class="pastel-lavender rounded-2xl p-4 shadow-sm"><p class="text-[10px] uppercase font-semibold text-[#5a4e7c]">${t('totalSpent')}</p><p class="text-3xl font-bold text-[#272242] mt-1 ltr-keep">€${total.toFixed(2)}</p></div>
        <div class="pastel-sky rounded-2xl p-4 shadow-sm"><p class="text-[10px] uppercase font-semibold text-[#3f5978]">${t('expensesLogged')}</p><p class="text-3xl font-bold text-[#272242] mt-1">${state.expenses.length}</p></div>
        <div class="pastel-mint rounded-2xl p-4 shadow-sm"><p class="text-[10px] uppercase font-semibold text-[#3b634e]">${t('topCategory')}</p><p class="text-2xl font-bold text-[#272242] mt-1 truncate">${escapeHtml(topCat)}</p><p class="text-[11px] text-[#3b634e] mt-0.5 ltr-keep">€${topCatAmt.toFixed(2)}</p></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 frosted-panel rounded-[28px] p-6 flex flex-col items-center justify-center">
          <h3 class="text-xl font-bold text-[#272242] self-start mb-4">${t('spendingBreakdown')}</h3>
          <div class="relative w-full max-w-[230px] h-[230px] flex items-center justify-center">
            <canvas id="expense-chart"></canvas>
            <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p class="text-[10px] uppercase font-semibold text-[#6e688a]">Total</p>
              <p class="text-2xl font-bold text-[#272242] ltr-keep">€${total.toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div class="lg:col-span-7 frosted-panel rounded-[28px] p-6">
          <h3 class="text-xl font-bold text-[#272242] mb-4">${t('byCategory')}</h3>
          ${sortedCats.length === 0 ? `<p class="text-sm text-[#6e688a] py-8 text-center">${t('noExpenses')}</p>` : `
            <div class="space-y-3">
              ${sortedCats.map(([cat, amt]) => {
                const pct = total > 0 ? Math.min(100, (amt / total) * 100) : 0;
                const color = CATEGORY_COLORS[cat] || '#94a3b8';
                return `<div class="p-3.5 rounded-2xl bg-white/75 border border-white"><div class="flex items-center justify-between gap-2 mb-1.5"><div class="flex items-center gap-2.5"><span class="w-3 h-3 rounded-full" style="background:${color}"></span><span class="text-xs font-semibold text-[#272242]">${escapeHtml(cat)}</span></div><span class="text-sm font-bold text-[#272242] ltr-keep">€${amt.toFixed(2)} (${pct.toFixed(1)}%)</span></div><div class="w-full h-1.5 rounded-full bg-slate-200/70 overflow-hidden"><div class="h-full rounded-full" style="width:${pct.toFixed(1)}%; background:${color}"></div></div></div>`;
              }).join('')}
            </div>`}
        </div>
      </div>

      <div class="frosted-panel rounded-[28px] p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 class="text-2xl font-bold text-[#272242]">${t('allExpenses')}</h3>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${['All', ...EXPENSE_CATEGORIES].map(cat => `<button onclick="setExpenseFilter('${cat}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${expenseFilter === cat ? 'bg-[#272242] text-white shadow-sm' : 'bg-white/70 text-[#5e587a] hover:bg-white'}">${cat === 'All' ? t('all') : escapeHtml(cat)}</button>`).join('')}
        </div>
        <div class="space-y-2.5 pt-1">
          ${filtered.length === 0 ? `<p class="text-center text-sm text-[#6e688a] py-8">${t('noExpenses')}</p>` : filtered.map(exp => `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white/75 border border-white">
              <div class="min-w-0">
                <p dir="auto" class="text-sm font-semibold text-[#272242] text-start">${escapeHtml(exp.title)}</p>
                <p class="text-[11px] text-[#6e688a] mt-0.5">${escapeHtml(exp.category)} ${exp.date ? `• ${escapeHtml(exp.date)}` : ''}</p>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <span class="text-xl font-bold text-[#272242] ltr-keep">€${(parseFloat(exp.amount) || 0).toFixed(2)}</span>
                <button onclick="editExpense('${exp.id}')" class="p-2 rounded-xl hover:bg-slate-100 text-[#5e587a]"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                <button onclick="deleteExpense('${exp.id}')" class="p-2 rounded-xl hover:bg-rose-50 text-rose-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `;

  renderExpenseChart(catTotals);
}

function renderExpenseChart(catTotals) {
  const canvas = document.getElementById('expense-chart');
  if (!canvas || typeof Chart === 'undefined') return;
  if (expenseChart) { try { expenseChart.destroy(); } catch (e) {} expenseChart = null; }
  const labels = Object.keys(catTotals);
  const data = Object.values(catTotals);
  expenseChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: labels.length ? labels : ['Empty'],
      datasets: [{ data: labels.length ? data : [1], backgroundColor: labels.length ? labels.map(l => CATEGORY_COLORS[l] || '#94a3b8') : ['#e2e8f0'], borderWidth: 3, borderColor: 'rgba(255,255,255,0.9)' }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '72%', plugins: { legend: { display: false } } }
  });
}

window.setExpenseFilter = (cat) => { expenseFilter = cat; renderAll(); };
window.addExpense = () => openModal(t('addExpense'), [
  { name: 'title', label: 'Title', required: true },
  { name: 'category', label: 'Category', type: 'select', options: EXPENSE_CATEGORIES, value: 'Food' },
  { name: 'amount', label: 'Amount (€)', type: 'number', step: '0.01', required: true },
  { name: 'date', label: 'Date', type: 'date', value: new Date().toISOString().split('T')[0] },
  { name: 'notes', label: 'Notes', type: 'textarea' }
], (data) => { state.expenses.unshift({ id: generateId('exp'), title: data.title, category: data.category, amount: parseFloat(data.amount) || 0, date: data.date, notes: data.notes }); saveState('Saved'); renderAll(); });
window.editExpense = (id) => {
  const exp = state.expenses.find(x => x.id === id);
  if (!exp) return;
  openModal(t('edit'), [
    { name: 'title', label: 'Title', value: exp.title, required: true },
    { name: 'category', label: 'Category', type: 'select', options: EXPENSE_CATEGORIES, value: exp.category },
    { name: 'amount', label: 'Amount (€)', type: 'number', step: '0.01', value: exp.amount, required: true },
    { name: 'date', label: 'Date', type: 'date', value: exp.date },
    { name: 'notes', label: 'Notes', type: 'textarea', value: exp.notes }
  ], (data) => { Object.assign(exp, { title: data.title, category: data.category, amount: parseFloat(data.amount) || 0, date: data.date, notes: data.notes }); saveState('Updated'); renderAll(); });
};
window.deleteExpense = (id) => confirmAction(t('deleteMsg'), () => { state.expenses = state.expenses.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// PAGE 7: PACKING
// =========================================================================
function renderPackingPage() {
  const container = document.getElementById('page-packing');
  if (!Array.isArray(state.packing)) state.packing = [];
  const totalItems = state.packing.length;
  const packedItems = state.packing.filter(i => i.packed).length;
  const visibleSections = packingFilter === 'All' ? PACKING_SECTIONS : PACKING_SECTIONS.filter(s => s.key === packingFilter);

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('packing')}</h2>
        <div class="frosted-pill px-4 py-2 rounded-full text-xs font-semibold text-[#272242]">${packedItems} / ${totalItems} ${t('packed')}</div>
      </div>

      <div class="frosted-panel rounded-[28px] p-5 sm:p-6">
        <form id="add-packing-form" class="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div class="md:col-span-3">
            <select id="packing-section-input" class="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white text-xs sm:text-sm font-medium text-[#272242]">
              ${PACKING_SECTIONS.map(sec => `<option value="${sec.key}" ${packingFilter === sec.key ? 'selected' : ''}>${escapeHtml(sec.label)}</option>`).join('')}
            </select>
          </div>
          <div class="md:col-span-4"><input id="packing-name-input" dir="auto" type="text" required placeholder="Item..." class="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white text-sm text-[#272242]" /></div>
          <div class="md:col-span-3"><input id="packing-note-input" dir="auto" type="text" placeholder="Note..." class="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white text-sm text-[#272242]" /></div>
          <div class="md:col-span-2"><button type="submit" class="w-full px-4 py-3 rounded-2xl bg-[#272242] hover:bg-[#3a335f] text-white text-sm font-medium">+ ${t('add')}</button></div>
        </form>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        ${visibleSections.map(sec => {
          const items = state.packing.filter(i => i.section === sec.key);
          return `
            <div class="frosted-panel rounded-[28px] p-5 sm:p-6 space-y-4">
              <h3 class="text-xl font-bold text-[#272242]">${escapeHtml(sec.label)}</h3>
              ${items.length === 0 ? `<p class="text-xs text-[#6e688a] italic py-4 text-center">—</p>` : `
                <div class="space-y-2.5">${items.map(item => `
                  <div class="${sec.pastel} rounded-2xl p-3.5 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <button onclick="togglePackingItem('${item.id}')" class="w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${item.packed ? 'bg-white border-white text-emerald-600' : 'bg-white/40 border-white/90 text-transparent'}"><i data-lucide="check" class="w-3.5 h-3.5"></i></button>
                      <div class="min-w-0 flex-1"><p dir="auto" class="text-sm font-semibold text-[#272242] text-start ${item.packed ? 'line-through opacity-55' : ''}">${escapeHtml(item.name)}</p>${item.note ? `<p dir="auto" class="text-[11px] text-[#4d4766] text-start">${escapeHtml(item.note)}</p>` : ''}</div>
                    </div>
                    <button onclick="deletePackingItem('${item.id}')" class="p-1.5 rounded-lg bg-white/50 hover:bg-rose-500 hover:text-white text-[#4c4666]"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </div>`).join('')}</div>`}
            </div>`;
        }).join('')}
      </div>
    </div>
  `;

  document.getElementById('add-packing-form').onsubmit = (e) => {
    e.preventDefault();
    const section = document.getElementById('packing-section-input').value;
    const name = document.getElementById('packing-name-input').value.trim();
    const note = document.getElementById('packing-note-input').value.trim();
    if (!name) return;
    state.packing.unshift({ id: generateId('pkitem'), section, name, note, packed: false });
    saveState('Saved');
    renderAll();
  };
}

window.togglePackingItem = (id) => {
  const item = state.packing.find(x => x.id === id);
  if (item) { item.packed = !item.packed; saveState(); renderAll(); }
};
window.deletePackingItem = (id) => confirmAction(t('deleteMsg'), () => { state.packing = state.packing.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// PAGE 8: BOOKINGS & QR CODES
// =========================================================================
function renderBookingsPage() {
  const container = document.getElementById('page-bookings');
  if (!container) return;
  if (!Array.isArray(state.bookings)) state.bookings = [];

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('bookings')}</h2>
        <button onclick="addBooking()" class="px-5 py-2.5 rounded-full bg-[#272242] hover:bg-[#3a335f] text-white text-xs font-semibold shadow-sm transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addBooking')}
        </button>
      </div>
      ${state.bookings.length === 0 ? `<div class="frosted-panel rounded-[28px] p-10 text-center text-xs text-[#6e688a]">—</div>` : `
        <div class="grid grid-cols-1 gap-5">
          ${state.bookings.map((b, idx) => {
            const codes = (b.qrCodes || '').split(',').map(s => s.trim()).filter(Boolean);
            return `
              <div class="${PASTEL_CLASSES[idx % PASTEL_CLASSES.length]} rounded-[28px] p-6 space-y-5 shadow-sm">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    ${b.bookingId ? `<p class="text-[11px] font-bold uppercase text-[#5e587a] ltr-keep">ID: <span class="font-mono text-[#272242]">${escapeHtml(b.bookingId)}</span></p>` : ''}
                    <h3 dir="auto" class="text-2xl font-bold text-[#272242] text-start">${escapeHtml(b.title)}</h3>
                    ${b.ticketType ? `<p dir="auto" class="text-xs font-semibold text-[#4d4766] mt-1 text-start">${escapeHtml(b.ticketType)}</p>` : ''}
                  </div>
                  <div class="flex gap-1.5 shrink-0">
                    <button onclick="editBooking('${b.id}')" class="p-2 rounded-full bg-white/80 hover:bg-white text-[#272242]"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                    <button onclick="deleteBooking('${b.id}')" class="p-2 rounded-full bg-white/80 hover:bg-rose-500 hover:text-white text-[#5e587a]"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#272242]">
                  ${b.date ? `<div class="p-3.5 rounded-2xl bg-white/75 border border-white"><p class="font-semibold">${escapeHtml(b.date)} ${b.time ? `• ${escapeHtml(b.time)}` : ''}</p></div>` : ''}
                  ${b.address ? `<div class="p-3.5 rounded-2xl bg-white/75 border border-white"><p dir="auto" class="font-semibold text-start">${escapeHtml(b.address)}</p></div>` : ''}
                </div>
                ${b.notes ? `<div dir="auto" class="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200/80 text-xs text-amber-900 text-start">${escapeHtml(b.notes)}</div>` : ''}
                ${codes.length > 0 ? `
                  <div class="bg-white rounded-3xl p-5 border border-white/90 shadow-inner">
                    <p class="text-[10px] font-bold uppercase tracking-widest text-[#6e688a] text-center mb-4">${t('scanEntrance')}</p>
                    <div class="flex flex-wrap items-center justify-center gap-6">
                      ${codes.map((code, cIdx) => `<div class="flex flex-col items-center gap-2"><div id="qr-${b.id}-${cIdx}" class="p-2.5 bg-white rounded-2xl border border-slate-100 shadow-sm"></div><span class="font-mono text-xs font-bold text-[#272242]">${escapeHtml(code)}</span></div>`).join('')}
                    </div>
                  </div>` : ''}
              </div>`;
          }).join('')}
        </div>`}
    </div>
  `;

  if (typeof QRCode !== 'undefined') {
    state.bookings.forEach(b => {
      (b.qrCodes || '').split(',').map(s => s.trim()).filter(Boolean).forEach((code, cIdx) => {
        const el = document.getElementById(`qr-${b.id}-${cIdx}`);
        if (el) {
          el.innerHTML = '';
          new QRCode(el, { text: code, width: 132, height: 132, colorDark: '#1e1b38', colorLight: '#ffffff' });
        }
      });
    });
  }
}

window.addBooking = () => openModal(t('addBooking'), [
  { name: 'title', label: 'Venue / Event Name', required: true },
  { name: 'bookingId', label: 'Booking ID' },
  { name: 'ticketType', label: 'Ticket Type' },
  { name: 'date', label: 'Date' },
  { name: 'time', label: 'Time' },
  { name: 'address', label: 'Address' },
  { name: 'qrCodes', label: 'QR Codes (comma separated)' },
  { name: 'notes', label: 'Notes', type: 'textarea' }
], (data) => { state.bookings.unshift({ id: generateId('bk'), ...data }); saveState('Saved'); renderAll(); });
window.editBooking = (id) => {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  openModal(t('edit'), [
    { name: 'title', label: 'Venue / Event Name', value: b.title, required: true },
    { name: 'bookingId', label: 'Booking ID', value: b.bookingId },
    { name: 'ticketType', label: 'Ticket Type', value: b.ticketType },
    { name: 'date', label: 'Date', value: b.date },
    { name: 'time', label: 'Time', value: b.time },
    { name: 'address', label: 'Address', value: b.address },
    { name: 'qrCodes', label: 'QR Codes (comma separated)', value: b.qrCodes },
    { name: 'notes', label: 'Notes', type: 'textarea', value: b.notes }
  ], (data) => { Object.assign(b, data); saveState('Updated'); renderAll(); });
};
window.deleteBooking = (id) => confirmAction(t('deleteMsg'), () => { state.bookings = state.bookings.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// PAGE 9: NOTES
// =========================================================================
function renderNotesPage() {
  const container = document.getElementById('page-notes');
  if (!container) return;
  if (!Array.isArray(state.notes)) state.notes = [];

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
        <h2 class="text-4xl font-bold text-[#272242]">${t('notes')}</h2>
        <button onclick="addGeneralNote()" class="px-5 py-2.5 rounded-full bg-[#272242] hover:bg-[#3a335f] text-white text-xs font-semibold shadow-sm transition flex items-center gap-2 self-start sm:self-center">
          <i data-lucide="plus" class="w-4 h-4"></i> ${t('addNote')}
        </button>
      </div>
      ${state.notes.length === 0 ? `<div class="frosted-panel rounded-[28px] p-10 text-center text-xs text-[#6e688a]">—</div>` : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${state.notes.map((n, idx) => `
            <div class="${PASTEL_CLASSES[idx % PASTEL_CLASSES.length]} rounded-3xl p-5 flex flex-col justify-between gap-3 shadow-sm">
              <div>
                <h3 dir="auto" class="text-lg font-bold text-[#272242] text-start">${escapeHtml(n.title)}</h3>
                <p dir="auto" class="text-xs text-[#4d4766] mt-2 whitespace-pre-wrap leading-relaxed text-start">${escapeHtml(n.body)}</p>
              </div>
              <div class="flex items-center justify-between pt-2 border-t border-white/50">
                <span class="text-[10px] font-medium text-[#6e688a] ltr-keep">${escapeHtml(n.date || '')}</span>
                <div class="flex items-center gap-1">
                  <button onclick="editGeneralNote('${n.id}')" class="p-1.5 rounded-lg bg-white/60 hover:bg-white text-[#4c4666]"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                  <button onclick="deleteGeneralNote('${n.id}')" class="p-1.5 rounded-lg bg-white/60 hover:bg-rose-500 hover:text-white text-[#4c4666]"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>
            </div>`).join('')}
        </div>`}
    </div>
  `;
}

window.addGeneralNote = () => openModal(t('addNote'), [
  { name: 'title', label: 'Title', required: true },
  { name: 'body', label: 'Note', type: 'textarea', rows: 5, required: true }
], (data) => { state.notes.unshift({ id: generateId('note'), title: data.title, body: data.body, date: new Date().toISOString().split('T')[0] }); saveState('Saved'); renderAll(); });
window.editGeneralNote = (id) => {
  const n = state.notes.find(x => x.id === id);
  if (!n) return;
  openModal(t('edit'), [
    { name: 'title', label: 'Title', value: n.title, required: true },
    { name: 'body', label: 'Note', type: 'textarea', rows: 5, value: n.body, required: true }
  ], (data) => { Object.assign(n, data); saveState('Updated'); renderAll(); });
};
window.deleteGeneralNote = (id) => confirmAction(t('deleteMsg'), () => { state.notes = state.notes.filter(x => x.id !== id); saveState('Deleted'); renderAll(); });

// =========================================================================
// MULTI-TRIP SWITCHER & NEW TRAVEL FUNCTIONS
// =========================================================================
function renderTripSwitcher() {
  const select = document.getElementById('trip-switcher');
  if (select) {
    select.innerHTML = tripsList.map(tr =>
      `<option value="${escapeHtml(tr.id)}" ${tr.id === currentTripId ? 'selected' : ''}>${escapeHtml(tr.name)}</option>`
    ).join('');
  }
  const active = tripsList.find(tr => tr.id === currentTripId);
  if (active) {
    const yearEl = document.querySelector('#sidebar h1');
    const cityEl = document.querySelector('#sidebar h1 + p');
    const mobYearEl = document.getElementById('mobile-header-year');
    const mobCityEl = document.getElementById('mobile-header-city');
    if (yearEl && active.year) yearEl.textContent = active.year;
    if (cityEl && active.city) cityEl.textContent = active.city;
    if (mobYearEl && active.year) mobYearEl.textContent = active.year;
    if (mobCityEl && active.city) mobCityEl.textContent = active.city;
    document.title = `${active.name} • Sina & Mercedes`;
  }
}

window.handleTripSwitch = (tripId) => {
  if (!tripId || tripId === currentTripId) return;
  currentTripId = tripId;
  dailyFilter = 'All';
  lastWeatherCity = '';
  weatherState = JSON.parse(JSON.stringify(DEFAULT_WEATHER));
  localStorage.setItem(ACTIVE_TRIP_KEY, currentTripId);
  if (!IS_DEMO_MODE && db && auth && auth.currentUser) {
    attachTripListener(currentTripId);
  } else {
    const saved = localStorage.getItem(`${STORAGE_KEY}_${currentTripId}`);
    state = saved ? normalizeState(JSON.parse(saved)) : createEmptyTripData(tripId, tripId, '', '');
    renderTripSwitcher();
    renderAll();
    maybeAutoFetchWeather();
  }
};

window.openNewTripModal = () => {
  openModal(t('newTravel'), [
    { name: 'name', label: 'Trip Name', placeholder: 'e.g. Tokyo 2027', required: true },
    { name: 'city', label: 'Destination City', placeholder: 'e.g. Tokyo', required: true },
    { name: 'year', label: 'Year', placeholder: '2027', value: '2027', required: true },
    { name: 'dateRange', label: 'Dates', placeholder: 'e.g. May 10–18, 2027' }
  ], async (data) => {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'trip';
    const newId = `${slug}-${Date.now().toString(36).slice(-4)}`;
    const newEntry = { id: newId, name: data.name, city: data.city, year: data.year, dateRange: data.dateRange };
    const emptyData = createEmptyTripData(data.name, data.city, data.year, data.dateRange);
    tripsList.push(newEntry);
    currentTripId = newId;
    dailyFilter = 'All';
    lastWeatherCity = '';
    weatherState = JSON.parse(JSON.stringify(DEFAULT_WEATHER));
    localStorage.setItem(ACTIVE_TRIP_KEY, currentTripId);
    state = emptyData;
    if (!IS_DEMO_MODE && db && auth && auth.currentUser) {
      await tripsIndexRef.set({ list: tripsList });
      await db.collection('trips').doc(newId).set(emptyData);
      attachTripListener(newId);
    } else {
      localStorage.setItem(`${STORAGE_KEY}_${newId}`, JSON.stringify(emptyData));
      renderTripSwitcher();
      renderAll();
      maybeAutoFetchWeather();
    }
    showToast(`Created: ${data.name}`);
  });
};

function attachTripListener(tripId) {
  if (!db) return;
  tripDocRef = db.collection('trips').doc(tripId);
  if (firestoreUnsubscribe) firestoreUnsubscribe();
  updateSyncIndicator(t('loading'), 'amber');

  firestoreUnsubscribe = tripDocRef.onSnapshot((doc) => {
    if (doc.exists) {
      isRemoteUpdate = true;
      state = normalizeState(doc.data());
      localStorage.setItem(`${STORAGE_KEY}_${currentTripId}`, JSON.stringify(state));
      updateSyncIndicator(t('synced'), 'emerald');
      renderTripSwitcher();
      renderAll();
      maybeAutoFetchWeather();
      isRemoteUpdate = false;
    } else {
      tripDocRef.set(state)
        .then(() => {
          updateSyncIndicator(t('synced'), 'emerald');
          renderTripSwitcher();
          renderAll();
          maybeAutoFetchWeather();
        })
        .catch(err => console.error('Initial trip seed failed:', err));
    }
  }, (err) => {
    console.error('Firestore listener error:', err);
    updateSyncIndicator('Cloud read error', 'rose');
  });
}

// =========================================================================
// FIREBASE AUTH & INITIALIZATION
// =========================================================================
function initFirebaseOrDemo() {
  const authOverlay = document.getElementById('auth-overlay');
  const signOutBtn = document.getElementById('sign-out-btn');

  if (IS_DEMO_MODE) {
    if (authOverlay) authOverlay.classList.add('hidden');
    if (signOutBtn) signOutBtn.classList.add('hidden');
    updateSyncIndicator(t('preview'), 'emerald');
    renderTripSwitcher();
    switchTab('trip');
    maybeAutoFetchWeather();
    return;
  }

  try {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    if (signOutBtn) signOutBtn.classList.remove('hidden');

    auth.onAuthStateChanged((user) => {
      if (user) {
        if (authOverlay) authOverlay.classList.add('hidden');
        updateSyncIndicator(t('loading'), 'amber');

        tripsIndexRef = db.collection('trips').doc('_index');
        tripsIndexRef.get().then((idxDoc) => {
          if (idxDoc.exists && Array.isArray(idxDoc.data().list) && idxDoc.data().list.length > 0) {
            tripsList = idxDoc.data().list;
          } else {
            tripsIndexRef.set({ list: tripsList });
          }
          if (!tripsList.some(tr => tr.id === currentTripId)) {
            currentTripId = tripsList[0].id;
          }
          renderTripSwitcher();
          attachTripListener(currentTripId);
        }).catch(() => {
          renderTripSwitcher();
          attachTripListener(currentTripId);
        });

        switchTab(currentTab || 'trip');
      } else {
        if (firestoreUnsubscribe) { firestoreUnsubscribe(); firestoreUnsubscribe = null; }
        if (authOverlay) authOverlay.classList.remove('hidden');
        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
      }
    });

    const authForm = document.getElementById('auth-form');
    const authErr = document.getElementById('auth-error');
    const authBtn = document.getElementById('auth-submit-btn');

    authForm.onsubmit = async (e) => {
      e.preventDefault();
      authErr.classList.add('hidden');
      const email = document.getElementById('auth-email').value.trim();
      const pass = document.getElementById('auth-password').value;
      authBtn.disabled = true;
      authBtn.textContent = 'Signing in...';
      try {
        await auth.signInWithEmailAndPassword(email, pass);
      } catch (err) {
        authErr.textContent = err.message || 'Invalid email or password.';
        authErr.classList.remove('hidden');
      } finally {
        authBtn.disabled = false;
        authBtn.textContent = 'Sign In';
      }
    };
  } catch (err) {
    console.error('Firebase init failed:', err);
    if (authOverlay) authOverlay.classList.add('hidden');
    updateSyncIndicator('Local Save', 'amber');
    renderTripSwitcher();
    switchTab('trip');
  }
}

window.handleSignOut = async () => {
  if (auth) {
    try { await auth.signOut(); showToast('Signed out'); } catch (err) { showToast('Sign out failed', 'error'); }
  }
};

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#nav-links .nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const openBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('close-sidebar-btn');

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      sidebar.classList.remove('-translate-x-full');
      overlay.classList.remove('hidden');
    });
  }
  const closeDrawer = () => {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
  };
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  setAppLang(currentLang);
  initFirebaseOrDemo();
});
