const STORAGE_KEY = "studentRoute.v1";

const ICONS = {
  home: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></svg>',
  classes: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5c-1.6-1.2-4-1.8-6.5-1.5-.6.07-1 .6-1 1.2v11.6c0 .7.6 1.2 1.3 1.1 2.2-.3 4.4.2 6.2 1.6 1.8-1.4 4-1.9 6.2-1.6.7.1 1.3-.4 1.3-1.1V6.2c0-.6-.4-1.13-1-1.2-2.5-.3-4.9.3-6.5 1.5Z"/><path d="M12 6.5V19"/></svg>',
  profile: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c1.4-3.4 4.4-5 7.5-5s6.1 1.6 7.5 5"/></svg>',
  chevronRight: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  chat: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="3"/><path d="M8 17v3l4-3"/></svg>',
  back: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
  plus: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>',
  camera: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a2 2 0 0 1 2-2h1.5l1-1.5h7l1 1.5H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><circle cx="12" cy="12.5" r="3.2"/></svg>',
  check: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.3 2.3L15.5 10"/></svg>',
  clock: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  signout: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
  doc: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v4h4"/></svg>',
  clipboard: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 11h6M9 15h6"/></svg>',
  briefcase: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
};
const icon = (name, size = "size-5") => `<span class="inline-flex shrink-0 ${size}">${ICONS[name]}</span>`;

/* ---------------- Reusable Tailwind class recipes (this is the "component layer") ---------------- */
const cx = (...parts) => parts.filter(Boolean).join(" ");
const BTN = "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none";
const BTN_SOLID = cx(BTN, "bg-emerald-600 text-white hover:bg-emerald-700");
const BTN_SOFT = cx(BTN, "bg-emerald-50 text-emerald-700 hover:bg-emerald-100");
const BTN_GHOST = cx(BTN, "bg-slate-100 text-slate-600 hover:bg-slate-200");
const BTN_DANGER = cx(BTN, "text-red-600 hover:bg-red-50");
const BTN_SM = "inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition active:scale-[0.98]";
const INPUT = "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const LIST = "mx-4 bg-white rounded-2xl divide-y divide-slate-100 shadow-sm shadow-slate-200/60 overflow-hidden";
const TONE = { success: "bg-emerald-50 text-emerald-700", warning: "bg-amber-50 text-amber-700", danger: "bg-red-50 text-red-600", info: "bg-sky-50 text-sky-700", neutral: "bg-slate-100 text-slate-500" };
const pill = (text, tone = "neutral", iconName) =>
  `<span class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${TONE[tone]}">${iconName ? icon(iconName, "size-3.5") : ""}${escapeHtml(text)}</span>`;

let STATE = loadState();
let ui = { showAddClassForm: false, showTicketForm: {}, ticketErrors: {}, portfolioSort: {}, modal: null, signedOut: false };
let pendingFileContext = null;
const sessionFiles = new Map();
let lastRouteKey = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return seedState();
}
const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const genId = (prefix) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const initials = (name) => name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
function guessKindFromFilename(name) {
  const ext = (name.split(".").pop() || "").toLowerCase();
  if (["ppt", "pptx", "key"].includes(ext)) return "presentation";
  if (["doc", "docx", "pdf", "txt"].includes(ext)) return "word";
  if (["xls", "xlsx", "csv"].includes(ext)) return "excel";
  if (["mp4", "mov", "avi", "prproj"].includes(ext)) return "premiere";
  if (["png", "jpg", "jpeg", "gif", "psd", "webp"].includes(ext)) return "photoshop";
  return "other";
}
function fmtDeadline(iso) {
  const d = new Date(iso);
  const now = new Date();
  const dayDiff = Math.round((new Date(d.toDateString()) - new Date(now.toDateString())) / 86400000);
  const dateStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  if (dayDiff === 0) return { text: `Due today, ${dateStr}`, overdue: false };
  if (dayDiff === 1) return { text: `Due tomorrow, ${dateStr}`, overdue: false };
  if (dayDiff > 1) return { text: `Due ${dateStr} (in ${dayDiff} days)`, overdue: false };
  const od = Math.abs(dayDiff);
  return { text: `Overdue since ${dateStr} (${od} day${od > 1 ? "s" : ""} ago)`, overdue: true };
}
const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function classStats(code) {
  const cls = findClass(code);
  if (!cls) return { total: 0, done: 0, remaining: 0 };
  const subs = STATE.submissions[code] || {};
  const done = cls.assignments.filter((a) => subs[a.id]).length;
  return { total: cls.assignments.length, done, remaining: cls.assignments.length - done };
}
function homeStats() {
  let open = 0, submitted = 0, portfolioCount = 0;
  STATE.joinedClasses.forEach((code) => {
    const cls = findClass(code);
    if (!cls) return;
    const subs = STATE.submissions[code] || {};
    cls.assignments.forEach((a) => (subs[a.id] ? submitted++ : open++));
  });
  Object.values(STATE.portfolio).forEach((arr) => (portfolioCount += arr.length));
  return { classes: STATE.joinedClasses.length, open, submitted, portfolioCount };
}

/* ---------------- Router ---------------- */
function parseHash() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  if (parts.length === 0) return { view: "home" };
  if (parts[0] === "classes") return parts.length === 1 ? { view: "classes" } : { view: "classDetail", code: parts[1], tab: parts[2] || "assignments" };
  if (parts[0] === "profile") return { view: "profile" };
  return { view: "home" };
}
function navigate(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

/* ---------------- Toasts ---------------- */
function showToast(message) {
  const slot = document.getElementById("toastSlot");
  const el = document.createElement("div");
  el.className = "animate-fadein bg-slate-800 text-white text-sm font-semibold rounded-xl px-4 py-3 shadow-lg";
  el.textContent = message;
  slot.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ---------------- Shell chrome ---------------- */
function renderTopbar(route) {
  if (route.view !== "classDetail") return "";
  const cls = findClass(route.code);
  const showChat = route.tab !== "tickets";
  const backHash = route.tab === "tickets" ? `#/classes/${route.code}/assignments` : "#/classes";
  return `
    <div class="flex items-center gap-2 px-3 py-3 bg-slate-50 sticky top-0 z-20">
      <button class="grid place-items-center size-10 rounded-full text-slate-500 hover:bg-slate-200/60" data-action="nav" data-hash="${backHash}" aria-label="Back">${icon("back")}</button>
      <div class="flex-1 min-w-0 truncate font-display font-semibold text-slate-800">${escapeHtml(route.tab === "tickets" ? "Tickets" : cls?.subject || "Class")}</div>
      ${showChat ? `<button class="grid place-items-center size-10 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100" data-action="nav" data-hash="#/classes/${route.code}/tickets" aria-label="Open tickets">${icon("chat")}</button>` : ""}
    </div>`;
}
const NAV_ITEMS = [
  { key: "home", hash: "#/home", label: "Home", i: "home" },
  { key: "classes", hash: "#/classes", label: "Classes", i: "classes" },
  { key: "profile", hash: "#/profile", label: "Profile", i: "profile" },
];
function renderBottomNav(route) {
  if (route.view === "classDetail") return "";
  return `
    <nav class="md:hidden sticky bottom-0 flex bg-white shadow-[0_-1px_16px_rgba(15,23,42,0.06)] px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      ${NAV_ITEMS.map(
        (it) => `
        <button class="flex-1 flex flex-col items-center gap-1 py-2 rounded-2xl transition ${route.view === it.key ? "bg-emerald-50 text-emerald-600" : "text-slate-400 hover:bg-slate-50"}" data-action="nav" data-hash="${it.hash}">
          ${icon(it.i, "size-5")}<span class="text-[11px] font-semibold">${it.label}</span>
        </button>`
      ).join("")}
    </nav>`;
}
function renderSidebar(route) {
  return `
    <nav class="hidden md:flex md:flex-col md:w-60 md:shrink-0 md:border-r md:border-slate-100 md:bg-white md:px-3 md:py-6 md:gap-1">
      <div class="font-display font-semibold text-emerald-600 px-3 mb-4">Student Route</div>
      ${NAV_ITEMS.map(
        (it) => `
        <button class="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition ${route.view === it.key ? "bg-emerald-50 text-emerald-600" : "text-slate-500 hover:bg-slate-50"}" data-action="nav" data-hash="${it.hash}">
          ${icon(it.i, "size-5")}${it.label}
        </button>`
      ).join("")}
    </nav>`;
}

/* ---------------- Home ---------------- */
function statCard(iconName, value, label, hash) {
  const tag = hash ? "button" : "div";
  return `
    <${tag} class="text-left bg-white rounded-2xl shadow-sm shadow-slate-200/60 p-4 flex flex-col gap-2" ${hash ? `data-action="nav" data-hash="${hash}"` : ""}>
      <div class="grid place-items-center size-9 rounded-xl bg-emerald-50 text-emerald-600">${icon(iconName, "size-5")}</div>
      <div class="font-display text-2xl font-semibold text-slate-800">${value}</div>
      <div class="text-xs font-semibold text-slate-400">${label}</div>
    </${tag}>`;
}
function renderHome() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  const s = homeStats();
  return `
    <div class="bg-emerald-600 text-white px-5 pt-8 pb-16 rounded-b-[2rem]">
      <div class="text-xs font-semibold tracking-wider text-emerald-100">${dateStr}</div>
      <h1 class="font-display text-3xl font-semibold mt-1">${greeting}!</h1>
      <div class="text-emerald-100 mt-1">${escapeHtml(STUDENT.fullName)}</div>
      <div class="flex flex-wrap gap-2 mt-4">
        ${[STUDENT.course, STUDENT.year, STUDENT.semester].map((t) => `<span class="text-xs font-semibold bg-white/15 rounded-full px-3 py-1">${escapeHtml(t)}</span>`).join("")}
      </div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 -mt-10">
      ${statCard("classes", s.classes, "Classes joined", "#/classes")}
      ${statCard("clipboard", s.open, "Assignments open")}
      ${statCard("check", s.submitted, "Submitted")}
      ${statCard("briefcase", s.portfolioCount, "Portfolio pieces")}
    </div>`;
}

/* ---------------- Classes list ---------------- */
function classRow(code) {
  const cls = findClass(code);
  if (!cls) return "";
  const st = classStats(code);
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50" data-action="open-class" data-code="${escapeHtml(code)}">
      <div class="grid place-items-center size-11 rounded-full bg-emerald-50 text-emerald-700 font-display font-semibold shrink-0">${escapeHtml(cls.subject[0])}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 truncate">${escapeHtml(cls.subject)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(cls.teacher)} · ${escapeHtml(cls.schedule)}</div>
        <div class="text-xs font-semibold text-emerald-600 mt-1">${st.total} assignment${st.total === 1 ? "" : "s"} · ${st.remaining} remaining</div>
      </div>
      <div class="text-slate-300 size-5 shrink-0">${ICONS.chevronRight}</div>
    </button>`;
}
function renderClasses() {
  const joinable = CATALOG.filter((c) => !STATE.joinedClasses.includes(c.code)).map((c) => c.code);
  const form = ui.showAddClassForm
    ? `
    <div class="mt-4 bg-white rounded-2xl p-4 shadow-sm shadow-slate-200/60">
      <label class="block text-xs font-semibold text-slate-500 mb-1.5" for="joinCodeInput">Class code</label>
      <input id="joinCodeInput" class="${INPUT}" placeholder="e.g. IT305-B" autocomplete="off" autocapitalize="characters" />
      <p class="text-red-600 text-xs font-semibold mt-1.5" id="joinCodeError"></p>
      ${joinable.length ? `<p class="text-slate-400 text-xs mt-1.5">Ask your teacher for the code (try ${escapeHtml(joinable.join(", "))}).</p>` : ""}
      <div class="flex gap-2 mt-4">
        <button class="${BTN_GHOST} flex-1" data-action="cancel-add-class">Cancel</button>
        <button class="${BTN_SOLID} flex-1" data-action="join-class">Join Class</button>
      </div>
    </div>`
    : `<button class="${BTN_SOFT} mt-4" data-action="toggle-add-class">${icon("plus", "size-4")} Add a class</button>`;

  const list = STATE.joinedClasses.length
    ? `<div class="${LIST} mt-5 mx-0">${STATE.joinedClasses.map(classRow).join("")}</div>`
    : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.classes}</div><p class="text-sm">You haven't joined a class yet. Tap "Add a class" to get started.</p></div>`;

  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">My Classes</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Join a class with the code from your teacher, then open it to see its assignments and portfolio.</p>
      ${form}
    </div>
    ${list}
    <div class="pb-6"></div>`;
}

/* ---------------- Class detail ---------------- */
function renderSegmented(code, active) {
  const tabs = [["assignments", "Assignments"], ["portfolio", "Portfolio"]];
  return `
    <div class="mx-4 mt-4 bg-slate-100 rounded-full p-1 flex gap-1">
      ${tabs.map(([key, label]) => `<button class="flex-1 rounded-full py-2 text-sm font-semibold transition ${active === key ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}" data-action="tab" data-code="${escapeHtml(code)}" data-tab="${key}">${label}</button>`).join("")}
    </div>`;
}
function assignmentRow(code, a, submission) {
  const dl = fmtDeadline(a.deadline);
  const overdue = dl.overdue && !submission;
  const status = submission ? pill("Submitted", "success", "check") : overdue ? pill("Overdue", "danger") : pill("Open", "warning");
  return `
    <div class="p-4">
      <div class="font-semibold text-slate-800">${escapeHtml(a.title)}</div>
      <div class="flex flex-wrap gap-1.5 mt-2">${pill(KIND_META[a.kind].label, "neutral")}${status}</div>
      <p class="text-sm text-slate-500 mt-2 leading-relaxed">${escapeHtml(a.description)}</p>
      <div class="flex items-center gap-1.5 text-xs mt-2 ${overdue ? "text-red-600 font-semibold" : "text-slate-400"}">${icon("clock", "size-3.5")}${dl.text}</div>
      <div class="mt-3">
        ${submission ? `<span class="text-xs font-medium text-slate-400">Submitted: ${escapeHtml(submission.fileName)}</span>` : `<button class="${BTN_SOLID} w-full" data-action="submit-work" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">Submit work</button>`}
      </div>
    </div>`;
}
function renderAssignments(code) {
  const cls = findClass(code);
  const subs = STATE.submissions[code] || {};
  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">Class Assignments</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Work posted for this class, with the deadline your teacher set. Slide right for your portfolio.</p>
    </div>
    ${renderSegmented(code, "assignments")}
    <div class="swipe-area ${LIST} mt-4" data-swipe-code="${escapeHtml(code)}" data-swipe-tab="assignments">
      ${cls.assignments.map((a) => assignmentRow(code, a, subs[a.id])).join("")}
    </div>
    <div class="pb-6"></div>`;
}
function portfolioRow(code, item) {
  const meta = KIND_META[item.kind] || KIND_META.other;
  const isUpload = item.source === "upload";
  return `
    <div class="p-4 flex gap-3">
      <div class="grid place-items-center size-10 rounded-xl bg-slate-100 text-slate-500 shrink-0">${icon("doc", "size-5")}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(item.title)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(item.fileName)} · ${fmtDate(item.date)}</div>
        <div class="flex flex-wrap gap-1.5 mt-2">${pill(meta.label, "neutral")}${pill(isUpload ? "Uploaded" : "Submitted", isUpload ? "info" : "success")}</div>
        <div class="flex gap-2 mt-2">
          <button class="${BTN_SM} bg-slate-100 text-slate-600 hover:bg-slate-200" data-action="view-portfolio-item" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}">View</button>
          ${isUpload ? `<button class="${BTN_SM} text-red-600 hover:bg-red-50" data-action="remove-portfolio" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}">${icon("trash", "size-3.5")} Remove</button>` : ""}
        </div>
      </div>
    </div>`;
}
function renderPortfolio(code) {
  const items = (STATE.portfolio[code] || []).slice();
  const sort = ui.portfolioSort[code] || "newest";
  const sorters = {
    newest: (a, b) => new Date(b.date) - new Date(a.date),
    oldest: (a, b) => new Date(a.date) - new Date(b.date),
    name: (a, b) => a.title.localeCompare(b.title),
    type: (a, b) => a.kind.localeCompare(b.kind),
  };
  items.sort(sorters[sort]);
  const toolbar = `
    <div class="flex items-center justify-between gap-3 p-4">
      <button class="${BTN_SOLID}" data-action="upload-portfolio" data-code="${escapeHtml(code)}">${icon("plus", "size-4")} Upload to Portfolio</button>
      <select class="text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl px-2.5 py-2" data-role="portfolio-sort" data-code="${escapeHtml(code)}">
        <option value="newest" ${sort === "newest" ? "selected" : ""}>Newest first</option>
        <option value="oldest" ${sort === "oldest" ? "selected" : ""}>Oldest first</option>
        <option value="name" ${sort === "name" ? "selected" : ""}>Name (A–Z)</option>
        <option value="type" ${sort === "type" ? "selected" : ""}>Type</option>
      </select>
    </div>`;
  const body = items.length
    ? items.map((i) => portfolioRow(code, i)).join("")
    : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.briefcase}</div><p class="text-sm">Nothing here yet. Submit an assignment or upload a piece to start your portfolio.</p></div>`;

  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">Class portfolio</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Everything you've uploaded for this class.</p>
    </div>
    ${renderSegmented(code, "portfolio")}
    <div class="swipe-area ${LIST} mt-4" data-swipe-code="${escapeHtml(code)}" data-swipe-tab="portfolio">
      ${toolbar}
      ${body}
    </div>
    <div class="pb-6"></div>`;
}
function ticketRow(t) {
  return `
    <div class="p-4">
      <div class="flex items-center justify-between gap-2">
        <span class="font-semibold text-slate-800 text-sm">Ticket #${t.number}</span>
        ${pill(t.status, t.status === "Pending" ? "warning" : "success")}
      </div>
      <div class="text-sm font-semibold text-slate-700 mt-1.5">${escapeHtml(t.topic)}</div>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">${escapeHtml(t.question)}</p>
      <div class="text-xs text-slate-400 mt-2">${fmtDate(t.date)}</div>
    </div>`;
}
function renderTickets(code) {
  const cls = findClass(code);
  const tickets = (STATE.tickets[code] || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  const atLimit = (STATE.tickets[code] || []).length >= 2;
  const formOpen = !!ui.showTicketForm[code];
  const errors = ui.ticketErrors[code] || {};

  const actionArea = formOpen
    ? `
    <div class="mx-4 mt-4 bg-white rounded-2xl p-4 shadow-sm shadow-slate-200/60">
      <label class="block text-xs font-semibold text-slate-500 mb-1.5" for="ticketTopicInput">Subject (Topic)</label>
      <input id="ticketTopicInput" class="${INPUT}" placeholder="e.g. Grading concern" autocomplete="off" />
      ${errors.topic ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(errors.topic)}</p>` : ""}
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="ticketQuestionInput">Question / concern</label>
      <textarea id="ticketQuestionInput" class="${INPUT} min-h-[90px]" placeholder="Tell your teacher what's going on..."></textarea>
      ${errors.question ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(errors.question)}</p>` : ""}
      <div class="flex gap-2 mt-4">
        <button class="${BTN_GHOST} flex-1" data-action="cancel-ticket-form" data-code="${escapeHtml(code)}">Cancel</button>
        <button class="${BTN_SOLID} flex-1" data-action="submit-ticket" data-code="${escapeHtml(code)}">Submit ticket</button>
      </div>
    </div>`
    : atLimit
      ? `<p class="text-xs text-slate-400 mt-4 px-4">You've used both ticket openings for this class.</p>`
      : `<button class="${BTN_SOFT} mt-4 ml-4" data-action="toggle-open-ticket" data-code="${escapeHtml(code)}">${icon("plus", "size-4")} Open a ticket</button>`;

  const list = tickets.length
    ? `<div class="${LIST} mt-4">${tickets.map(ticketRow).join("")}</div>`
    : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.chat}</div><p class="text-sm">No tickets yet for this class.</p></div>`;

  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">Tickets</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Ask ${escapeHtml(cls.teacher)} anything related to ${escapeHtml(cls.subject)}. You can open up to 2 tickets per class.</p>
    </div>
    ${actionArea}
    ${list}
    <div class="pb-6"></div>`;
}
function renderClassDetail(route) {
  const cls = findClass(route.code);
  if (!cls) return `<div class="text-center py-16 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.doc}</div><p class="text-sm">Class not found.</p></div>`;
  if (route.tab === "portfolio") return renderPortfolio(route.code);
  if (route.tab === "tickets") return renderTickets(route.code);
  return renderAssignments(route.code);
}

/* ---------------- Profile ---------------- */
function renderProfile() {
  const avatar = STATE.avatarDataUrl ? `<img src="${STATE.avatarDataUrl}" class="w-full h-full object-cover" alt="Profile picture" />` : `<span class="font-display font-semibold text-xl">${initials(STUDENT.fullName)}</span>`;
  const infoRows = [
    ["Course", STUDENT.course],
    ["Year Level", STUDENT.year],
    ["School Year", STUDENT.schoolYear],
    ["Department", STUDENT.department],
  ];
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">My Account</h1>
      <div class="flex items-center gap-4 mt-5">
        <div class="relative shrink-0">
          <div class="grid place-items-center size-20 rounded-full bg-emerald-600 text-white ring-4 ring-emerald-50 overflow-hidden">${avatar}</div>
          <button class="absolute -bottom-1 -right-1 grid place-items-center size-8 rounded-full bg-white text-emerald-600 shadow-md ring-2 ring-slate-50" data-action="edit-avatar" aria-label="Change profile picture">${icon("camera", "size-3.5")}</button>
        </div>
        <div class="flex-1 min-w-0 flex items-baseline justify-between gap-2 flex-wrap">
          <div class="font-display font-semibold text-lg text-slate-800">${escapeHtml(STUDENT.fullName)}</div>
          <div class="text-xs font-semibold text-slate-400">${escapeHtml(STUDENT.idNumber)}</div>
        </div>
      </div>
      <div class="${LIST} mt-6 mx-0">
        ${infoRows.map(([label, value]) => `<div class="flex items-center justify-between px-4 py-3.5"><span class="text-sm text-slate-500 font-medium">${label}</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(value)}</span></div>`).join("")}
      </div>
      <button class="${BTN_DANGER} w-full mt-6" data-action="sign-out">${icon("signout", "size-4")} Sign out</button>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Modal (bottom sheet) ---------------- */
function sheet(inner) {
  return `<div class="fixed inset-0 bg-slate-900/40 flex items-end justify-center z-50 animate-fadein" id="modalOverlay"><div class="w-full max-w-md bg-white rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] max-h-[88vh] overflow-y-auto no-scrollbar animate-slideup">${inner}</div></div>`;
}
function renderModal() {
  const m = ui.modal;
  if (!m) return "";
  const okIcon = `<div class="grid place-items-center size-12 rounded-full bg-emerald-50 text-emerald-600 mb-3">${icon("check", "size-6")}</div>`;
  if (m.type === "submitReview")
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Submit this file?</div>
      <div class="flex items-center gap-3 mt-4 bg-slate-50 rounded-xl p-3">
        <div class="grid place-items-center size-10 rounded-xl bg-white text-slate-500 shrink-0">${icon("doc", "size-5")}</div>
        <div class="min-w-0"><div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(m.fileName)}</div><div class="text-xs text-slate-400">for &ldquo;${escapeHtml(m.title)}&rdquo;</div></div>
      </div>
      <p class="text-sm text-slate-500 mt-3 leading-relaxed">This will submit the file for grading and add it to your portfolio.</p>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="confirm-submit-work">Submit</button></div>`);
  if (m.type === "submitConfirm")
    return sheet(`${okIcon}<div class="font-display font-semibold text-lg text-slate-800">Uploaded</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">Your ${escapeHtml(m.noun)} was submitted for &ldquo;${escapeHtml(m.title)}&rdquo; and added to your portfolio.</p><button class="${BTN_SOLID} w-full mt-5" data-action="close-modal">Okay</button>`);
  if (m.type === "ticketConfirm")
    return sheet(`${okIcon}<div class="font-display font-semibold text-lg text-slate-800">Ticket &ldquo;${escapeHtml(m.topic)}&rdquo; · #${m.number} Submitted</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">Your teacher/Instructor will decide whether to accept or reject it. You'll see the status update here.</p><button class="${BTN_SOLID} w-full mt-5" data-action="close-modal">Okay</button>`);
  if (m.type === "removeConfirm")
    return sheet(`<div class="font-display font-semibold text-lg text-slate-800">Remove from portfolio?</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">This will remove &ldquo;${escapeHtml(m.title)}&rdquo; from your portfolio. This can't be undone.</p><div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_DANGER} flex-1" data-action="confirm-remove-portfolio" data-code="${escapeHtml(m.code)}" data-item="${escapeHtml(m.itemId)}">Remove</button></div>`);
  if (m.type === "signOutConfirm")
    return sheet(`<div class="font-display font-semibold text-lg text-slate-800">Sign out?</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">You'll need to sign back in to continue.</p><div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_DANGER} flex-1" data-action="confirm-sign-out">Sign out</button></div>`);
  if (m.type === "portfolioCustomize")
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Add to Portfolio</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="portfolioTitleInput">Title</label>
      <input id="portfolioTitleInput" class="${INPUT}" value="${escapeHtml(m.defaultTitle)}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="portfolioKindInput">Type</label>
      <select id="portfolioKindInput" class="${INPUT}">
        ${Object.keys(KIND_META).filter((k) => k !== "other").map((k) => `<option value="${k}" ${k === m.guessedKind ? "selected" : ""}>${KIND_META[k].label}</option>`).join("")}
      </select>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="cancel-portfolio-upload">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="save-portfolio-upload" data-code="${escapeHtml(m.code)}">Add to Portfolio</button></div>`);
  return "";
}

/* ---------------- Master render ---------------- */
function renderSignedOut() {
  return `
    <div class="flex-1 flex flex-col items-center justify-center text-center px-6 animate-fadein">
      <div class="grid place-items-center size-14 rounded-full bg-emerald-50 text-emerald-600 mb-4">${icon("signout", "size-6")}</div>
      <h1 class="font-display text-xl font-semibold text-slate-800">You've signed out</h1>
      <p class="text-sm text-slate-500 mt-1">Come back anytime to keep track of your classes.</p>
      <button class="${BTN_SOLID} mt-5" data-action="sign-back-in">Sign back in</button>
    </div>`;
}
function render() {
  const app = document.getElementById("app");
  if (ui.signedOut) {
    app.innerHTML = renderSignedOut();
    return;
  }
  const route = parseHash();
  const routeKey = `${route.view}|${route.code || ""}|${route.tab || ""}`;
  const didNavigate = routeKey !== lastRouteKey;
  lastRouteKey = routeKey;
  const shouldAnimate = didNavigate && route.view !== "classDetail";
  const views = { home: renderHome, classes: renderClasses, classDetail: () => renderClassDetail(route), profile: renderProfile };
  app.innerHTML = `
    ${renderSidebar(route)}
    <div class="flex-1 flex flex-col min-w-0">
      ${renderTopbar(route)}
      <main class="flex-1 md:max-w-3xl md:w-full md:mx-auto ${shouldAnimate ? "animate-fadein" : ""}">${views[route.view]()}</main>
      ${renderBottomNav(route)}
    </div>
    ${renderModal()}`;
  if (didNavigate) window.scrollTo(0, 0);
  afterRender(route);
}

function afterRender(route) {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) {
    overlay.addEventListener("click", (e) => e.target === overlay && closeModal());
    overlay.querySelector("input, textarea, select")?.focus();
  }
  if (ui.showAddClassForm) document.getElementById("joinCodeInput")?.focus();
  if (route.view === "classDetail" && route.tab !== "tickets") {
    document.querySelector(".swipe-area") && wireSwipe(document.querySelector(".swipe-area"), route.code, route.tab);
  }
}
function wireSwipe(area, code, currentTab) {
  let startX = null;
  area.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  area.addEventListener(
    "touchend",
    (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) < 60) return;
      if (dx > 0 && currentTab === "assignments") navigate(`#/classes/${code}/portfolio`);
      if (dx < 0 && currentTab === "portfolio") navigate(`#/classes/${code}/assignments`);
    },
    { passive: true }
  );
}
function closeModal() {
  ui.modal = null;
  pendingFileContext = null;
  render();
}

/* ---------------- Actions ---------------- */
function handleJoinClass() {
  const input = document.getElementById("joinCodeInput");
  const errorEl = document.getElementById("joinCodeError");
  const value = input.value.trim();
  if (!value) return void (errorEl.textContent = "Enter a class code.");
  const cls = findClass(value);
  if (!cls) return void (errorEl.textContent = "Invalid Code");
  if (STATE.joinedClasses.includes(cls.code)) return void (errorEl.textContent = `You're already in ${cls.subject}`);
  STATE.joinedClasses.push(cls.code);
  save();
  ui.showAddClassForm = false;
  render();
}
function handleSubmitTicket(code) {
  const topic = document.getElementById("ticketTopicInput").value.trim();
  const question = document.getElementById("ticketQuestionInput").value.trim();
  const errors = {};
  if (!topic) errors.topic = "Enter a subject/topic.";
  if (!question) errors.question = "Describe your question or concern.";
  if (errors.topic || errors.question) {
    ui.ticketErrors[code] = errors;
    return render();
  }
  STATE.tickets[code] = STATE.tickets[code] || [];
  const number = STATE.tickets[code].length + 1;
  STATE.tickets[code].push({ id: genId("tix"), number, topic, question, status: "Pending", date: new Date().toISOString() });
  save();
  ui.showTicketForm[code] = false;
  ui.ticketErrors[code] = {};
  ui.modal = { type: "ticketConfirm", topic, number };
  render();
}
function handleFileChosen(file) {
  if (!pendingFileContext || !file) return;
  const ctx = pendingFileContext;
  if (ctx.type === "submit-work") {
    const assignment = findAssignment(ctx.code, ctx.assignmentId);
    pendingFileContext = { ...ctx, file };
    ui.modal = { type: "submitReview", title: assignment.title, fileName: file.name };
    render();
  } else if (ctx.type === "portfolio-upload") {
    pendingFileContext = { ...ctx, file };
    ui.modal = { type: "portfolioCustomize", code: ctx.code, defaultTitle: file.name.replace(/\.[^/.]+$/, ""), guessedKind: guessKindFromFilename(file.name) };
    render();
  } else if (ctx.type === "avatar") {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 200;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const c = canvas.getContext("2d");
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale, h = img.height * scale;
        c.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        STATE.avatarDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        save();
        pendingFileContext = null;
        render();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
}
function handleConfirmSubmitWork() {
  const ctx = pendingFileContext;
  if (!ctx || !ctx.file) return closeModal();
  const { code, assignmentId, file } = ctx;
  const assignment = findAssignment(code, assignmentId);
  STATE.submissions[code] = STATE.submissions[code] || {};
  STATE.submissions[code][assignmentId] = { fileName: file.name, submittedAt: new Date().toISOString() };
  const item = { id: genId("port"), source: "submission", assignmentId, title: assignment.title, kind: assignment.kind, fileName: file.name, date: new Date().toISOString() };
  STATE.portfolio[code] = STATE.portfolio[code] || [];
  STATE.portfolio[code].push(item);
  sessionFiles.set(item.id, file);
  save();
  pendingFileContext = null;
  ui.modal = { type: "submitConfirm", noun: (KIND_META[assignment.kind] || KIND_META.other).noun, title: assignment.title };
  render();
}
function handleSavePortfolioUpload(code) {
  const file = pendingFileContext && pendingFileContext.file;
  if (!file) return closeModal();
  const title = document.getElementById("portfolioTitleInput").value.trim() || file.name;
  const kind = document.getElementById("portfolioKindInput").value;
  const item = { id: genId("port"), source: "upload", title, kind, fileName: file.name, date: new Date().toISOString() };
  STATE.portfolio[code] = STATE.portfolio[code] || [];
  STATE.portfolio[code].push(item);
  sessionFiles.set(item.id, file);
  save();
  pendingFileContext = null;
  ui.modal = null;
  render();
  showToast(`Added "${title}" to your portfolio.`);
}
function handleRemovePortfolio(code, itemId) {
  STATE.portfolio[code] = (STATE.portfolio[code] || []).filter((i) => i.id !== itemId);
  sessionFiles.delete(itemId);
  save();
  ui.modal = null;
  render();
}
function handleViewPortfolioItem(itemId) {
  const file = sessionFiles.get(itemId);
  if (!file) return showToast("Original file isn't available in this browser session (demo storage only).");
  const url = URL.createObjectURL(file);
  window.open(url, "_blank");
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/* ---------------- Event wiring (delegated, attached once) ---------------- */
function initEventDelegation() {
  document.getElementById("app").addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const { action, code } = target.dataset;

    if (action === "nav") navigate(target.dataset.hash);
    else if (action === "open-class") navigate(`#/classes/${code}/assignments`);
    else if (action === "tab") navigate(`#/classes/${code}/${target.dataset.tab}`);
    else if (action === "toggle-add-class") { ui.showAddClassForm = true; render(); }
    else if (action === "cancel-add-class") { ui.showAddClassForm = false; render(); }
    else if (action === "join-class") handleJoinClass();
    else if (action === "submit-work") {
      pendingFileContext = { type: "submit-work", code, assignmentId: target.dataset.assignment };
      const meta = KIND_META[findAssignment(code, target.dataset.assignment).kind] || KIND_META.other;
      const input = document.getElementById("hiddenFileInput");
      input.accept = meta.accept;
      input.click();
    } else if (action === "upload-portfolio") {
      pendingFileContext = { type: "portfolio-upload", code };
      const input = document.getElementById("hiddenFileInput");
      input.accept = "*";
      input.click();
    } else if (action === "remove-portfolio") {
      const title = (STATE.portfolio[code] || []).find((i) => i.id === target.dataset.item)?.title || "";
      ui.modal = { type: "removeConfirm", code, itemId: target.dataset.item, title };
      render();
    } else if (action === "confirm-remove-portfolio") handleRemovePortfolio(code, target.dataset.item);
    else if (action === "confirm-submit-work") handleConfirmSubmitWork();
    else if (action === "view-portfolio-item") handleViewPortfolioItem(target.dataset.item);
    else if (action === "toggle-open-ticket") { ui.showTicketForm[code] = true; render(); }
    else if (action === "cancel-ticket-form") { ui.showTicketForm[code] = false; ui.ticketErrors[code] = {}; render(); }
    else if (action === "submit-ticket") handleSubmitTicket(code);
    else if (action === "save-portfolio-upload") handleSavePortfolioUpload(code);
    else if (action === "cancel-portfolio-upload") closeModal();
    else if (action === "close-modal") closeModal();
    else if (action === "edit-avatar") {
      pendingFileContext = { type: "avatar" };
      const input = document.getElementById("hiddenFileInput");
      input.accept = "image/*";
      input.click();
    } else if (action === "sign-out") { ui.modal = { type: "signOutConfirm" }; render(); }
    else if (action === "confirm-sign-out") { ui.signedOut = true; ui.modal = null; render(); }
    else if (action === "sign-back-in") { ui.signedOut = false; location.hash = "#/home"; render(); }
  });

  document.getElementById("app").addEventListener("change", (e) => {
    const el = e.target.closest('[data-role="portfolio-sort"]');
    if (!el) return;
    ui.portfolioSort[el.dataset.code] = el.value;
    render();
  });

  document.getElementById("hiddenFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    handleFileChosen(file);
  });

  window.addEventListener("hashchange", render);
}

initEventDelegation();
render();
