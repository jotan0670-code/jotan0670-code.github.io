const STORAGE_KEY = "studentRoute.v1";
const SESSION_KEY = "studentRoute.session";
function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.signedOut === "boolean" && typeof parsed.userRole === "string") return parsed;
    }
  } catch (e) {}
  return { signedOut: true, userRole: "student" };
}
function saveSession() {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ signedOut: ui.signedOut, userRole: ui.userRole }));
}

const ICONS = {
  home: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></svg>',
  classes: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5c-1.6-1.2-4-1.8-6.5-1.5-.6.07-1 .6-1 1.2v11.6c0 .7.6 1.2 1.3 1.1 2.2-.3 4.4.2 6.2 1.6 1.8-1.4 4-1.9 6.2-1.6.7.1 1.3-.4 1.3-1.1V6.2c0-.6-.4-1.13-1-1.2-2.5-.3-4.9.3-6.5 1.5Z"/><path d="M12 6.5V19"/></svg>',
  profile: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c1.4-3.4 4.4-5 7.5-5s6.1 1.6 7.5 5"/></svg>',
  chevronRight: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  chevronLeft: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
  chevronUp: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
  chevronDown: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  chat: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="3"/><path d="M8 17v3l4-3"/></svg>',
  search: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  eye: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.2A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a15.6 15.6 0 0 1-3.4 4.3M6.6 6.6C3.9 8.3 2 12 2 12s3.5 7 10 7a9.9 9.9 0 0 0 4.4-1"/><path d="M9.5 9.7a3 3 0 0 0 4.2 4.2"/></svg>',
  users: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 7.5c1.7.2 3 1.7 3 3.4 0 1.5-.9 2.8-2.2 3.2"/><path d="M15.5 20c0-2.6-1.1-4.7-2.8-5.9"/></svg>',
  building: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="11" height="18" rx="1"/><path d="M15 8h5v13h-5"/><path d="M7.5 7h2M7.5 10.5h2M7.5 14h2M7.5 17.5h2"/></svg>',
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
  info: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="0.9" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8.5h-2a1.5 1.5 0 0 0-1.5 1.5v2h3.3l-.4 3H11.5v7"/><circle cx="12" cy="12" r="9"/></svg>',
  phone: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3.2l1.3 4.3-2 1.6a12 12 0 0 0 6.6 6.6l1.6-2 4.3 1.3V19a2 2 0 0 1-2.1 2C10.8 20.6 3.4 13.2 3 6.1A2 2 0 0 1 5 4Z"/></svg>',
  mail: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
  logo: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 2 8.5 12 13l10-4.5Z"/><path d="M6 10.8v4.7c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.7"/><path d="M21 8.5v6"/></svg>',
  shield: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 19 6v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6Z"/><path d="m9 12 2 2 4-4"/></svg>',
  flag: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>',
  presentation: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  table: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg>',
  video: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5Z" fill="currentColor" stroke="none"/></svg>',
  image: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>',
  close: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  grip: '<svg class="w-full h-full" viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg>',
};
const KIND_ICON = { presentation: "presentation", word: "doc", excel: "table", premiere: "video", photoshop: "image", other: "doc" };
const KIND_TONE = { presentation: "warning", word: "info", excel: "success", premiere: "danger", photoshop: "neutral", other: "neutral" };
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

const CONTACTS = [
  { iconName: "facebook", label: "@SJCSIOfficial", href: "https://www.facebook.com/SJCSIOfficial", external: true },
  { iconName: "phone", label: "(065) 224-2710", copyValue: "(065) 224-2710" },
  { iconName: "mail", label: "stjoseph_68@yahoo.com.ph", copyValue: "stjoseph_68@yahoo.com.ph" },
];
function contactsBlock() {
  const rowCls = "flex items-center gap-3 p-4 w-full text-left hover:bg-slate-50 transition active:scale-[0.99]";
  const iconWrap = "grid place-items-center size-10 rounded-xl bg-emerald-50 text-emerald-600 shrink-0";
  return CONTACTS.map((c) => {
    const inner = `<div class="${iconWrap}">${icon(c.iconName, "size-4")}</div><span class="text-sm font-medium truncate">${escapeHtml(c.label)}</span>`;
    return c.copyValue
      ? `<button class="${rowCls}" data-action="copy-contact" data-value="${escapeHtml(c.copyValue)}">${inner}</button>`
      : `<a class="${rowCls}" href="${c.href}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
  }).join("");
}

let STATE = loadState();
let ui = {
  userRole: "student",
  showAddClassForm: false,
  showTicketForm: {},
  ticketErrors: {},
  portfolioSort: {},
  modal: null,
  modal2: null,
  signedOut: true,
  classCategory: "enrolled",
  classSearch: "",
  uploadedPickerSearch: "",
  authScreen: "login",
  loginErrors: {},
  loginPasswordVisible: false,
  loginDraft: { name: "" },
  signinErrors: {},
  signinRole: "student",
  signinSubmitted: false,
  signinDraft: { signinNameInput: "", signinEmailInput: "" },
  signinEmailVerified: false,
  signinCodeSent: false,
  signinEmailCode: null,
  adminUserSearch: { name: "", department: "", facultyId: "" },
  adminUserSort: "All",
  teacherStudentSearch: "",
  teacherRosterSearch: "",
};
{
  const session = loadSession();
  ui.signedOut = session.signedOut;
  ui.userRole = session.userRole;
}
let pendingFileContext = null;
let lastRouteKey = null;
let lastModalType = null;

async function uploadFile(file) {
  const res = await fetch(`/api/upload?name=${encodeURIComponent(file.name)}`, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: file,
  });
  if (!res.ok) throw new Error("Upload failed");
  return res.json();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      parsed.reports = parsed.reports || [];
      parsed.classStatus = parsed.classStatus || {};
      parsed.mainPortfolio = parsed.mainPortfolio || [];
      parsed.comments = parsed.comments || {};
      parsed.roster = parsed.roster || { [TEACHER_CODE]: ["stu-maria", ...MOCK_STUDENTS.map((s) => s.id)] };
      parsed.teacherSubmissions = parsed.teacherSubmissions || {};
      parsed.teacherComments = parsed.teacherComments || {};
      parsed.teacherTickets = parsed.teacherTickets || {};
      parsed.teacherAssignmentEdits = parsed.teacherAssignmentEdits || {};
      parsed.teacherExtraAssignments = parsed.teacherExtraAssignments || {};
      parsed.teacherDeletedAssignments = parsed.teacherDeletedAssignments || {};
      parsed.teacherClasses = parsed.teacherClasses || [];
      parsed.teacherAccounts = parsed.teacherAccounts || [];
      parsed.departments = parsed.departments || [];
      parsed.adminActivity = parsed.adminActivity || [];
      parsed.adminPassword = parsed.adminPassword || "Passmid";
      parsed.pendingAccounts = parsed.pendingAccounts || JSON.parse(JSON.stringify(PENDING_ACCOUNTS));
      parsed.accounts = parsed.accounts || [];
      parsed.studentWorkspaces = parsed.studentWorkspaces || {};
      parsed.activeStudentId = parsed.activeStudentId === undefined ? null : parsed.activeStudentId;
      parsed.teacherWorkspaces = parsed.teacherWorkspaces || {};
      parsed.activeTeacherId = parsed.activeTeacherId === undefined ? null : parsed.activeTeacherId;
      return parsed;
    }
  } catch (e) {}
  return seedState();
}
const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const genId = (prefix) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

function reorderById(list, draggedId, targetId) {
  const from = list.findIndex((i) => i.id === draggedId);
  const to = list.findIndex((i) => i.id === targetId);
  if (from === -1 || to === -1 || from === to) return list;
  const copy = list.slice();
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  copy.forEach((item, idx) => (item.sortOrder = idx));
  return copy;
}
// Moves relative to what's currently on screen (which may be sorted differently from `list`'s
// storage order), so the up/down buttons always swap with the visually adjacent card.
function moveDisplayedItem(gridId, list, itemId, dir) {
  const grid = document.getElementById(gridId);
  const displayIds = grid ? [...grid.children].map((el) => el.dataset.dragId) : list.map((i) => i.id);
  const idx = displayIds.indexOf(itemId);
  const swapIdx = idx + dir;
  if (idx === -1 || swapIdx < 0 || swapIdx >= displayIds.length) return list;
  return reorderById(list, itemId, displayIds[swapIdx]);
}
function wireDragSort(container, onReorder) {
  if (!container) return;
  let draggedId = null;
  container.querySelectorAll("[data-drag-id]").forEach((el) => {
    el.addEventListener("dragstart", (e) => {
      draggedId = el.dataset.dragId;
      el.classList.add("drag-ghost");
      if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
    });
    el.addEventListener("dragend", () => {
      el.classList.remove("drag-ghost");
      container.querySelectorAll(".drag-over").forEach((n) => n.classList.remove("drag-over"));
    });
    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (el.dataset.dragId !== draggedId) el.classList.add("drag-over");
    });
    el.addEventListener("dragleave", () => el.classList.remove("drag-over"));
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      el.classList.remove("drag-over");
      const targetId = el.dataset.dragId;
      if (draggedId && draggedId !== targetId) onReorder(draggedId, targetId);
    });
  });
}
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

const CLASS_CATEGORIES = [
  ["enrolled", "Enrolled"],
  ["finished", "Finished"],
  ["failed", "Failed"],
  ["dropped", "Dropped"],
];
const getClassStatus = (code) => STATE.classStatus[code] || "enrolled";

function classStats(code) {
  const cls = findClass(code);
  if (!cls) return { total: 0, done: 0, remaining: 0 };
  const subs = STATE.submissions[code] || {};
  const assignments = classAssignments(code);
  const done = assignments.filter((a) => subs[a.id]).length;
  return { total: assignments.length, done, remaining: assignments.length - done };
}
function homeStats() {
  let open = 0, submitted = 0, portfolioCount = 0;
  STATE.joinedClasses.forEach((code) => {
    const cls = findClass(code);
    if (!cls) return;
    const subs = STATE.submissions[code] || {};
    classAssignments(code).forEach((a) => (subs[a.id] ? submitted++ : open++));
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
  if (parts[0] === "about") return { view: "about" };
  if (parts[0] === "guideline") return { view: "guideline" };
  if (parts[0] === "report") return { view: "report" };
  if (parts[0] === "portfolio") return { view: "portfolio" };
  if (parts[0] === "teacher") {
    const sub = parts[1] || "home";
    if (sub === "classes") {
      const p2 = parts[2];
      if (!p2 || p2 === "classes" || p2 === "students") return { view: "teacherClasses", tab: p2 === "students" ? "students" : "classes" };
      return { view: "teacherClassDetail", code: p2, tab: parts[3] || "assignments" };
    }
    if (sub === "profile") return { view: "teacherProfile" };
    return { view: "teacherHome" };
  }
  if (parts[0] === "admin") {
    const sub = parts[1] || "home";
    if (sub === "users") return { view: "adminUsers" };
    if (sub === "departments") return { view: "adminDepartments" };
    if (sub === "profile") return { view: "adminProfile" };
    return { view: "adminHome" };
  }
  if (parts[0] === "verifier") return { view: "verifier" };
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
  if (route.view === "teacherClassDetail") {
    const cls = findClass(route.code);
    return `
      <div class="flex items-center gap-2 px-3 py-3 bg-slate-50 sticky top-0 z-20">
        <button class="grid place-items-center size-10 rounded-full text-slate-500 hover:bg-slate-200/60 transition active:scale-90" data-action="nav" data-hash="#/teacher/classes" aria-label="Back">${icon("back")}</button>
        <div class="flex-1 min-w-0 truncate font-display font-semibold text-slate-800">${escapeHtml(cls?.subject || "Class")}</div>
      </div>`;
  }
  if (route.view !== "classDetail") return "";
  const cls = findClass(route.code);
  const showChat = route.tab !== "tickets";
  const backHash = route.tab === "tickets" ? `#/classes/${route.code}/assignments` : "#/classes";
  return `
    <div class="flex items-center gap-2 px-3 py-3 bg-slate-50 sticky top-0 z-20">
      <button class="grid place-items-center size-10 rounded-full text-slate-500 hover:bg-slate-200/60 transition active:scale-90" data-action="nav" data-hash="${backHash}" aria-label="Back">${icon("back")}</button>
      <div class="flex-1 min-w-0 truncate font-display font-semibold text-slate-800">${escapeHtml(route.tab === "tickets" ? "Tickets" : cls?.subject || "Class")}</div>
      ${showChat ? `<button class="grid place-items-center size-10 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition active:scale-90" data-action="nav" data-hash="#/classes/${route.code}/tickets" aria-label="Open tickets">${icon("chat")}</button>` : ""}
    </div>`;
}
const NAV_PRIMARY_STUDENT = [
  { key: "home", hash: "#/home", label: "Home", i: "home" },
  { key: "classes", hash: "#/classes", label: "Classes", i: "classes" },
  { key: "portfolio", hash: "#/portfolio", label: "Portfolio", i: "briefcase" },
  { key: "profile", hash: "#/profile", label: "Profile", i: "profile" },
];
const NAV_PRIMARY_TEACHER = [
  { key: "teacherHome", hash: "#/teacher/home", label: "Home", i: "home" },
  { key: "teacherClasses", hash: "#/teacher/classes", label: "My Class", i: "classes" },
  { key: "teacherProfile", hash: "#/teacher/profile", label: "Profile", i: "profile" },
];
const NAV_PRIMARY_ADMIN = [
  { key: "adminHome", hash: "#/admin/home", label: "Home", i: "home" },
  { key: "adminUsers", hash: "#/admin/users", label: "User Mgmt", i: "users" },
  { key: "adminDepartments", hash: "#/admin/departments", label: "Departments", i: "building" },
  { key: "adminProfile", hash: "#/admin/profile", label: "Profile", i: "profile" },
];
const NAV_SECONDARY = [
  { key: "about", hash: "#/about", label: "About", i: "info" },
  { key: "guideline", hash: "#/guideline", label: "Guidelines", i: "shield" },
  { key: "report", hash: "#/report", label: "Report", i: "flag" },
];
const currentPrimaryNav = () => (ui.userRole === "teacher" ? NAV_PRIMARY_TEACHER : ui.userRole === "admin" ? NAV_PRIMARY_ADMIN : NAV_PRIMARY_STUDENT);
function renderBottomNav(route) {
  if (route.view === "classDetail" || route.view === "teacherClassDetail") return "";
  return `
    <nav class="md:hidden sticky bottom-0 flex bg-white shadow-[0_-1px_16px_rgba(15,23,42,0.06)] px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      ${currentPrimaryNav().map(
        (it) => `
        <button class="flex-1 flex flex-col items-center gap-1 py-2 rounded-2xl transition active:scale-[0.95] ${route.view === it.key ? "bg-emerald-50 text-emerald-600" : "text-slate-400 hover:bg-slate-50"}" data-action="nav" data-hash="${it.hash}">
          ${icon(it.i, "size-5")}<span class="text-[11px] font-semibold">${it.label}</span>
        </button>`
      ).join("")}
    </nav>`;
}
function navBtn(route, it, dark) {
  const activeCls = dark ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-600";
  const idleCls = dark ? "text-slate-400 hover:bg-slate-800 hover:text-white" : "text-slate-500 hover:bg-slate-50";
  return `
    <button class="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition active:scale-[0.98] ${route.view === it.key ? activeCls : idleCls}" data-action="nav" data-hash="${it.hash}">
      ${icon(it.i, "size-5")}${it.label}
    </button>`;
}
function studyfolioBrand() {
  return ui.userRole === "admin" ? "StudyFolio Admin" : ui.userRole === "teacher" ? "StudyFolio Teacher" : "My StudyFolio";
}
function portalLabel() {
  return ui.userRole === "admin" ? "Admin portal" : ui.userRole === "teacher" ? "Teacher portal" : "Student portal";
}
function renderSidebar(route) {
  return `
    <nav class="hidden md:flex md:flex-col md:w-64 md:shrink-0 md:bg-slate-900 md:px-3 md:py-6 md:gap-1 md:h-full md:overflow-y-auto no-scrollbar">
      <div class="flex items-center gap-2.5 px-3 mb-6">
        <div class="grid place-items-center size-9 rounded-full bg-white overflow-hidden shrink-0"><img src="assets/logo.jpg" alt="" class="w-full h-full object-cover" /></div>
        <div class="font-display font-semibold text-white leading-tight">${studyfolioBrand()}</div>
      </div>
      ${currentPrimaryNav().map((it) => navBtn(route, it, true)).join("")}
      <div class="mt-4 pt-4 border-t border-slate-800 flex flex-col gap-1">
        ${NAV_SECONDARY.map((it) => navBtn(route, it, true)).join("")}
      </div>
    </nav>`;
}
function allTickets() {
  const rows = [];
  STATE.joinedClasses.forEach((code) => {
    const cls = findClass(code);
    if (!cls) return;
    (STATE.tickets[code] || []).forEach((t) => rows.push({ code, subject: cls.subject, ticket: t }));
  });
  rows.sort((a, b) => new Date(b.ticket.date) - new Date(a.ticket.date));
  return rows;
}
function myTeacherClassCodes() {
  return myTeacherClasses().map((c) => c.code);
}
function allTeacherTickets(code) {
  const codes = code ? [code] : myTeacherClassCodes();
  const rows = [];
  codes.forEach((c) => {
    (STATE.tickets[c] || []).forEach((t) => rows.push({ ...t, code: c, studentId: "stu-maria", studentName: STUDENT.fullName, own: true }));
    (STATE.teacherTickets[c] || []).forEach((t) => rows.push({ ...t, code: c, own: false }));
  });
  return rows.sort((a, b) => new Date(b.date) - new Date(a.date));
}
function rightPanelTicketRow({ code, subject, ticket }) {
  return `
    <button class="w-full flex items-start gap-2 p-2.5 rounded-xl text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="#/classes/${escapeHtml(code)}/tickets">
      <div class="grid place-items-center size-8 rounded-lg bg-slate-100 text-slate-500 shrink-0">${icon("chat", "size-4")}</div>
      <div class="min-w-0 flex-1">
        <div class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(ticket.topic)}</div>
        <div class="text-[11px] text-slate-400 truncate">${escapeHtml(subject)}</div>
      </div>
      ${pill(ticket.status, ticket.status === "Pending" ? "warning" : "success")}
    </button>`;
}
function renderTeacherRightPanel() {
  const pendingTickets = allTeacherTickets().filter((t) => t.status === "Pending").slice(0, 5);
  return `
    <aside class="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:border-l lg:border-slate-100 lg:bg-white lg:px-4 lg:py-6 lg:gap-6 lg:h-full lg:overflow-y-auto no-scrollbar">
      <button class="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50 text-left transition hover:bg-emerald-100 active:scale-[0.98]" data-action="nav" data-hash="#/teacher/profile">
        <div class="grid place-items-center size-10 rounded-full bg-emerald-600 text-white overflow-hidden shrink-0"><span class="font-display font-semibold text-sm">${initials(TEACHER_NAME)}</span></div>
        <div class="min-w-0">
          <div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(TEACHER_NAME)}</div>
          <div class="text-xs text-slate-500 truncate">Faculty</div>
        </div>
      </button>
      <div>
        <div class="flex items-center justify-between px-1">
          <h2 class="font-display text-sm font-semibold text-slate-800">Needs attention</h2>
          <button class="text-xs font-semibold text-emerald-600 hover:text-emerald-700" data-action="nav" data-hash="#/teacher/classes">View all</button>
        </div>
        <div class="mt-2 flex flex-col gap-1">
          ${
            pendingTickets.length
              ? pendingTickets
                  .map(
                    (t) => `
            <button class="w-full flex items-start gap-2 p-2.5 rounded-xl text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="#/teacher/classes/${escapeHtml(t.code)}/tickets">
              <div class="grid place-items-center size-8 rounded-lg bg-slate-100 text-slate-500 shrink-0">${icon("chat", "size-4")}</div>
              <div class="min-w-0 flex-1">
                <div class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(t.topic)}</div>
                <div class="text-[11px] text-slate-400 truncate">${escapeHtml(t.studentName)}</div>
              </div>
              ${pill(t.status, "warning")}
            </button>`
                  )
                  .join("")
              : `<p class="text-xs text-slate-400 px-2 py-3">Nothing pending.</p>`
          }
        </div>
      </div>
    </aside>`;
}
function renderRightPanel(route) {
  if (route.view === "classDetail" || route.view === "teacherClassDetail") return "";
  if (ui.userRole === "admin") return "";
  if (ui.userRole === "teacher") return renderTeacherRightPanel();
  const avatar = STATE.avatarDataUrl ? `<img src="${STATE.avatarDataUrl}" class="w-full h-full object-cover" alt="" />` : `<span class="font-display font-semibold text-sm">${initials(STUDENT.fullName)}</span>`;
  const tickets = allTickets().slice(0, 5);
  return `
    <aside class="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:border-l lg:border-slate-100 lg:bg-white lg:px-4 lg:py-6 lg:gap-6 lg:h-full lg:overflow-y-auto no-scrollbar">
      <button class="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50 text-left transition hover:bg-emerald-100 active:scale-[0.98]" data-action="nav" data-hash="#/profile">
        <div class="grid place-items-center size-10 rounded-full bg-emerald-600 text-white overflow-hidden shrink-0">${avatar}</div>
        <div class="min-w-0">
          <div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(STUDENT.fullName)}</div>
          <div class="text-xs text-slate-500 truncate">${escapeHtml(STUDENT.course)} · ${escapeHtml(STUDENT.year)}</div>
        </div>
      </button>
      <div>
        <div class="flex items-center justify-between px-1">
          <h2 class="font-display text-sm font-semibold text-slate-800">Tickets</h2>
          <button class="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1" data-action="open-ticket-picker">${icon("plus", "size-3.5")} Open Ticket</button>
        </div>
        <div class="mt-2 flex flex-col gap-1">
          ${tickets.length ? tickets.map(rightPanelTicketRow).join("") : `<p class="text-xs text-slate-400 px-2 py-3">No tickets yet.</p>`}
        </div>
      </div>
    </aside>`;
}

/* ---------------- Home ---------------- */
function statCard(iconName, value, label, hash) {
  const tag = hash ? "button" : "div";
  const interactiveCls = hash ? " transition hover:shadow-md active:scale-[0.98]" : "";
  return `
    <${tag} class="text-left bg-white rounded-2xl shadow-sm shadow-slate-200/60 p-4 flex flex-col gap-2${interactiveCls}" ${hash ? `data-action="nav" data-hash="${hash}"` : ""}>
      <div class="grid place-items-center size-9 rounded-xl bg-emerald-50 text-emerald-600">${icon(iconName, "size-5")}</div>
      <div class="font-display text-2xl font-semibold text-slate-800">${value}</div>
      <div class="text-xs font-semibold text-slate-400">${label}</div>
    </${tag}>`;
}
function upcomingDeadlines(limit = 5) {
  const rows = [];
  STATE.joinedClasses.forEach((code) => {
    const cls = findClass(code);
    if (!cls) return;
    const subs = STATE.submissions[code] || {};
    classAssignments(code).forEach((a) => {
      if (subs[a.id]) return;
      rows.push({ code, subject: cls.subject, assignment: a });
    });
  });
  rows.sort((a, b) => new Date(a.assignment.deadline) - new Date(b.assignment.deadline));
  return rows.slice(0, limit);
}
function recentActivity(limit = 5) {
  const rows = [];
  Object.entries(STATE.portfolio).forEach(([code, items]) => {
    const cls = findClass(code);
    if (!cls) return;
    items.forEach((item) => rows.push({ code, subject: cls.subject, item }));
  });
  Object.entries(STATE.tickets).forEach(([code, tickets]) => {
    const cls = findClass(code);
    if (!cls) return;
    tickets.forEach((t) => rows.push({ code, subject: cls.subject, ticket: t }));
  });
  rows.sort((a, b) => new Date((b.item || b.ticket).date) - new Date((a.item || a.ticket).date));
  return rows.slice(0, limit);
}
function deadlineRow({ code, subject, assignment }) {
  const dl = fmtDeadline(assignment.deadline);
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="#/classes/${escapeHtml(code)}/assignments">
      <div class="grid place-items-center size-10 rounded-xl shrink-0 ${dl.overdue ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-700"}">${icon("clock", "size-4.5")}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(assignment.title)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(subject)}</div>
      </div>
      <div class="text-xs font-semibold shrink-0 ${dl.overdue ? "text-red-600" : "text-slate-500"}">${dl.text}</div>
    </button>`;
}
function activityRow(row) {
  const isTicket = !!row.ticket;
  const iconName = isTicket ? "chat" : "briefcase";
  const title = isTicket ? row.ticket.topic : row.item.title;
  const date = isTicket ? row.ticket.date : row.item.date;
  const sub = isTicket ? `Ticket opened · ${escapeHtml(row.subject)}` : `${row.item.source === "upload" ? "Uploaded" : "Submitted"} · ${escapeHtml(row.subject)}`;
  const hash = isTicket ? `#/classes/${row.code}/tickets` : `#/classes/${row.code}/portfolio`;
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="${hash}">
      <div class="grid place-items-center size-10 rounded-xl bg-slate-100 text-slate-500 shrink-0">${icon(iconName, "size-4.5")}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(title)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${sub}</div>
      </div>
      <div class="text-xs text-slate-400 shrink-0">${fmtDate(date)}</div>
    </button>`;
}
function renderHome() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  const s = homeStats();
  const deadlines = upcomingDeadlines();
  const activity = recentActivity();
  return `
    <div class="relative overflow-hidden rounded-b-[2rem] px-5 pt-8 pb-16">
      <img src="assets/campus.jpg" alt="" class="absolute inset-0 w-full h-full object-cover [mask-image:linear-gradient(to_left,black_45%,transparent_95%)] [-webkit-mask-image:linear-gradient(to_left,black_45%,transparent_95%)]" />
      <div class="relative">
        <div class="bg-white/85 backdrop-blur-sm rounded-2xl p-4 inline-block">
          <div class="text-xs font-semibold tracking-wider text-slate-500">${dateStr}</div>
          <h1 class="font-display text-3xl font-semibold mt-1 text-slate-800">${greeting}!</h1>
          <div class="text-slate-600 mt-1">${escapeHtml(STUDENT.fullName)}</div>
        </div>
        <div class="flex flex-wrap gap-2 mt-4">
          ${[STUDENT.course, STUDENT.year, STUDENT.semester].map((t) => `<span class="text-xs font-semibold bg-white/80 text-slate-700 border border-slate-200 rounded-full px-3 py-1">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 mt-6">
      ${statCard("classes", s.classes, "Classes joined", "#/classes")}
      ${statCard("clipboard", s.open, "Assignments open")}
      ${statCard("check", s.submitted, "Submitted")}
      ${statCard("briefcase", s.portfolioCount, "Portfolio pieces")}
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 px-4 mt-6">
      <div>
        <h2 class="font-display text-lg font-semibold text-slate-800 px-1">Upcoming deadlines</h2>
        <div class="${LIST} mt-3 mx-0">
          ${deadlines.length ? deadlines.map(deadlineRow).join("") : `<div class="p-6 text-center text-sm text-slate-400">Nothing due. You're all caught up.</div>`}
        </div>
      </div>
      <div>
        <h2 class="font-display text-lg font-semibold text-slate-800 px-1">Recent activity</h2>
        <div class="${LIST} mt-3 mx-0">
          ${activity.length ? activity.map(activityRow).join("") : `<div class="p-6 text-center text-sm text-slate-400">No activity yet.</div>`}
        </div>
      </div>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Classes list ---------------- */
const STATUS_TONE = { enrolled: "success", finished: "info", failed: "danger", dropped: "neutral" };
function classRow(code) {
  const cls = findClass(code);
  if (!cls) return "";
  const st = classStats(code);
  const status = getClassStatus(code);
  const statusLabel = (CLASS_CATEGORIES.find(([k]) => k === status) || [, status])[1];
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="open-class" data-code="${escapeHtml(code)}">
      <div class="grid place-items-center size-11 rounded-full bg-emerald-50 text-emerald-700 font-display font-semibold shrink-0">${escapeHtml(cls.subject[0])}</div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <div class="font-semibold text-slate-800 truncate">${escapeHtml(cls.subject)}</div>
          ${pill(statusLabel, STATUS_TONE[status])}
        </div>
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
    <div class="mt-4 bg-white rounded-2xl p-4 shadow-sm shadow-slate-200/60 animate-slideup">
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

  const categoryTabs = `
    <div class="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
      ${CLASS_CATEGORIES.map(([key, label]) => `<button class="shrink-0 text-sm font-semibold rounded-full px-4 py-2 transition ${ui.classCategory === key ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}" data-action="class-category" data-cat="${key}">${label}</button>`).join("")}
    </div>`;

  const q = ui.classSearch.trim().toLowerCase();
  const matchesSearch = (code) => {
    if (!q) return true;
    const cls = findClass(code);
    return cls && `${cls.subject} ${cls.teacher} ${cls.code}`.toLowerCase().includes(q);
  };
  const filtered = STATE.joinedClasses.filter((code) => getClassStatus(code) === ui.classCategory && matchesSearch(code));
  const categoryLabel = (CLASS_CATEGORIES.find(([k]) => k === ui.classCategory) || [, ""])[1].toLowerCase();
  const list = filtered.length
    ? `<div class="${LIST} mt-5 mx-0">${filtered.map(classRow).join("")}</div>`
    : q
      ? `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.classes}</div><p class="text-sm">No classes match "${escapeHtml(ui.classSearch.trim())}".</p></div>`
      : STATE.joinedClasses.length
        ? `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.classes}</div><p class="text-sm">No ${escapeHtml(categoryLabel)} classes.</p></div>`
        : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.classes}</div><p class="text-sm">You haven't joined a class yet. Tap "Add a class" to get started.</p></div>`;

  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">My Classes</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Join a class with the code from your teacher, then open it to see its assignments and portfolio.</p>
      <input id="classSearchInput" class="${INPUT} mt-4" data-role="class-search" placeholder="Search classes..." autocomplete="off" value="${escapeHtml(ui.classSearch)}" />
      ${form}
      ${categoryTabs}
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
  const commentCount = ((STATE.comments[code] || {})[a.id] || []).length;
  const actions = submission
    ? `
      <div class="grid grid-cols-2 gap-2">
        <button class="${BTN_GHOST}" data-action="view-assignment" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">View</button>
        <button class="${BTN_SOFT}" data-action="open-comments" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">${icon("chat", "size-4")} Comment${commentCount ? ` (${commentCount})` : ""}</button>
      </div>`
    : `
      <button class="${BTN_SOLID} w-full" data-action="submit-work" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">Submit work</button>
      <div class="grid grid-cols-2 gap-2 mt-2">
        <button class="${BTN_GHOST}" data-action="view-assignment" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">View</button>
        <button class="${BTN_SOFT}" data-action="submit-from-portfolio" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">From Portfolio</button>
      </div>`;
  return `
    <div class="p-4">
      <div class="font-semibold text-slate-800">${escapeHtml(a.title)}</div>
      <div class="flex flex-wrap gap-1.5 mt-2">${pill(KIND_META[a.kind].label, "neutral")}${status}</div>
      <p class="text-sm text-slate-500 mt-2 leading-relaxed">${escapeHtml(a.description)}</p>
      <div class="flex items-center gap-1.5 text-xs mt-2 ${overdue ? "text-red-600 font-semibold" : "text-slate-400"}">${icon("clock", "size-3.5")}${dl.text}</div>
      <div class="mt-3">${actions}</div>
    </div>`;
}
function renderAssignments(code) {
  const subs = STATE.submissions[code] || {};
  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">Class Assignments</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Work posted for this class, with the deadline your teacher set. Slide right for your portfolio.</p>
    </div>
    ${renderSegmented(code, "assignments")}
    <div class="swipe-area ${LIST} mt-4" data-swipe-code="${escapeHtml(code)}" data-swipe-tab="assignments">
      ${classAssignments(code).map((a) => assignmentRow(code, a, subs[a.id])).join("")}
    </div>
    <div class="pb-6"></div>`;
}
function portfolioThumb(item, sizeCls) {
  if (item.kind === "photoshop" && item.fileUrl) return `<img src="${escapeHtml(item.fileUrl)}" class="w-full ${sizeCls} object-cover" alt="" />`;
  if (item.kind === "premiere" && item.fileUrl) return `<video src="${escapeHtml(item.fileUrl)}" class="w-full ${sizeCls} object-cover bg-black" muted preload="metadata"></video>`;
  return `<div class="w-full ${sizeCls} grid place-items-center ${TONE[KIND_TONE[item.kind] || "neutral"]}">${icon(KIND_ICON[item.kind] || "doc", "size-6")}</div>`;
}
function portfolioRow(code, item, isFirst, isLast) {
  const meta = KIND_META[item.kind] || KIND_META.other;
  const isUpload = item.source === "upload";
  return `
    <div class="portfolio-card bg-white rounded-2xl border border-slate-100 overflow-hidden" draggable="true" data-drag-id="${escapeHtml(item.id)}">
      <div class="relative">
        ${portfolioThumb(item, "h-28")}
        <div class="absolute top-1.5 left-1.5 grid place-items-center size-6 rounded-full bg-white/90 text-slate-400 cursor-grab" title="Drag to reorder">${icon("grip", "size-3.5")}</div>
      </div>
      <div class="p-3">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(item.title)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${fmtDate(item.date)}</div>
        <div class="flex flex-wrap gap-1 mt-2">${pill(meta.label, "neutral")}${pill(isUpload ? "Uploaded" : "Submitted", isUpload ? "info" : "success")}</div>
        <div class="flex items-center gap-1 mt-2">
          <button class="${BTN_SM} flex-1 bg-slate-100 text-slate-600 hover:bg-slate-200" data-action="view-portfolio-item" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}">View</button>
          <button class="grid place-items-center size-8 rounded-xl text-slate-300 hover:bg-slate-100 disabled:opacity-30" data-action="move-portfolio-item" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}" data-dir="-1" ${isFirst ? "disabled" : ""} aria-label="Move up">${icon("chevronUp", "size-4")}</button>
          <button class="grid place-items-center size-8 rounded-xl text-slate-300 hover:bg-slate-100 disabled:opacity-30" data-action="move-portfolio-item" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}" data-dir="1" ${isLast ? "disabled" : ""} aria-label="Move down">${icon("chevronDown", "size-4")}</button>
          ${isUpload ? `<button class="grid place-items-center size-8 rounded-xl text-red-500 hover:bg-red-50" data-action="remove-portfolio" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}" aria-label="Remove">${icon("trash", "size-3.5")}</button>` : ""}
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
    custom: (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  };
  items.sort(sorters[sort] || sorters.newest);
  const toolbar = `
    <div class="flex items-center justify-between gap-3 px-4">
      <button class="${BTN_SOLID}" data-action="upload-portfolio" data-code="${escapeHtml(code)}">${icon("plus", "size-4")} Upload to Portfolio</button>
      <select class="text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl px-2.5 py-2" data-role="portfolio-sort" data-code="${escapeHtml(code)}">
        <option value="newest" ${sort === "newest" ? "selected" : ""}>Newest first</option>
        <option value="oldest" ${sort === "oldest" ? "selected" : ""}>Oldest first</option>
        <option value="name" ${sort === "name" ? "selected" : ""}>Name (A–Z)</option>
        <option value="type" ${sort === "type" ? "selected" : ""}>Type</option>
        <option value="custom" ${sort === "custom" ? "selected" : ""}>Custom order (drag)</option>
      </select>
    </div>`;
  const body = items.length
    ? `<div id="classPortfolioGrid" class="grid grid-cols-2 gap-3 px-4 mt-4">${items.map((i, idx) => portfolioRow(code, i, idx === 0, idx === items.length - 1)).join("")}</div>`
    : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.briefcase}</div><p class="text-sm">Nothing here yet. Submit an assignment or upload a piece to start your portfolio.</p></div>`;

  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">Class portfolio</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Everything you've uploaded for this class.</p>
    </div>
    ${renderSegmented(code, "portfolio")}
    <div class="swipe-area mt-4" data-swipe-code="${escapeHtml(code)}" data-swipe-tab="portfolio">
      ${toolbar}
      ${body}
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Portfolio hub (all classes) ---------------- */
function allPortfolioItems() {
  const rows = [];
  STATE.joinedClasses.forEach((code) => {
    const cls = findClass(code);
    if (!cls) return;
    (STATE.portfolio[code] || []).forEach((item) => rows.push({ code, subject: cls.subject, item }));
  });
  rows.sort((a, b) => new Date(b.item.date) - new Date(a.item.date));
  return rows;
}
function portfolioHubCard(item, index, isFirst, isLast) {
  const meta = KIND_META[item.kind] || KIND_META.other;
  return `
    <div class="portfolio-card bg-white rounded-2xl shadow-sm shadow-slate-200/60 overflow-hidden" draggable="true" data-drag-id="${escapeHtml(item.id)}">
      <div class="relative">
        ${portfolioThumb(item, "h-32")}
        <div class="absolute top-1.5 left-1.5 grid place-items-center size-6 rounded-full bg-white/90 text-slate-400 cursor-grab" title="Drag to reorder">${icon("grip", "size-3.5")}</div>
      </div>
      <div class="p-3">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(item.title)}</div>
        <div class="text-xs text-slate-400 truncate mt-0.5">${fmtDate(item.date)}</div>
        <div class="flex flex-wrap gap-1 mt-2">${pill(meta.label, "neutral")}</div>
        <div class="flex items-center gap-1 mt-2">
          <button class="${BTN_SM} flex-1 bg-slate-100 text-slate-600 hover:bg-slate-200" data-action="view-main-portfolio-item" data-item="${escapeHtml(item.id)}">View</button>
          <button class="grid place-items-center size-8 rounded-xl text-slate-300 hover:bg-slate-100 disabled:opacity-30" data-action="move-main-portfolio-item" data-item="${escapeHtml(item.id)}" data-dir="-1" ${isFirst ? "disabled" : ""} aria-label="Move up">${icon("chevronUp", "size-4")}</button>
          <button class="grid place-items-center size-8 rounded-xl text-slate-300 hover:bg-slate-100 disabled:opacity-30" data-action="move-main-portfolio-item" data-item="${escapeHtml(item.id)}" data-dir="1" ${isLast ? "disabled" : ""} aria-label="Move down">${icon("chevronDown", "size-4")}</button>
          <button class="grid place-items-center size-8 rounded-xl text-red-500 hover:bg-red-50" data-action="remove-main-portfolio" data-item="${escapeHtml(item.id)}" aria-label="Remove">${icon("trash", "size-3.5")}</button>
        </div>
      </div>
    </div>`;
}
function renderPortfolioHub() {
  const items = STATE.mainPortfolio.slice().sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const body = items.length
    ? `<div id="mainPortfolioGrid" class="grid grid-cols-2 gap-4 px-4 [perspective:1200px]">${items.map((item, idx) => portfolioHubCard(item, idx, idx === 0, idx === items.length - 1)).join("")}</div>`
    : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.briefcase}</div><p class="text-sm">Nothing here yet — add a piece below to start building your portfolio.</p></div>`;
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">Portfolio</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Your own curated collection — separate from each class's portfolio. Customize, add, and sort freely.</p>
      <div class="flex flex-wrap gap-2 mt-4">
        <button class="${BTN_SOLID}" data-action="upload-portfolio">${icon("plus", "size-4")} Add to Portfolio</button>
        <button class="${BTN_SOFT}" data-action="add-from-uploaded">${icon("doc", "size-4")} Add From Uploaded File</button>
      </div>
    </div>
    <div class="mt-4">${body}</div>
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
      ${
        t.reply
          ? `<div class="mt-3 bg-emerald-50 rounded-xl p-3">
              <div class="text-xs font-semibold text-emerald-700">${escapeHtml(TEACHER_NAME)} replied</div>
              <p class="text-sm text-emerald-900 mt-1 leading-relaxed">${escapeHtml(t.reply)}</p>
            </div>`
          : ""
      }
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
          <button class="absolute -bottom-1 -right-1 grid place-items-center size-8 rounded-full bg-white text-emerald-600 shadow-md ring-2 ring-slate-50 transition hover:bg-emerald-50 active:scale-90" data-action="edit-avatar" aria-label="Change profile picture">${icon("camera", "size-3.5")}</button>
        </div>
        <div class="flex-1 min-w-0 flex items-baseline justify-between gap-2 flex-wrap">
          <div class="font-display font-semibold text-lg text-slate-800">${escapeHtml(STUDENT.fullName)}</div>
          <div class="text-xs font-semibold text-slate-400">${escapeHtml(STUDENT.idNumber)}</div>
        </div>
      </div>
      <div class="${LIST} mt-6 mx-0">
        ${infoRows.map(([label, value]) => `<div class="flex items-center justify-between px-4 py-3.5"><span class="text-sm text-slate-500 font-medium">${label}</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(value)}</span></div>`).join("")}
      </div>
      <div class="${LIST} mt-4 mx-0 md:hidden">
        ${NAV_SECONDARY.map(
          (it) => `
          <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="${it.hash}">
            <div class="size-5 text-slate-400 shrink-0">${ICONS[it.i]}</div>
            <span class="flex-1 text-sm font-semibold text-slate-700">${it.label}</span>
            <div class="text-slate-300 size-5 shrink-0">${ICONS.chevronRight}</div>
          </button>`
        ).join("")}
      </div>
      <button class="${BTN_DANGER} w-full mt-6" data-action="sign-out">${icon("signout", "size-4")} Sign out</button>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- About ---------------- */
function renderAbout() {
  return `
    <div class="px-4 pt-6">
      <div class="flex items-center gap-3">
        <div class="grid place-items-center size-12 rounded-full bg-white ring-1 ring-slate-200 overflow-hidden shrink-0"><img src="assets/logo.jpg" alt="SJCSI logo" class="w-full h-full object-cover" /></div>
        <div>
          <h1 class="font-display text-2xl font-semibold text-slate-800">${studyfolioBrand()}</h1>
          <p class="text-sm text-slate-400">${portalLabel()}</p>
        </div>
      </div>
      <p class="text-sm text-slate-500 mt-4 leading-relaxed">Your classes, assignments, and portfolio pieces in one place. Join a class with your teacher's code, submit and track your work, build a portfolio of what you've made, and message your instructors through tickets when you need help.</p>
      <img src="assets/cover2.jpg" alt="Saint Joseph College of Sindangan Incorporated" class="w-full rounded-2xl object-cover max-h-48 mt-5" />
      <h2 class="font-display text-lg font-semibold text-slate-800 mt-6">Contact &amp; socials</h2>
      <div class="${LIST} mt-3 mx-0">${contactsBlock()}</div>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Guidelines ---------------- */
const GUIDELINES = [
  { title: "Joining a class", body: "Use the exact code your teacher gives you (e.g. IT305-B). Codes aren't case-sensitive, but a typo will always show \"Invalid Code\"." },
  { title: "Submitting work", body: "Check the assignment's requested format (PPT, Word, Excel, video, image) before picking a file. You can either Submit work (upload fresh) or Submit From Portfolio (reuse a file already in that class's portfolio) — either way it's added to the class portfolio automatically. Once submitted, tap View for the full assignment details, or Comment to see what your teacher wrote about it." },
  { title: "Class Portfolio vs. Main Portfolio", body: "Each class has its own portfolio — everything you submit or upload there stays scoped to that class only. Your Main Portfolio (the Portfolio tab) is separate and fully yours: it starts empty and only holds pieces you add yourself, either as a new upload or via \"Add From Uploaded File\" (which copies a file from any class's portfolio without removing or linking back to the original)." },
  { title: "Sorting your portfolio", body: "Drag a card by its grip handle to reorder it, or use the up/down arrows on a card if dragging isn't convenient. Switch a portfolio's sort dropdown to \"Custom order\" to see your arrangement." },
  { title: "File types", body: "When uploading, pick the type that matches your file: Presentation (PPT), Word Document, Excel Spreadsheet, Video, Image, or Other for anything else." },
  { title: "Previewing files", body: "Word, Excel, and PPT files open in Google Docs' viewer; images, videos, and other files open directly. Note: previews only load once the app is deployed somewhere public — Google can't reach a file on your own computer." },
  { title: "Tickets", body: "Use tickets to ask a teacher something about their specific class. You can open at most 2 tickets per class, so make each one count. Open one from a class's Tickets tab, or tap \"Open Ticket\" in the right-hand panel and pick the class first." },
  { title: "Reporting issues", body: "Something broken, or a concern that isn't about a specific class? Use the Report page instead of a class ticket." },
];
function renderGuideline() {
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">Guidelines</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">How to get the most out of ${studyfolioBrand()}.</p>
      <div class="${LIST} mt-4 mx-0">
        ${GUIDELINES.map(
          (g) => `
          <div class="p-4">
            <div class="font-semibold text-slate-800 text-sm">${escapeHtml(g.title)}</div>
            <p class="text-sm text-slate-500 mt-1.5 leading-relaxed">${escapeHtml(g.body)}</p>
          </div>`
        ).join("")}
      </div>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Report ---------------- */
const REPORT_CATEGORIES = ["Technical issue", "Account issue", "Content concern", "Other"];
function reportRow(r) {
  return `
    <div class="p-4">
      <div class="flex items-center justify-between gap-2">
        <span class="font-semibold text-slate-800 text-sm">${escapeHtml(r.category)}</span>
        ${pill(r.status, r.status === "Received" ? "warning" : "success")}
      </div>
      <p class="text-sm text-slate-500 mt-1.5 leading-relaxed">${escapeHtml(r.description)}</p>
      <div class="text-xs text-slate-400 mt-2">${fmtDate(r.date)}</div>
    </div>`;
}
function renderReport() {
  const reports = STATE.reports.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  const list = reports.length
    ? `<div class="${LIST} mt-4 mx-0">${reports.map(reportRow).join("")}</div>`
    : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.flag}</div><p class="text-sm">No reports yet.</p></div>`;
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">Report a concern</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Not about a specific class? Tell us what's wrong and we'll look into it.</p>
      <div class="bg-white rounded-2xl p-4 shadow-sm shadow-slate-200/60 mt-4">
        <label class="block text-xs font-semibold text-slate-500 mb-1.5" for="reportCategoryInput">Category</label>
        <select id="reportCategoryInput" class="${INPUT}">
          ${REPORT_CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join("")}
        </select>
        <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="reportDescriptionInput">Description</label>
        <textarea id="reportDescriptionInput" class="${INPUT} min-h-[100px]" placeholder="What happened?"></textarea>
        <p class="text-red-600 text-xs font-semibold mt-1.5" id="reportError"></p>
        <button class="${BTN_SOLID} w-full mt-3" data-action="submit-report">Submit report</button>
      </div>
    </div>
    <div class="px-4">${list}</div>
    <div class="pb-6"></div>`;
}

/* ---------------- Teacher ---------------- */
function studentName(studentId) {
  if (studentId === "stu-maria") return STUDENT.fullName;
  return (MOCK_STUDENTS.find((s) => s.id === studentId) || {}).name || "Unknown student";
}
function studentFullInfoData(studentId) {
  if (studentId === "stu-maria") return { name: STUDENT.fullName, idNumber: STUDENT.idNumber, course: STUDENT.course, block: STUDENT.block, year: STUDENT.year };
  const mock = MOCK_STUDENTS.find((s) => s.id === studentId) || {};
  const pending = PENDING_ACCOUNTS.find((p) => p.idNumber === mock.idNumber) || {};
  return { name: mock.name || "Unknown student", idNumber: mock.idNumber || "", course: pending.course || "", block: mock.block || "", year: pending.yearLevel || "" };
}
function studentSubmission(code, assignmentId, studentId) {
  if (studentId === "stu-maria") return (STATE.submissions[code] || {})[assignmentId] || null;
  return ((STATE.teacherSubmissions[code] || {})[assignmentId] || {})[studentId] || null;
}
function studentCommentCount(code, assignmentId, studentId) {
  if (studentId === "stu-maria") return ((STATE.comments[code] || {})[assignmentId] || []).length;
  return (((STATE.teacherComments[code] || {})[assignmentId] || {})[studentId] || []).length;
}
function teacherStats() {
  const codes = myTeacherClassCodes();
  const studentIds = new Set();
  let assignmentsTotal = 0;
  let pendingSubmissions = 0;
  codes.forEach((code) => {
    const roster = STATE.roster[code] || [];
    roster.forEach((sid) => studentIds.add(sid));
    const assignments = classAssignments(code);
    assignmentsTotal += assignments.length;
    roster.forEach((sid) => assignments.forEach((a) => { if (!studentSubmission(code, a.id, sid)) pendingSubmissions++; }));
  });
  const openTickets = allTeacherTickets().filter((t) => t.status === "Pending").length;
  return { students: studentIds.size, assignments: assignmentsTotal, pendingSubmissions, openTickets };
}
function needsAttentionRows(limit = 6) {
  const rows = [];
  myTeacherClassCodes().forEach((code) => {
    const roster = STATE.roster[code] || [];
    classAssignments(code).forEach((a) => {
      roster.forEach((sid) => {
        const sub = studentSubmission(code, a.id, sid);
        if (sub && studentCommentCount(code, a.id, sid) === 0) {
          rows.push({ kind: "submission", code, assignment: a, studentId: sid, date: sub.submittedAt });
        }
      });
    });
  });
  allTeacherTickets()
    .filter((t) => t.status === "Pending")
    .forEach((t) => rows.push({ kind: "ticket", ticket: t, date: t.date }));
  rows.sort((a, b) => new Date(b.date) - new Date(a.date));
  return rows.slice(0, limit);
}
function needsAttentionRow(row) {
  if (row.kind === "ticket") {
    return `
      <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="#/teacher/classes/${escapeHtml(row.ticket.code)}/tickets">
        <div class="grid place-items-center size-10 rounded-xl bg-amber-50 text-amber-700 shrink-0">${icon("chat", "size-4.5")}</div>
        <div class="flex-1 min-w-0"><div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(row.ticket.topic)}</div><div class="text-xs text-slate-400 mt-0.5 truncate">Ticket from ${escapeHtml(row.ticket.studentName)}</div></div>
        <div class="text-xs text-slate-400 shrink-0">${fmtDate(row.date)}</div>
      </button>`;
  }
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="#/teacher/classes/${escapeHtml(row.code)}/assignments">
      <div class="grid place-items-center size-10 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">${icon(KIND_ICON[row.assignment.kind] || "doc", "size-4.5")}</div>
      <div class="flex-1 min-w-0"><div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(row.assignment.title)}</div><div class="text-xs text-slate-400 mt-0.5 truncate">Submitted by ${escapeHtml(studentName(row.studentId))} — needs a comment</div></div>
      <div class="text-xs text-slate-400 shrink-0">${fmtDate(row.date)}</div>
    </button>`;
}
function renderTeacherHome() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
  const s = teacherStats();
  const attention = needsAttentionRows();
  return `
    <div class="relative overflow-hidden rounded-b-[2rem] px-5 pt-8 pb-16">
      <img src="assets/campus.jpg" alt="" class="absolute inset-0 w-full h-full object-cover [mask-image:linear-gradient(to_left,black_45%,transparent_95%)] [-webkit-mask-image:linear-gradient(to_left,black_45%,transparent_95%)]" />
      <div class="relative">
        <div class="bg-white/85 backdrop-blur-sm rounded-2xl p-4 inline-block">
          <div class="text-xs font-semibold tracking-wider text-slate-500">${dateStr}</div>
          <h1 class="font-display text-3xl font-semibold mt-1 text-slate-800">${TEACHER_NAME}</h1>
          <div class="text-slate-600 mt-1">${myTeacherClasses().length} class${myTeacherClasses().length === 1 ? "" : "es"}</div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 mt-6">
      ${statCard("classes", s.students, "Students enrolled", "#/teacher/classes/students")}
      ${statCard("clipboard", s.assignments, "Assignments posted", "#/teacher/classes")}
      ${statCard("clock", s.pendingSubmissions, "Pending submissions")}
      ${statCard("chat", s.openTickets, "Open tickets", "#/teacher/classes")}
    </div>
    <div class="px-4 mt-6">
      <h2 class="font-display text-lg font-semibold text-slate-800 px-1">Needs attention</h2>
      <div class="${LIST} mt-3 mx-0">
        ${attention.length ? attention.map(needsAttentionRow).join("") : `<div class="p-6 text-center text-sm text-slate-400">Nothing needs your attention right now.</div>`}
      </div>
    </div>
    <div class="pb-6"></div>`;
}
function submissionStatusRow(code, assignmentId, studentId, label) {
  const sub = studentSubmission(code, assignmentId, studentId);
  const commentCount = studentCommentCount(code, assignmentId, studentId);
  return `
    <div class="flex items-center gap-3 p-3 rounded-xl border border-slate-100">
      <div class="min-w-0 flex-1">
        <div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(label)}</div>
        <div class="text-xs text-slate-400 truncate">${sub ? `Submitted ${fmtDate(sub.submittedAt)}` : "Not submitted yet"}</div>
      </div>
      ${sub ? pill("Submitted", "success") : pill("Pending", "warning")}
      ${
        sub
          ? `<button class="${BTN_SM} bg-slate-100 text-slate-600 hover:bg-slate-200 shrink-0" data-action="teacher-view-submission" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(assignmentId)}" data-student="${escapeHtml(studentId)}">View</button>
             <button class="${BTN_SM} bg-emerald-50 text-emerald-700 hover:bg-emerald-100 shrink-0" data-action="open-teacher-comment" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(assignmentId)}" data-student="${escapeHtml(studentId)}">Comment${commentCount ? ` (${commentCount})` : ""}</button>`
          : ""
      }
    </div>`;
}
function renderTeacherSegmented(code, active) {
  const tabs = [["assignments", "Assignments"], ["roster", "Roster"], ["tickets", "Tickets"]];
  return `
    <div class="mx-4 mt-4 bg-slate-100 rounded-full p-1 flex gap-1">
      ${tabs.map(([key, label]) => `<button class="flex-1 rounded-full py-2 text-sm font-semibold transition ${active === key ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}" data-action="teacher-tab" data-code="${escapeHtml(code)}" data-tab="${key}">${label}</button>`).join("")}
    </div>`;
}
function renderTeacherTopSegmented(active) {
  const tabs = [["classes", "Classes"], ["students", "My Students"]];
  return `
    <div class="mx-4 mt-4 bg-slate-100 rounded-full p-1 flex gap-1">
      ${tabs.map(([key, label]) => `<button class="flex-1 rounded-full py-2 text-sm font-semibold transition ${active === key ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}" data-action="teacher-top-tab" data-tab="${key}">${label}</button>`).join("")}
    </div>`;
}
function teacherAssignmentRow(code, a) {
  const dl = fmtDeadline(a.deadline);
  const roster = STATE.roster[code] || [];
  const submittedCount = roster.filter((sid) => studentSubmission(code, a.id, sid)).length;
  return `
    <div class="p-4">
      <div class="font-semibold text-slate-800">${escapeHtml(a.title)}</div>
      <div class="flex flex-wrap gap-1.5 mt-2">${pill(KIND_META[a.kind].label, "neutral")}${pill(`${submittedCount}/${roster.length} submitted`, submittedCount === roster.length ? "success" : "warning")}</div>
      <div class="flex items-center gap-1.5 text-xs mt-2 ${dl.overdue ? "text-red-600 font-semibold" : "text-slate-400"}">${icon("clock", "size-3.5")}${dl.text}</div>
      <div class="grid grid-cols-3 gap-2 mt-3">
        <button class="${BTN_SOLID} !px-2 text-xs sm:text-sm" data-action="view-submissions" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">View Submissions</button>
        <button class="${BTN_GHOST} !px-2 text-xs sm:text-sm" data-action="edit-assignment" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">Edit</button>
        <button class="${BTN_GHOST} !px-2 text-xs sm:text-sm text-red-600" data-action="delete-assignment" data-code="${escapeHtml(code)}" data-assignment="${escapeHtml(a.id)}">Delete</button>
      </div>
    </div>`;
}
function teacherRosterRow(code, studentId) {
  const name = studentName(studentId);
  const idNum = studentId === "stu-maria" ? STUDENT.idNumber : (MOCK_STUDENTS.find((s) => s.id === studentId) || {}).idNumber || "";
  const assignments = classAssignments(code);
  const done = assignments.filter((a) => studentSubmission(code, a.id, studentId)).length;
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="view-student-full-info" data-code="${escapeHtml(code)}" data-student="${escapeHtml(studentId)}">
      <div class="grid place-items-center size-11 rounded-full bg-emerald-50 text-emerald-700 font-display font-semibold shrink-0">${escapeHtml(name[0])}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 truncate">${escapeHtml(name)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(idNum)}</div>
      </div>
      ${pill(`${done}/${assignments.length} submitted`, done === assignments.length ? "success" : "neutral")}
      <div class="text-slate-300 size-5 shrink-0">${ICONS.chevronRight}</div>
    </button>`;
}
function teacherClassRow(c) {
  const roster = STATE.roster[c.code] || [];
  return `
    <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="#/teacher/classes/${escapeHtml(c.code)}/assignments">
      <div class="grid place-items-center size-11 rounded-full bg-emerald-50 text-emerald-700 font-display font-semibold shrink-0">${escapeHtml(c.subject[0])}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 truncate">${escapeHtml(c.subject)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(c.code)} · ${escapeHtml(c.schedule)}</div>
      </div>
      ${pill(`${roster.length} student${roster.length === 1 ? "" : "s"}`, "neutral")}
      <div class="text-slate-300 size-5 shrink-0">${ICONS.chevronRight}</div>
    </button>`;
}
function myStudentsRow(studentId, codes) {
  const name = studentName(studentId);
  const idNum = studentId === "stu-maria" ? STUDENT.idNumber : (MOCK_STUDENTS.find((s) => s.id === studentId) || {}).idNumber || "";
  const subjects = codes.map((c) => findClass(c)?.subject).filter(Boolean).join(", ");
  return `
    <div class="flex items-center gap-3 p-4">
      <div class="grid place-items-center size-11 rounded-full bg-emerald-50 text-emerald-700 font-display font-semibold shrink-0">${escapeHtml(name[0])}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 truncate">${escapeHtml(name)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(idNum)} · ${escapeHtml(subjects)}</div>
      </div>
    </div>`;
}
function renderTeacherClasses(tab) {
  const q = ui.teacherStudentSearch || "";
  let body;
  if (tab === "students") {
    const byStudent = {};
    myTeacherClassCodes().forEach((code) => {
      (STATE.roster[code] || []).forEach((sid) => {
        byStudent[sid] = byStudent[sid] || [];
        byStudent[sid].push(code);
      });
    });
    let ids = Object.keys(byStudent);
    if (q.trim()) ids = ids.filter((sid) => studentName(sid).toLowerCase().includes(q.trim().toLowerCase()));
    body = `
      <div class="px-4 mt-4">
        <input id="teacherStudentSearchInput" class="${INPUT}" data-role="teacher-student-search" placeholder="Search students..." autocomplete="off" value="${escapeHtml(q)}" />
        <button class="${BTN_GHOST} mt-2" data-action="clear-teacher-student-search">Clear</button>
      </div>
      <div class="${LIST} mt-4">${ids.length ? ids.map((sid) => myStudentsRow(sid, byStudent[sid])).join("") : `<div class="p-6 text-center text-sm text-slate-400">No students match.</div>`}</div>`;
  } else {
    const classes = myTeacherClasses();
    body = `
      <div class="px-4 mt-4"><button class="${BTN_SOFT}" data-action="new-class">${icon("plus", "size-4")} Create Class</button></div>
      <div class="${LIST} mt-4">${classes.length ? classes.map(teacherClassRow).join("") : `<div class="p-6 text-center text-sm text-slate-400">No classes yet — create one to get started.</div>`}</div>`;
  }
  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">My Class</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Manage the classes you teach and the students in them.</p>
    </div>
    ${renderTeacherTopSegmented(tab === "students" ? "students" : "classes")}
    ${body}
    <div class="pb-6"></div>`;
}
function teacherTicketRow(t) {
  const canDecide = t.status === "Pending";
  return `
    <div class="p-4">
      <div class="flex items-center justify-between gap-2">
        <span class="font-semibold text-slate-800 text-sm">Ticket #${t.number} · ${escapeHtml(t.studentName)}</span>
        ${pill(t.status, t.status === "Pending" ? "warning" : t.status === "Denied" || t.status === "Closed" ? "neutral" : "success")}
      </div>
      <div class="text-sm font-semibold text-slate-700 mt-1.5">${escapeHtml(t.topic)}</div>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">${escapeHtml(t.question)}</p>
      <div class="text-xs text-slate-400 mt-2">${fmtDate(t.date)}</div>
      ${
        canDecide
          ? `<div class="grid grid-cols-2 gap-2 mt-3">
              <button class="${BTN_SM} bg-red-50 text-red-600 hover:bg-red-100" data-action="deny-ticket" data-code="${escapeHtml(t.code)}" data-id="${escapeHtml(t.id)}" data-own="${t.own}">Deny</button>
              <button class="${BTN_SM} bg-emerald-600 text-white hover:bg-emerald-700" data-action="approve-ticket" data-code="${escapeHtml(t.code)}" data-id="${escapeHtml(t.id)}" data-own="${t.own}">Approve</button>
            </div>`
          : t.status === "Approved"
            ? `<button class="${BTN_SM} bg-slate-100 text-slate-600 hover:bg-slate-200 mt-3" data-action="open-ticket-chat" data-code="${escapeHtml(t.code)}" data-id="${escapeHtml(t.id)}" data-own="${t.own}">${icon("chat", "size-3.5")} Open Chat</button>`
            : ""
      }
    </div>`;
}
function renderTeacherClassDetail(code, tab) {
  const cls = findClass(code);
  if (!cls) return `<div class="p-6 text-center text-sm text-slate-400">Class not found.</div>`;
  const body =
    tab === "roster"
      ? (() => {
          const q = ui.teacherRosterSearch || "";
          let ids = STATE.roster[code] || [];
          if (q.trim()) ids = ids.filter((sid) => studentName(sid).toLowerCase().includes(q.trim().toLowerCase()));
          return `
            <div class="px-4 mt-4">
              <input id="teacherRosterSearchInput" class="${INPUT}" data-role="teacher-roster-search" placeholder="Search roster..." autocomplete="off" value="${escapeHtml(q)}" />
              <button class="${BTN_GHOST} mt-2" data-action="clear-teacher-roster-search">Clear</button>
            </div>
            <div class="${LIST} mt-4">${ids.length ? ids.map((sid) => teacherRosterRow(code, sid)).join("") : `<div class="p-6 text-center text-sm text-slate-400">No students match.</div>`}</div>`;
        })()
      : tab === "tickets"
        ? (() => {
            const tickets = allTeacherTickets(code);
            return tickets.length
              ? `<div class="${LIST} mt-4">${tickets.map(teacherTicketRow).join("")}</div>`
              : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.chat}</div><p class="text-sm">No tickets yet.</p></div>`;
          })()
        : `
        <div class="px-4 mt-4"><button class="${BTN_SOFT}" data-action="new-assignment" data-code="${escapeHtml(code)}">${icon("plus", "size-4")} New Assignment</button></div>
        <div class="${LIST} mt-4">${classAssignments(code).map((a) => teacherAssignmentRow(code, a)).join("")}</div>`;
  return `
    <div class="px-4 pt-5">
      <h2 class="font-display text-xl font-semibold text-slate-800">${escapeHtml(cls.subject)}</h2>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">${escapeHtml(code)} · ${escapeHtml(cls.schedule)}</p>
    </div>
    ${renderTeacherSegmented(code, tab)}
    ${body}
    <div class="pb-6"></div>`;
}
function renderTeacherProfile() {
  const classes = myTeacherClasses();
  const infoRows = [
    ["Classes taught", classes.length ? classes.map((c) => `${c.subject} (${c.code})`).join(", ") : "None yet"],
    ["Department", STUDENT.department],
  ];
  const avatar = STATE.avatarDataUrl ? `<img src="${STATE.avatarDataUrl}" class="w-full h-full object-cover" alt="Profile picture" />` : `<span class="font-display font-semibold text-xl">${initials(TEACHER_NAME)}</span>`;
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">My Account</h1>
      <div class="flex items-center gap-4 mt-5">
        <div class="relative shrink-0">
          <div class="grid place-items-center size-20 rounded-full bg-emerald-600 text-white ring-4 ring-emerald-50 overflow-hidden">${avatar}</div>
          <button class="absolute -bottom-1 -right-1 grid place-items-center size-8 rounded-full bg-white text-emerald-600 shadow-md ring-2 ring-slate-50 transition hover:bg-emerald-50 active:scale-90" data-action="edit-avatar" aria-label="Change profile picture">${icon("camera", "size-3.5")}</button>
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-display font-semibold text-lg text-slate-800">${escapeHtml(TEACHER_NAME)}</div>
          <div class="text-xs font-semibold text-slate-400">Faculty</div>
        </div>
      </div>
      <div class="${LIST} mt-6 mx-0">
        ${infoRows.map(([label, value]) => `<div class="flex items-center justify-between px-4 py-3.5"><span class="text-sm text-slate-500 font-medium">${label}</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(value)}</span></div>`).join("")}
      </div>
      <div class="${LIST} mt-4 mx-0 md:hidden">
        ${NAV_SECONDARY.map(
          (it) => `
          <button class="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="nav" data-hash="${it.hash}">
            <div class="size-5 text-slate-400 shrink-0">${ICONS[it.i]}</div>
            <span class="flex-1 text-sm font-semibold text-slate-700">${it.label}</span>
            <div class="text-slate-300 size-5 shrink-0">${ICONS.chevronRight}</div>
          </button>`
        ).join("")}
      </div>
      <button class="${BTN_DANGER} w-full mt-6" data-action="sign-out">${icon("signout", "size-4")} Sign out</button>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Admin ---------------- */
const ACCOUNT_STATUS_TONE = { Approved: "success", Pending: "warning", Denied: "danger" };
function adminStats() {
  const accounts = STATE.teacherAccounts;
  return {
    teachers: accounts.filter((a) => a.status === "Approved").length,
    pending: accounts.filter((a) => a.status === "Pending").length,
    studentsVerified: new Set(myTeacherClassCodes().flatMap((code) => STATE.roster[code] || [])).size,
  };
}
function adminActivityRow(entry) {
  return `
    <div class="flex items-center gap-3 p-4">
      <div class="grid place-items-center size-10 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">${icon("users", "size-4.5")}</div>
      <div class="flex-1 min-w-0">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(entry.text)}</div>
      </div>
      <div class="text-xs text-slate-400 shrink-0">${fmtDate(entry.date)}</div>
    </div>`;
}
function renderAdminHome() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
  const s = adminStats();
  const activity = STATE.adminActivity.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);
  return `
    <div class="relative overflow-hidden rounded-b-[2rem] px-5 pt-8 pb-16">
      <img src="assets/campus.jpg" alt="" class="absolute inset-0 w-full h-full object-cover [mask-image:linear-gradient(to_left,black_45%,transparent_95%)] [-webkit-mask-image:linear-gradient(to_left,black_45%,transparent_95%)]" />
      <div class="relative">
        <div class="bg-white/85 backdrop-blur-sm rounded-2xl p-4 inline-block">
          <div class="text-xs font-semibold tracking-wider text-slate-500">${dateStr}</div>
          <h1 class="font-display text-3xl font-semibold mt-1 text-slate-800">${escapeHtml(ADMIN_NAME)}</h1>
          <div class="text-slate-600 mt-1">Saint Joseph College of Sindangan Inc.</div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-3 gap-3 px-4 mt-6">
      ${statCard("users", s.teachers, "Teachers/Instructors", "#/admin/users")}
      ${statCard("clock", s.pending, "Pending Accounts", "#/admin/users")}
      ${statCard("check", s.studentsVerified, "Student Verified")}
    </div>
    <div class="px-4 mt-6">
      <h2 class="font-display text-lg font-semibold text-slate-800 px-1">Recent Activity</h2>
      <div class="${LIST} mt-3 mx-0">
        ${activity.length ? activity.map(adminActivityRow).join("") : `<div class="p-6 text-center text-sm text-slate-400">No activity yet.</div>`}
      </div>
    </div>
    <div class="pb-6"></div>`;
}
function teacherAccountRow(t) {
  return `
    <tr class="hover:bg-slate-50 transition cursor-pointer active:scale-[0.99]" data-action="open-teacher-account" data-id="${escapeHtml(t.id)}">
      <td class="px-4 py-3.5 text-sm font-semibold text-slate-800 whitespace-nowrap">${escapeHtml(t.name)}</td>
      <td class="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">${escapeHtml(t.department)}</td>
      <td class="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">${escapeHtml(t.facultyId)}</td>
      <td class="px-4 py-3.5 text-sm text-slate-500 whitespace-nowrap">${escapeHtml(t.email)}</td>
      <td class="px-4 py-3.5 whitespace-nowrap">${pill(t.status, ACCOUNT_STATUS_TONE[t.status] || "neutral")}</td>
    </tr>`;
}
function renderAdminUsers() {
  const q = ui.adminUserSearch;
  const sortFilter = ui.adminUserSort || "All";
  const rows = STATE.teacherAccounts.filter((t) => {
    if (q.name && !t.name.toLowerCase().includes(q.name.trim().toLowerCase())) return false;
    if (q.department && !t.department.toLowerCase().includes(q.department.trim().toLowerCase())) return false;
    if (q.facultyId && !t.facultyId.toLowerCase().includes(q.facultyId.trim().toLowerCase())) return false;
    if (sortFilter !== "All" && t.status !== sortFilter) return false;
    return true;
  });
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">User Management</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Search and manage teacher/instructor accounts.</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
        <input id="adminSearchNameInput" class="${INPUT}" data-role="admin-search-name" placeholder="Search name..." autocomplete="off" value="${escapeHtml(q.name)}" />
        <input id="adminSearchDepartmentInput" class="${INPUT}" data-role="admin-search-department" placeholder="Search department..." autocomplete="off" value="${escapeHtml(q.department)}" />
        <input id="adminSearchFacultyIdInput" class="${INPUT}" data-role="admin-search-facultyid" placeholder="Search faculty ID..." autocomplete="off" value="${escapeHtml(q.facultyId)}" />
      </div>
      <div class="flex items-center justify-between gap-2 mt-3 flex-wrap">
        <button class="${BTN_GHOST}" data-action="clear-admin-search">Clear</button>
        <div class="flex gap-1 bg-slate-100 rounded-full p-1">
          ${["All", "Pending", "Approved", "Denied"].map((s) => `<button class="rounded-full px-3 py-1.5 text-xs font-semibold transition ${sortFilter === s ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}" data-action="sort-admin-users" data-sort="${s}">${s}</button>`).join("")}
        </div>
      </div>
    </div>
    <div class="px-4 mt-4">
      <div class="bg-white rounded-2xl shadow-sm shadow-slate-200/60 overflow-x-auto">
        ${
          rows.length
            ? `<table class="w-full text-left border-collapse">
                <thead><tr class="border-b border-slate-100">
                  <th class="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Name</th>
                  <th class="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Department</th>
                  <th class="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Faculty ID</th>
                  <th class="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Email</th>
                  <th class="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Status</th>
                </tr></thead>
                <tbody class="divide-y divide-slate-100">${rows.map(teacherAccountRow).join("")}</tbody>
              </table>`
            : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.users}</div><p class="text-sm">No accounts match your search.</p></div>`
        }
      </div>
    </div>
    <div class="pb-6"></div>`;
}
function departmentCard(d) {
  return `
    <div class="bg-white rounded-2xl shadow-sm shadow-slate-200/60 overflow-hidden">
      <img src="${escapeHtml(d.imageUrl)}" alt="" class="w-full h-32 object-cover" />
      <div class="p-3">
        <div class="font-semibold text-slate-800 text-sm truncate">${escapeHtml(d.department)}</div>
        <div class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(d.course)}</div>
        ${d.major ? `<div class="text-xs text-slate-400 truncate">Major: ${escapeHtml(d.major)}</div>` : ""}
      </div>
    </div>`;
}
function renderAdminDepartments() {
  const depts = STATE.departments;
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">Department / Course</h1>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Manage the college's departments and courses.</p>
      <button class="${BTN_SOLID} mt-4" data-action="new-department">${icon("plus", "size-4")} Add Department/Course</button>
    </div>
    <div class="px-4 mt-5">
      ${
        depts.length
          ? `<div class="grid grid-cols-2 gap-4">${depts.map(departmentCard).join("")}</div>`
          : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.building}</div><p class="text-sm">No departments yet.</p></div>`
      }
    </div>
    <div class="pb-6"></div>`;
}
function renderAdminProfile() {
  const avatar = STATE.avatarDataUrl ? `<img src="${STATE.avatarDataUrl}" class="w-full h-full object-cover" alt="Profile picture" />` : `<span class="font-display font-semibold text-xl">${initials(ADMIN_NAME)}</span>`;
  return `
    <div class="px-4 pt-6">
      <h1 class="font-display text-2xl font-semibold text-slate-800">My Account</h1>
      <div class="flex items-center gap-4 mt-5">
        <div class="relative shrink-0">
          <div class="grid place-items-center size-20 rounded-full bg-emerald-600 text-white ring-4 ring-emerald-50 overflow-hidden">${avatar}</div>
          <button class="absolute -bottom-1 -right-1 grid place-items-center size-8 rounded-full bg-white text-emerald-600 shadow-md ring-2 ring-slate-50 transition hover:bg-emerald-50 active:scale-90" data-action="edit-avatar" aria-label="Change profile picture">${icon("camera", "size-3.5")}</button>
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-display font-semibold text-lg text-slate-800">${escapeHtml(ADMIN_NAME)}</div>
          <div class="text-xs font-semibold text-slate-400">Role: Admin</div>
        </div>
      </div>
      <div class="${LIST} mt-6 mx-0">
        <button class="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-slate-50 transition active:scale-[0.99]" data-action="change-password">
          <span class="text-sm font-semibold text-slate-700">Change password</span>
          <div class="text-slate-300 size-5 shrink-0">${ICONS.chevronRight}</div>
        </button>
      </div>
      <button class="${BTN_DANGER} w-full mt-6" data-action="sign-out">${icon("signout", "size-4")} Sign out</button>
    </div>
    <div class="pb-6"></div>`;
}

/* ---------------- Verifier (Certificate of Matriculation scanner) ---------------- */
const VERIFIER_FIELD_ORDER = ["idNumber", "fullName", "course", "yearLevel", "schoolYear", "department"];
const VERIFIER_FIELD_LABELS = { idNumber: "ID Number", fullName: "Full Name", course: "Course", yearLevel: "Year Level", schoolYear: "School Year", department: "Department" };
// Boundary = start of the next known label on the same OCR line, so a free-text
// capture (name/course/department) stops there instead of swallowing it — real
// Certificates of Registration/Matriculation lay ID/Name/Course and Year
// Level/School Year/Type/Department out in columns that Tesseract often reads
// back as one long line per row.
const VERIFIER_LABEL_BOUNDARY = "(?:ID\\s*(?:No\\.?|Number)|Student\\s*No\\.?|Full\\s*Name|Course|Program|Major|Year\\s*Level|Yr\\.?\\s*Level|School\\s*Year|S\\.?Y\\.?|Type|Gender|Semester|Department|College)\\s*:";
const VERIFIER_FIELD_PATTERNS = {
  idNumber: { labeled: /(?:id\s*(?:no\.?|number)|student\s*no\.?)\s*:\s*([0-9]{3,5}\s*-\s*[0-9]{3,5})/i, bare: /\b(20\d{2}\s*-\s*\d{3,5})\b/ },
  fullName: { labeled: new RegExp(`(?:full\\s*name)\\s*:\\s*([A-Za-z.,'\\- ]+?)(?=\\s*${VERIFIER_LABEL_BOUNDARY}|\\s*$)`, "i"), bare: null },
  course: { labeled: new RegExp(`(?:course|program)\\s*:\\s*([A-Za-z0-9 .\\-]+?)(?=\\s*${VERIFIER_LABEL_BOUNDARY}|\\s*$)`, "i"), bare: null },
  yearLevel: { labeled: /(?:year\s*level|yr\.?\s*level)\s*:\s*([1-5]|(?:1st|2nd|3rd|4th|5th)\s*Year)\b/i, bare: /\b((?:1st|2nd|3rd|4th|5th)\s*Year)\b/i },
  schoolYear: { labeled: /(?:school\s*year|s\.?y\.?)\s*:\s*((?:19|20)\d{2}\s*[-–]\s*(?:19|20)\d{2})/i, bare: /\b((?:19|20)\d{2}\s*[-–]\s*(?:19|20)\d{2})\b/ },
  department: { labeled: new RegExp(`(?:department)\\s*:\\s*(College of [A-Za-z &]+?|[A-Za-z &]+?)(?=\\s*${VERIFIER_LABEL_BOUNDARY}|\\s*$)`, "i"), bare: /\b(College of [A-Za-z &]{3,50})\b/i },
};
const YEAR_LEVEL_WORDS = { 1: "1st", 2: "2nd", 3: "3rd", 4: "4th", 5: "5th" };
function normalizeYearLevel(v) {
  const m = v.trim().match(/^([1-5])$/);
  return m ? `${YEAR_LEVEL_WORDS[m[1]]} Year` : v.trim();
}
const VERIFIER_FIELD_VALIDATORS = {
  idNumber: (v) => /^\d{3,5}-\d{3,5}$/.test(v),
  fullName: (v) => /^[A-Za-z][A-Za-z.,'\- ]{3,59}$/.test(v) && v.trim().split(/\s+/).length >= 2,
  course: (v) => /^[A-Za-z][A-Za-z0-9 .\-]{1,79}$/.test(v),
  yearLevel: (v) => /^(1st|2nd|3rd|4th|5th)\s*Year$/i.test(v),
  schoolYear: (v) => /^(19|20)\d{2}\s*[-–]\s*(19|20)\d{2}$/.test(v),
  department: (v) => v.trim().length >= 4 && /^[A-Za-z][A-Za-z &]{3,59}$/.test(v.trim()),
};
let verifierStream = null;
let verifierWorker = null;
let verifierScanInterval = null;
let verifierCameraOpen = false;
let verifierScanning = false;
let verifierResult = null;
let verifierStatus = null;
let teacherPhotoStream = null;
let teacherPhotoCameraOpen = false;
async function handleOpenTeacherPhotoCamera() {
  try {
    teacherPhotoStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
  } catch (e) {
    return showToast("Camera access denied or unavailable.");
  }
  teacherPhotoCameraOpen = true;
  ui.teacherIdPhotoPreview = null;
  pendingFileContext = null;
  render();
}
function handleCloseTeacherPhotoCamera() {
  if (teacherPhotoStream) {
    teacherPhotoStream.getTracks().forEach((t) => t.stop());
    teacherPhotoStream = null;
  }
  teacherPhotoCameraOpen = false;
  render();
}
function handleCaptureTeacherPhoto() {
  const video = document.getElementById("teacherPhotoVideo");
  if (!video || video.readyState < 2) return;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const file = new File([blob], `faculty-id-photo-${Date.now()}.jpg`, { type: "image/jpeg" });
    handleCloseTeacherPhotoCamera();
    pendingFileContext = { type: "teacher-id-photo" };
    handleFileChosen(file);
  }, "image/jpeg", 0.9);
}

function extractVerifierFields(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const whole = lines.join(" ");
  const pick = (field) => {
    const pat = VERIFIER_FIELD_PATTERNS[field];
    for (const line of lines) {
      const m = line.match(pat.labeled);
      if (m) return m[1].trim();
    }
    if (pat.bare) {
      const m = whole.match(pat.bare);
      if (m) return m[1].trim();
    }
    return "";
  };
  const raw = {};
  VERIFIER_FIELD_ORDER.forEach((f) => (raw[f] = pick(f)));
  raw.idNumber = raw.idNumber.replace(/\s*-\s*/g, "-");
  raw.schoolYear = raw.schoolYear.replace(/\s*-\s*/g, "-").replace(/\s+.*$/, "");
  raw.yearLevel = normalizeYearLevel(raw.yearLevel);
  raw.fullName = raw.fullName.replace(/\s{2,}/g, " ").trim();
  raw.course = raw.course.replace(/\s{2,}/g, " ").trim();
  raw.department = raw.department.replace(/\s{2,}/g, " ").trim();
  return raw;
}
async function handleOpenCamera() {
  try {
    verifierStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch (e) {
    return showToast("Camera access denied or unavailable.");
  }
  verifierCameraOpen = true;
  render();
}
function handleCloseCamera() {
  handleStopLiveScan();
  if (verifierStream) {
    verifierStream.getTracks().forEach((t) => t.stop());
    verifierStream = null;
  }
  verifierCameraOpen = false;
  verifierResult = null;
  verifierStatus = null;
  render();
}
async function handleStartLiveScan() {
  if (!verifierCameraOpen || verifierScanning) return;
  if (!verifierWorker) {
    try {
      verifierWorker = await Tesseract.createWorker("eng");
    } catch (e) {
      return showToast("Couldn't load the OCR engine — check your connection.");
    }
  }
  verifierScanning = true;
  render();
  runVerifierScanCycle();
  verifierScanInterval = setInterval(runVerifierScanCycle, 2000);
}
function handleStopLiveScan() {
  if (verifierScanInterval) {
    clearInterval(verifierScanInterval);
    verifierScanInterval = null;
  }
  verifierScanning = false;
  render();
}
async function runVerifierScanCycle() {
  if (!verifierStream || !verifierWorker) return;
  const video = document.getElementById("verifierVideo");
  if (!video || video.readyState < 2) return;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
  let text = "";
  try {
    const result = await verifierWorker.recognize(canvas);
    text = result.data.text || "";
  } catch (e) {
    return;
  }
  processVerifierScanText(text);
}
function processVerifierScanText(text) {
  const extracted = extractVerifierFields(text);
  const fields = {};
  VERIFIER_FIELD_ORDER.forEach((f) => {
    fields[f] = { value: extracted[f], verified: extracted[f] ? VERIFIER_FIELD_VALIDATORS[f](extracted[f]) : false };
  });
  verifierResult = fields;
  let account = STATE.pendingAccounts.find((a) => a.idNumber === extracted.idNumber);
  if (!account && extracted.fullName) {
    const nameNorm = extracted.fullName.toLowerCase();
    const signedUp = (STATE.accounts || []).find((a) => a.role === "student" && a.name.toLowerCase() === nameNorm);
    const alreadyOnRoster = STATE.pendingAccounts.some((p) => p.fullName.toLowerCase() === nameNorm);
    if (signedUp && !alreadyOnRoster) {
      account = { idNumber: extracted.idNumber, fullName: extracted.fullName, course: "", yearLevel: "", schoolYear: "", department: "", verified: false };
      STATE.pendingAccounts.push(account);
    }
  }
  const allVerified = VERIFIER_FIELD_ORDER.every((f) => fields[f].verified);
  if (!account) {
    verifierStatus = { type: "invalid", message: "Invalid/Not Exist Account. Rescan if you already sign up, if not please create an account." };
  } else if (allVerified) {
    account.verified = true;
    account.verifiedAt = new Date().toISOString();
    account.course = extracted.course;
    account.yearLevel = extracted.yearLevel;
    account.schoolYear = extracted.schoolYear;
    account.department = extracted.department;
    save();
    verifierStatus = { type: "success", message: "Your Account has be Verified you can now login" };
  } else {
    const okCount = VERIFIER_FIELD_ORDER.filter((f) => fields[f].verified).length;
    verifierStatus = { type: "partial", message: `${okCount}/6 fields verified — keep the certificate steady and rescan.` };
  }
  render();
}
function verifierFieldRow(field) {
  const r = verifierResult ? verifierResult[field] : null;
  return `
    <div class="flex items-center justify-between px-4 py-3.5">
      <div class="min-w-0">
        <div class="text-xs font-semibold text-slate-400">${VERIFIER_FIELD_LABELS[field]}</div>
        <div class="text-sm font-semibold text-slate-800 truncate mt-0.5">${r && r.value ? escapeHtml(r.value) : "—"}</div>
      </div>
      ${r ? pill(r.verified ? "Verified" : "Pending", r.verified ? "success" : "warning") : pill("Pending", "neutral")}
    </div>`;
}
function renderVerifierPage() {
  const status = verifierStatus;
  const statusBanner = status
    ? `<div class="rounded-2xl p-4 ${status.type === "success" ? "bg-emerald-50" : status.type === "invalid" ? "bg-red-50" : "bg-amber-50"}">
        ${
          status.type === "success"
            ? `<p class="text-sm font-semibold text-emerald-800">Your Account has be Verified you can now login</p><p class="text-sm text-emerald-700 mt-1">✅ Verified — all required fields captured</p>`
            : status.type === "invalid"
              ? `<p class="text-sm font-semibold text-red-700">${escapeHtml(status.message)}</p>`
              : `<p class="text-sm font-semibold text-amber-800">${escapeHtml(status.message)}</p>`
        }
      </div>`
    : "";
  return `
    <div class="w-full h-full overflow-y-auto no-scrollbar bg-slate-50">
      <div class="flex items-center justify-end px-4 pt-4">
        <button class="${BTN_GHOST} !py-2 !px-3 text-xs" data-action="sign-out">${icon("signout", "size-4")} Sign out</button>
      </div>
      <div class="text-center px-4 mt-1">
        <h1 class="font-display text-2xl sm:text-3xl font-semibold text-slate-800">Certificate of Matriculation Scanner To Verify Account</h1>
        <p class="text-sm text-slate-400 mt-1">Live camera scan &amp; field verification</p>
      </div>
      <div class="max-w-6xl mx-auto px-4 mt-6 flex flex-col lg:flex-row gap-6 items-start">
        <div class="w-full lg:flex-1">
          <div class="relative w-full aspect-video rounded-2xl bg-slate-900 overflow-hidden shadow-sm shadow-slate-200/60">
            <video id="verifierVideo" class="w-full h-full object-cover ${verifierCameraOpen ? "" : "hidden"}" muted playsinline></video>
            ${
              !verifierCameraOpen
                ? `<div class="absolute inset-0 grid place-items-center text-slate-500"><div class="text-center"><div class="size-10 mx-auto mb-2 opacity-60">${icon("camera", "size-10")}</div><p class="text-sm">Camera is off</p></div></div>`
                : ""
            }
            ${verifierScanning ? `<div class="absolute top-3 right-3 flex items-center gap-1.5 bg-red-600/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full"><span class="size-1.5 rounded-full bg-white animate-pulse"></span>Scanning</div>` : ""}
          </div>
          <div class="grid grid-cols-2 gap-2 mt-4">
            <button class="${BTN_SOLID}" data-action="open-camera" ${verifierCameraOpen ? "disabled" : ""}>${icon("camera", "size-4")} Open Camera</button>
            <button class="${BTN_GHOST}" data-action="close-camera" ${verifierCameraOpen ? "" : "disabled"}>Close Camera</button>
            <button class="${BTN_SOLID}" data-action="start-live-scan" ${verifierCameraOpen && !verifierScanning ? "" : "disabled"}>${icon("search", "size-4")} Start Live Scan</button>
            <button class="${BTN_GHOST}" data-action="stop-live-scan" ${verifierScanning ? "" : "disabled"}>Stop Live Scan</button>
          </div>
        </div>
        <div class="w-full lg:w-96 lg:shrink-0">
          ${statusBanner}
          <div class="${LIST} ${status ? "mt-4" : ""} mx-0">${VERIFIER_FIELD_ORDER.map(verifierFieldRow).join("")}</div>
        </div>
      </div>
      <div class="pb-10"></div>
    </div>`;
}
function afterRenderVerifierPage() {
  const video = document.getElementById("verifierVideo");
  if (video && verifierStream && video.srcObject !== verifierStream) {
    video.srcObject = verifierStream;
    video.play().catch(() => {});
  }
}

/* ---------------- Modal (bottom sheet) ---------------- */
function sheet(inner) {
  return `<div class="fixed inset-0 bg-slate-900/40 flex items-end justify-center z-50 animate-fadein" id="modalOverlay"><div class="w-full max-w-md bg-white rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] max-h-[88vh] overflow-y-auto no-scrollbar animate-slideup">${inner}</div></div>`;
}
function fullSheet(title, inner) {
  return `<div class="fixed inset-0 bg-slate-900/40 flex items-end sm:items-center justify-center z-50 animate-fadein" id="modalOverlay">
    <div class="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl max-h-[95vh] sm:max-h-[85vh] flex flex-col overflow-hidden animate-slideup">
      <div class="flex items-center justify-between gap-3 p-5 pb-3 shrink-0 border-b border-slate-100">
        <div class="font-display font-semibold text-lg text-slate-800">${title}</div>
        <button class="grid place-items-center size-9 rounded-full text-slate-400 hover:bg-slate-100 transition active:scale-90" data-action="close-modal" aria-label="Close">${icon("close", "size-4.5")}</button>
      </div>
      <div class="p-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] overflow-y-auto no-scrollbar">${inner}</div>
    </div>
  </div>`;
}
function drawer(title, inner) {
  return `<div class="fixed inset-0 bg-slate-900/40 z-50 animate-fadein" id="modalOverlay">
    <div class="fixed right-0 top-0 h-full w-full sm:max-w-sm bg-white shadow-2xl flex flex-col animate-drawer-in">
      <div class="flex items-center justify-between gap-3 p-5 pb-3 shrink-0 border-b border-slate-100">
        <div class="font-display font-semibold text-lg text-slate-800">${title}</div>
        <button class="grid place-items-center size-9 rounded-full text-slate-400 hover:bg-slate-100 transition active:scale-90" data-action="close-modal" aria-label="Close">${icon("close", "size-4.5")}</button>
      </div>
      <div class="p-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] overflow-y-auto no-scrollbar flex-1">${inner}</div>
    </div>
  </div>`;
}
function sheet2(inner) {
  return `<div class="fixed inset-0 bg-slate-900/40 flex items-end justify-center z-[60] animate-fadein" id="modalOverlay2"><div class="w-full max-w-md bg-white rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] max-h-[88vh] overflow-y-auto no-scrollbar animate-slideup">${inner}</div></div>`;
}
function drawer2(title, inner) {
  return `<div class="fixed inset-0 bg-slate-900/40 z-[60] animate-fadein" id="modalOverlay2">
    <div class="fixed right-0 top-0 h-full w-full sm:max-w-sm bg-white shadow-2xl flex flex-col animate-drawer-in">
      <div class="flex items-center justify-between gap-3 p-5 pb-3 shrink-0 border-b border-slate-100">
        <div class="font-display font-semibold text-lg text-slate-800">${title}</div>
        <button class="grid place-items-center size-9 rounded-full text-slate-400 hover:bg-slate-100 transition active:scale-90" data-action="close-modal2" aria-label="Close">${icon("close", "size-4.5")}</button>
      </div>
      <div class="p-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] overflow-y-auto no-scrollbar flex-1">${inner}</div>
    </div>
  </div>`;
}
function renderModal2() {
  const m = ui.modal2;
  if (!m) return "";
  if (m.type === "teacherActivityLog") {
    const t = STATE.teacherAccounts.find((a) => a.id === m.id);
    if (!t) return "";
    const log = (t.activityLog || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    return drawer2(
      `Activity — ${escapeHtml(t.name)}`,
      `<div class="flex flex-col gap-3">${
        log.length
          ? log
              .map(
                (e) => `
          <div class="bg-slate-50 rounded-xl p-3">
            <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(e.text)}</p>
            <div class="text-xs text-slate-400 mt-2">${fmtDate(e.date)}</div>
          </div>`
              )
              .join("")
          : `<p class="text-sm text-slate-400">No activity yet.</p>`
      }</div>`
    );
  }
  if (m.type === "resetTeacherPassword") {
    const t = STATE.teacherAccounts.find((a) => a.id === m.id);
    if (!t) return "";
    const err = m.errors || {};
    return sheet2(`
      <div class="font-display font-semibold text-lg text-slate-800">Reset password — ${escapeHtml(t.name)}</div>
      <p class="text-sm text-slate-500 mt-1 leading-relaxed">Confirm your admin password to authorize this reset.</p>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="resetCurrentPasswordInput">Current password</label>
      <input id="resetCurrentPasswordInput" type="password" class="${INPUT}" placeholder="••••••••" autocomplete="current-password" />
      ${err.current ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.current)}</p>` : ""}
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="resetNewPasswordInput">New password</label>
      <input id="resetNewPasswordInput" type="password" class="${INPUT}" placeholder="••••••••" autocomplete="new-password" />
      ${err.next ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.next)}</p>` : ""}
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="resetConfirmPasswordInput">Confirm password</label>
      <input id="resetConfirmPasswordInput" type="password" class="${INPUT}" placeholder="••••••••" autocomplete="new-password" />
      ${err.confirm ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.confirm)}</p>` : ""}
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal2">Close</button><button class="${BTN_SOLID} flex-1" data-action="save-reset-teacher-password" data-id="${escapeHtml(t.id)}">Reset</button></div>`);
  }
  return "";
}
function renderModal() {
  const m = ui.modal;
  if (!m) return "";
  const okIcon = `<div class="grid place-items-center size-12 rounded-full bg-emerald-50 text-emerald-600 mb-3">${icon("check", "size-6")}</div>`;
  if (m.type === "assignmentDetails") {
    const a = m.assignment;
    const dl = fmtDeadline(a.deadline);
    const overdue = dl.overdue && !m.submission;
    return fullSheet(
      "Assignment details",
      `
      <div class="font-display font-semibold text-xl text-slate-800">${escapeHtml(a.title)}</div>
      <div class="flex flex-wrap gap-1.5 mt-2">${pill(KIND_META[a.kind].label, "neutral")}${m.submission ? pill("Submitted", "success", "check") : overdue ? pill("Overdue", "danger") : pill("Open", "warning")}</div>
      <div class="flex items-center gap-1.5 text-xs mt-3 ${overdue ? "text-red-600 font-semibold" : "text-slate-400"}">${icon("clock", "size-3.5")}${dl.text}</div>
      <p class="text-sm text-slate-600 mt-4 leading-relaxed">${escapeHtml(a.description)}</p>
      ${
        a.fileName
          ? `<div class="mt-4 bg-emerald-50 rounded-xl p-3 flex items-center gap-3">
              <div class="grid place-items-center size-10 rounded-xl bg-white text-slate-500 shrink-0">${icon("doc", "size-5")}</div>
              <div class="min-w-0 flex-1"><div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(a.fileName)}</div><div class="text-xs text-slate-400">Reference file from your teacher</div></div>
              <button class="${BTN_SM} bg-white border border-slate-200 text-slate-600 hover:bg-slate-100" data-action="view-assignment-reference-file" data-url="${escapeHtml(a.fileUrl || "")}" data-kind="${escapeHtml(a.kind)}">Open file</button>
            </div>`
          : ""
      }
      ${
        m.submission
          ? `<div class="mt-3 bg-slate-50 rounded-xl p-3 flex items-center gap-3">
              <div class="grid place-items-center size-10 rounded-xl bg-white text-slate-500 shrink-0">${icon(KIND_ICON[a.kind] || "doc", "size-5")}</div>
              <div class="min-w-0 flex-1"><div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(m.submission.fileName)}</div><div class="text-xs text-slate-400">Submitted ${fmtDate(m.submission.submittedAt)}</div></div>
              <button class="${BTN_SM} bg-white border border-slate-200 text-slate-600 hover:bg-slate-100" data-action="view-portfolio-item" data-code="${escapeHtml(m.code)}" data-item="${escapeHtml(m.portfolioItemId || "")}">Open file</button>
            </div>`
          : `<p class="text-sm text-slate-400 mt-3">Not submitted yet.</p>`
      }`
    );
  }
  if (m.type === "submitFromPortfolioPicker") {
    const items = (STATE.portfolio[m.code] || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    return fullSheet(
      "Submit from portfolio",
      items.length
        ? `<div class="flex flex-col gap-2">${items
            .map(
              (item) => `
          <button class="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition text-left" data-action="use-portfolio-item" data-code="${escapeHtml(m.code)}" data-assignment="${escapeHtml(m.assignmentId)}" data-item="${escapeHtml(item.id)}">
            <div class="grid place-items-center size-10 rounded-xl ${TONE[KIND_TONE[item.kind] || "neutral"]} shrink-0">${icon(KIND_ICON[item.kind] || "doc", "size-5")}</div>
            <div class="min-w-0 flex-1"><div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(item.title)}</div><div class="text-xs text-slate-400 truncate">${escapeHtml(item.fileName)} · ${fmtDate(item.date)}</div></div>
          </button>`
            )
            .join("")}</div>`
        : `<p class="text-sm text-slate-400">Nothing in this class's portfolio yet — submit or upload something first.</p>`
    );
  }
  if (m.type === "comments") {
    const comments = ((STATE.comments[m.code] || {})[m.assignmentId] || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    return drawer(
      "Comments",
      comments.length
        ? `<div class="flex flex-col gap-3">${comments
            .map(
              (c) => `
          <div class="bg-slate-50 rounded-xl p-3">
            <div class="text-sm font-semibold text-slate-800">${escapeHtml(c.author)}</div>
            <p class="text-sm text-slate-600 mt-1 leading-relaxed">${escapeHtml(c.text)}</p>
            <div class="text-xs text-slate-400 mt-2">${fmtDate(c.date)}</div>
          </div>`
            )
            .join("")}</div>`
        : `<div class="text-center py-10 text-slate-400"><div class="size-10 mx-auto mb-2 opacity-60">${ICONS.chat}</div><p class="text-sm">No comments yet from your teacher.</p></div>`
    );
  }
  if (m.type === "addFromUploadedPicker") {
    const all = allPortfolioItems();
    const q = ui.uploadedPickerSearch.trim().toLowerCase();
    const rows = q ? all.filter(({ subject, item }) => `${item.title} ${item.fileName || ""} ${subject}`.toLowerCase().includes(q)) : all;
    const searchBar = `<input id="uploadedPickerSearchInput" class="${INPUT} mb-3" data-role="uploaded-picker-search" placeholder="Search files..." autocomplete="off" value="${escapeHtml(ui.uploadedPickerSearch)}" />`;
    const results = rows.length
      ? `<div class="flex flex-col gap-2">${rows
          .map(
            ({ code, subject, item }) => `
          <button class="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition text-left" data-action="copy-to-main-portfolio" data-code="${escapeHtml(code)}" data-item="${escapeHtml(item.id)}">
            <div class="size-10 rounded-xl overflow-hidden shrink-0">${portfolioThumb(item, "h-10")}</div>
            <div class="min-w-0 flex-1"><div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(item.title)}</div><div class="text-xs text-slate-400 truncate">${escapeHtml(subject)} · ${fmtDate(item.date)}</div></div>
          </button>`
          )
          .join("")}</div>`
      : `<p class="text-sm text-slate-400">No files match "${escapeHtml(ui.uploadedPickerSearch.trim())}".</p>`;
    const body = !all.length
      ? `<p class="text-sm text-slate-400">You haven't submitted or uploaded anything in any class yet.</p>`
      : `<div class="h-[50vh] overflow-y-auto no-scrollbar pr-1">${results}</div>`;
    return fullSheet("Add from uploaded files", all.length ? searchBar + body : body);
  }
  if (m.type === "openTicketPicker") {
    const classes = STATE.joinedClasses.map(findClass).filter(Boolean);
    return fullSheet(
      "Open a ticket",
      classes.length
        ? `<div class="flex flex-col gap-2">${classes
            .map(
              (cls) => `
          <button class="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition text-left" data-action="pick-ticket-class" data-code="${escapeHtml(cls.code)}">
            <div class="grid place-items-center size-10 rounded-full bg-emerald-50 text-emerald-700 font-display font-semibold shrink-0">${escapeHtml(cls.subject[0])}</div>
            <div class="min-w-0 flex-1"><div class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(cls.subject)}</div><div class="text-xs text-slate-400 truncate">${escapeHtml(cls.teacher)}</div></div>
          </button>`
            )
            .join("")}</div>`
        : `<p class="text-sm text-slate-400">Join a class first to open a ticket.</p>`
    );
  }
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
  if (m.type === "reportConfirm")
    return sheet(`${okIcon}<div class="font-display font-semibold text-lg text-slate-800">Report submitted</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">Your &ldquo;${escapeHtml(m.category)}&rdquo; report was sent. We'll review it and update the status here.</p><button class="${BTN_SOLID} w-full mt-5" data-action="close-modal">Okay</button>`);
  if (m.type === "removeConfirm") {
    const confirmBtn =
      m.scope === "main"
        ? `<button class="${BTN_DANGER} flex-1" data-action="confirm-remove-main-portfolio" data-item="${escapeHtml(m.itemId)}">Remove</button>`
        : `<button class="${BTN_DANGER} flex-1" data-action="confirm-remove-portfolio" data-code="${escapeHtml(m.code)}" data-item="${escapeHtml(m.itemId)}">Remove</button>`;
    return sheet(`<div class="font-display font-semibold text-lg text-slate-800">Remove from portfolio?</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">This will remove &ldquo;${escapeHtml(m.title)}&rdquo; from your portfolio. This can't be undone.</p><div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button>${confirmBtn}</div>`);
  }
  if (m.type === "signOutConfirm")
    return sheet(`<div class="font-display font-semibold text-lg text-slate-800">Sign out?</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">You'll need to sign back in to continue.</p><div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_DANGER} flex-1" data-action="confirm-sign-out">Sign out</button></div>`);
  if (m.type === "portfolioCustomize") {
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Add to Portfolio</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="portfolioTitleInput">Title</label>
      <input id="portfolioTitleInput" class="${INPUT}" value="${escapeHtml(m.defaultTitle)}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="portfolioKindInput">Type</label>
      <select id="portfolioKindInput" class="${INPUT}">
        ${Object.keys(KIND_META).map((k) => `<option value="${k}" ${k === m.guessedKind ? "selected" : ""}>${KIND_META[k].label}</option>`).join("")}
      </select>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="cancel-portfolio-upload">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="save-portfolio-upload">Add to Portfolio</button></div>`);
  }
  if (m.type === "assignmentSubmissions") {
    const roster = STATE.roster[m.code] || [];
    return fullSheet(m.title, `<div class="flex flex-col gap-2">${roster.map((sid) => submissionStatusRow(m.code, m.assignmentId, sid, studentName(sid))).join("")}</div>`);
  }
  if (m.type === "studentSubmissions") {
    const assignments = classAssignments(m.code);
    return fullSheet(m.studentName, `<div class="flex flex-col gap-2">${assignments.map((a) => submissionStatusRow(m.code, a.id, m.studentId, a.title)).join("")}</div>`);
  }
  if (m.type === "editAssignment") {
    const a = m.assignment;
    const dateVal = a.deadline ? a.deadline.slice(0, 10) : "";
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Edit assignment</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="editAssignmentTitle">Title</label>
      <input id="editAssignmentTitle" class="${INPUT}" value="${escapeHtml(a.title)}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="editAssignmentDeadline">Deadline</label>
      <input id="editAssignmentDeadline" type="date" class="${INPUT}" value="${dateVal}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="editAssignmentDescription">Description</label>
      <textarea id="editAssignmentDescription" class="${INPUT} min-h-[90px]">${escapeHtml(a.description)}</textarea>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="save-assignment-edit" data-assignment="${escapeHtml(a.id)}">Save</button></div>`);
  }
  if (m.type === "newAssignment") {
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">New assignment</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="newAssignmentTitle">Title</label>
      <input id="newAssignmentTitle" class="${INPUT}" placeholder="e.g. Final Prototype Demo" value="${escapeHtml(m.title || "")}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newAssignmentKind">Type</label>
      <select id="newAssignmentKind" class="${INPUT}">
        ${Object.keys(KIND_META).map((k) => `<option value="${k}" ${k === m.kind ? "selected" : ""}>${KIND_META[k].label}</option>`).join("")}
      </select>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newAssignmentDeadline">Deadline</label>
      <input id="newAssignmentDeadline" type="date" class="${INPUT}" value="${escapeHtml(m.deadline || "")}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newAssignmentDescription">Description</label>
      <textarea id="newAssignmentDescription" class="${INPUT} min-h-[90px]" placeholder="What should students submit?">${escapeHtml(m.description || "")}</textarea>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3">Reference file (optional)</label>
      <div class="flex items-center gap-2 bg-slate-50 rounded-xl p-2.5">
        <div class="grid place-items-center size-8 rounded-lg bg-white text-slate-400 shrink-0">${icon("doc", "size-4")}</div>
        <div class="min-w-0 flex-1 text-sm text-slate-600 truncate">${m.fileName ? escapeHtml(m.fileName) : "No file attached"}</div>
        <button type="button" class="${BTN_SM} bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 shrink-0" data-action="pick-assignment-file">${m.fileName ? "Change" : "Attach"}</button>
      </div>
      <p class="text-red-600 text-xs font-semibold mt-1.5" id="newAssignmentError"></p>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="save-new-assignment">Post</button></div>`);
  }
  if (m.type === "studentFullInfo") {
    const info = studentFullInfoData(m.studentId);
    return fullSheet(
      "Full Information",
      `
      <div class="flex flex-col items-center text-center">
        <div class="grid place-items-center size-20 rounded-full bg-emerald-600 text-white ring-4 ring-emerald-50 overflow-hidden"><span class="font-display font-semibold text-xl">${initials(info.name)}</span></div>
        <div class="font-display font-semibold text-lg text-slate-800 mt-3">${escapeHtml(info.name)}</div>
      </div>
      <div class="${LIST} mt-5 mx-0">
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Student ID Number</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(info.idNumber)}</span></div>
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Course</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(info.course)}</span></div>
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Block</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(info.block)}</span></div>
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Year</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(info.year)}</span></div>
      </div>
      <div class="grid grid-cols-2 gap-2 mt-5">
        <button class="${BTN_GHOST}" data-action="close-modal">Close</button>
        <button class="${BTN_SOLID}" data-action="open-ticket-from-info" data-code="${escapeHtml(m.code)}">Open Ticket</button>
      </div>`
    );
  }
  if (m.type === "teacherComments") {
    const list =
      m.studentId === "stu-maria"
        ? (STATE.comments[m.code] || {})[m.assignmentId] || []
        : ((STATE.teacherComments[m.code] || {})[m.assignmentId] || {})[m.studentId] || [];
    const comments = list.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    return drawer(
      `Comments — ${escapeHtml(m.studentName)}`,
      `<div class="flex flex-col gap-3">${
        comments.length
          ? comments
              .map(
                (c) => `
          <div class="bg-slate-50 rounded-xl p-3">
            <div class="text-sm font-semibold text-slate-800">${escapeHtml(c.author)}</div>
            <p class="text-sm text-slate-600 mt-1 leading-relaxed">${escapeHtml(c.text)}</p>
            <div class="text-xs text-slate-400 mt-2">${fmtDate(c.date)}</div>
          </div>`
              )
              .join("")
          : `<p class="text-sm text-slate-400">No comments yet.</p>`
      }</div>
      <div class="mt-4 pt-4 border-t border-slate-100">
        <label class="block text-xs font-semibold text-slate-500 mb-1.5" for="teacherCommentInput">Add a comment</label>
        <textarea id="teacherCommentInput" class="${INPUT} min-h-[80px]" placeholder="Write feedback..."></textarea>
        <button class="${BTN_SOLID} w-full mt-3" data-action="post-teacher-comment" data-code="${escapeHtml(m.code)}" data-assignment="${escapeHtml(m.assignmentId)}" data-student="${escapeHtml(m.studentId)}">Post comment</button>
      </div>`
    );
  }
  if (m.type === "ticketChat") {
    const t = findTeacherTicket(m.code, m.id, m.own);
    if (!t) return "";
    const studentDisplayName = m.own ? STUDENT.fullName : t.studentName;
    const messages = [{ author: "student", text: t.question, date: t.date }].concat(t.messages || []);
    const closed = t.status === "Closed";
    return fullSheet(
      `${escapeHtml(studentDisplayName)} — ${escapeHtml(t.topic)}`,
      `
      <div class="flex flex-col gap-3">
        ${messages
          .map(
            (msg) => `
          <div class="flex ${msg.author === "teacher" ? "justify-end" : "justify-start"}">
            <div class="max-w-[80%] rounded-2xl px-3 py-2 ${msg.author === "teacher" ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-800"}">
              <p class="text-sm leading-relaxed">${escapeHtml(msg.text)}</p>
              <div class="text-[11px] mt-1 ${msg.author === "teacher" ? "text-emerald-100" : "text-slate-400"}">${fmtDate(msg.date)}</div>
            </div>
          </div>`
          )
          .join("")}
      </div>
      ${
        closed
          ? `<p class="text-center text-xs text-slate-400 mt-5">This ticket is closed.</p>`
          : `<button class="${BTN_DANGER} w-full mt-5" data-action="close-ticket" data-code="${escapeHtml(m.code)}" data-id="${escapeHtml(m.id)}" data-own="${m.own}">Close Ticket</button>
             <div class="flex gap-2 mt-3">
               <input id="ticketChatInput" class="${INPUT} flex-1" placeholder="Type a message..." autocomplete="off" />
               <button class="${BTN_SOLID} shrink-0" data-action="send-ticket-message" data-code="${escapeHtml(m.code)}" data-id="${escapeHtml(m.id)}" data-own="${m.own}">Send</button>
             </div>`
      }`
    );
  }
  if (m.type === "closeTicketConfirm") {
    return sheet(
      `<div class="font-display font-semibold text-lg text-slate-800">Close this ticket?</div><p class="text-sm text-slate-500 mt-2 leading-relaxed">The student won't be able to send more messages after this.</p><div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_DANGER} flex-1" data-action="confirm-close-ticket" data-code="${escapeHtml(m.code)}" data-id="${escapeHtml(m.id)}" data-own="${m.own}">Close Ticket</button></div>`
    );
  }
  if (m.type === "newClass") {
    const err = m.errors || {};
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Create Class</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="newClassSubjectInput">Subject</label>
      <input id="newClassSubjectInput" class="${INPUT}" placeholder="e.g. Mobile App Development" value="${escapeHtml(m.subject || "")}" />
      ${err.subject ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.subject)}</p>` : ""}
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newClassScheduleInput">Schedule</label>
      <input id="newClassScheduleInput" class="${INPUT}" placeholder="e.g. MWF 3:00–4:30 PM" value="${escapeHtml(m.schedule || "")}" />
      ${err.schedule ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.schedule)}</p>` : ""}
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="save-new-class">Create</button></div>`);
  }
  if (m.type === "classCreated") {
    return sheet(`
      <div class="grid place-items-center size-12 rounded-full bg-emerald-50 text-emerald-600 mb-3">${icon("check", "size-6")}</div>
      <div class="font-display font-semibold text-lg text-slate-800">Class created</div>
      <p class="text-sm text-slate-500 mt-2 leading-relaxed">Share this code with students so they can join ${escapeHtml(m.subject)}.</p>
      <div class="mt-4 bg-emerald-50 rounded-2xl p-4 text-center">
        <div class="font-display text-2xl font-bold tracking-[0.2em] text-emerald-800">${escapeHtml(m.code)}</div>
      </div>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="copy-contact" data-value="${escapeHtml(m.code)}">Copy Code</button><button class="${BTN_SOLID} flex-1" data-action="close-modal">Done</button></div>`);
  }
  if (m.type === "teacherAccountDetail") {
    const t = STATE.teacherAccounts.find((a) => a.id === m.id);
    if (!t) return "";
    return fullSheet(
      "Teacher Account",
      `
      <div class="flex items-start justify-between gap-3 flex-wrap">
        <div class="flex items-center gap-3 min-w-0">
          <div class="grid place-items-center size-14 rounded-full bg-emerald-600 text-white shrink-0"><span class="font-display font-semibold text-lg">${initials(t.name)}</span></div>
          <div class="min-w-0">
            <div class="font-display font-semibold text-slate-800 truncate">${escapeHtml(t.name)}</div>
            <div class="text-xs text-slate-400 truncate">${escapeHtml(t.email)}</div>
          </div>
        </div>
        <div class="flex gap-2 shrink-0">
          ${
            t.status === "Pending"
              ? `<button class="${BTN_SM} bg-red-50 text-red-600 hover:bg-red-100" data-action="deny-teacher-account" data-id="${escapeHtml(t.id)}">Deny</button>
                 <button class="${BTN_SM} bg-emerald-600 text-white hover:bg-emerald-700" data-action="approve-teacher-account" data-id="${escapeHtml(t.id)}">Approve</button>`
              : `<span class="text-xs font-semibold ${t.status === "Approved" ? "text-emerald-700" : "text-red-600"}">Decision: ${escapeHtml(t.status)} — locked</span>`
          }
        </div>
      </div>
      <div class="${LIST} mt-4 mx-0">
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Faculty ID</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(t.facultyId)}</span></div>
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Account Status</span>${pill(t.status, ACCOUNT_STATUS_TONE[t.status] || "neutral")}</div>
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Department</span><span class="text-sm font-semibold text-slate-800">${escapeHtml(t.department)}</span></div>
        <div class="flex items-center justify-between px-4 py-3"><span class="text-sm text-slate-500 font-medium">Registration Date</span><span class="text-sm font-semibold text-slate-800">${fmtDate(t.registrationDate)}</span></div>
      </div>
      ${
        t.idPhotoUrl !== undefined
          ? `<h3 class="text-xs font-semibold tracking-wider text-slate-400 mt-5">FACULTY ID + FACE PHOTO</h3>
             ${
               t.idPhotoUrl
                 ? `<img src="${escapeHtml(t.idPhotoUrl)}" class="w-full h-48 object-cover rounded-xl mt-2" alt="Faculty ID verification photo" />`
                 : `<div class="w-full h-48 rounded-xl bg-slate-100 grid place-items-center text-slate-400 text-sm mt-2">Uploading photo…</div>`
             }`
          : ""
      }
      <h3 class="text-xs font-semibold tracking-wider text-slate-400 mt-5">ADMINISTRATION CONTROLS</h3>
      <div class="flex flex-col gap-2 mt-2">
        <button class="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 text-left hover:bg-slate-50 transition" data-action="toggle-suspend-staged">
          <span class="text-sm font-semibold text-slate-700">Suspend Account</span>
          ${pill(m.suspended ? "Suspended" : "Not suspended", m.suspended ? "danger" : "neutral")}
        </button>
        <button class="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 text-left hover:bg-slate-50 transition" data-action="toggle-active-staged">
          <span class="text-sm font-semibold text-slate-700">Active / Inactive</span>
          ${pill(m.activeStaged ? "Active" : "Inactive", m.activeStaged ? "success" : "neutral")}
        </button>
        <button class="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 text-left hover:bg-slate-50 transition" data-action="reset-teacher-password" data-id="${escapeHtml(t.id)}">
          <span class="text-sm font-semibold text-slate-700">Reset Password</span>
          <span class="text-slate-300 size-4 shrink-0">${ICONS.chevronRight}</span>
        </button>
        <button class="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 text-left hover:bg-slate-50 transition" data-action="view-teacher-activity" data-id="${escapeHtml(t.id)}">
          <span class="text-sm font-semibold text-slate-700">View Account Activity Logs</span>
          <span class="text-slate-300 size-4 shrink-0">${ICONS.chevronRight}</span>
        </button>
      </div>
      <div class="flex flex-col gap-2 mt-5">
        <button class="${BTN_SOLID} w-full" data-action="apply-account-changes" data-id="${escapeHtml(t.id)}">Apply Changes</button>
        <div class="grid grid-cols-2 gap-2">
          <button class="${BTN_GHOST}" data-action="copy-contact" data-value="${escapeHtml(t.email)}">Copy Email</button>
          <button class="${BTN_GHOST}" data-action="close-modal">Close</button>
        </div>
      </div>`
    );
  }
  if (m.type === "newDepartment") {
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Add Department/Course</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="newDeptDepartmentInput">Department</label>
      <input id="newDeptDepartmentInput" class="${INPUT}" placeholder="e.g. College of Computer Studies" value="${escapeHtml(m.department || "")}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newDeptCourseInput">Course</label>
      <input id="newDeptCourseInput" class="${INPUT}" placeholder="e.g. BS Information Technology" value="${escapeHtml(m.course || "")}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newDeptMajorInput">Major</label>
      <input id="newDeptMajorInput" class="${INPUT}" placeholder="e.g. Web and Mobile Development" value="${escapeHtml(m.major || "")}" />
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3">Image</label>
      ${
        m.previewUrl
          ? `<img src="${escapeHtml(m.previewUrl)}" class="w-full h-32 object-cover rounded-xl" alt="" />`
          : `<div class="w-full h-32 rounded-xl bg-slate-100 grid place-items-center text-slate-400 text-sm">No image selected</div>`
      }
      <button type="button" class="${BTN_GHOST} w-full mt-2" data-action="pick-department-image">${icon("camera", "size-4")} ${m.previewUrl ? "Change image" : "Upload image"}</button>
      <p class="text-red-600 text-xs font-semibold mt-1.5" id="newDeptError"></p>
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Cancel</button><button class="${BTN_SOLID} flex-1" data-action="save-new-department">Save</button></div>`);
  }
  if (m.type === "changePassword") {
    const err = m.errors || {};
    return sheet(`
      <div class="font-display font-semibold text-lg text-slate-800">Change password</div>
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-4" for="currentPasswordInput">Current password</label>
      <input id="currentPasswordInput" type="password" class="${INPUT}" placeholder="••••••••" autocomplete="current-password" />
      ${err.current ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.current)}</p>` : ""}
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="newPasswordInput">New password</label>
      <input id="newPasswordInput" type="password" class="${INPUT}" placeholder="••••••••" autocomplete="new-password" />
      ${err.next ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.next)}</p>` : ""}
      <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="confirmPasswordInput">Confirm password</label>
      <input id="confirmPasswordInput" type="password" class="${INPUT}" placeholder="••••••••" autocomplete="new-password" />
      ${err.confirm ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.confirm)}</p>` : ""}
      <div class="flex gap-2 mt-5"><button class="${BTN_GHOST} flex-1" data-action="close-modal">Close</button><button class="${BTN_SOLID} flex-1" data-action="update-admin-password">Update Password</button></div>`);
  }
  return "";
}

/* ---------------- Auth gate (Login / Sign-in form) ---------------- */
function authHeroPanel() {
  return `
    <div class="relative hidden md:flex md:w-1/2 lg:w-[45%] shrink-0 flex-col justify-between overflow-hidden px-10 lg:px-14 py-12 text-white">
      <img src="assets/campus.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-emerald-900/80"></div>
      <div class="relative animate-fadein">
        <div class="grid place-items-center size-16 rounded-full bg-white shadow-lg overflow-hidden shrink-0">
          <img src="assets/logo.jpg" alt="SJCSI logo" class="w-full h-full object-cover" />
        </div>
        <div class="mt-8 text-xs font-semibold tracking-wider text-emerald-200">STUDYFOLIO PORTAL</div>
        <h1 class="font-display text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] mt-2">Saint Joseph College of Sindangan Inc.</h1>
        <p class="text-sm text-white/75 leading-relaxed mt-5 max-w-sm">Where students build their portfolio and teachers hand out the work — photos, videos, slide decks, and projects, all in one place with the deadline in plain sight.</p>
      </div>
      <p class="relative text-xs text-white/60 mt-10">Saint Joseph College of Sindangan Inc. · Present your form at the matriculation window to activate access</p>
    </div>`;
}
function renderLoginPage() {
  const err = ui.loginErrors;
  return `
    <div class="flex-1 min-w-0 min-h-0 flex flex-col md:flex-row w-full h-full overflow-y-auto md:overflow-hidden no-scrollbar">
      ${authHeroPanel()}
      <div class="flex-1 flex items-center justify-center px-6 py-10 md:py-12 md:overflow-y-auto no-scrollbar bg-slate-50">
        <div class="w-full max-w-sm animate-fadein">
          <div class="text-xs font-semibold tracking-wider text-slate-400">SIGN IN</div>
          <h2 class="font-display text-3xl font-semibold text-slate-800 mt-1">Welcome back</h2>
          <p class="text-sm text-slate-500 mt-2">Log in with your student or staff account.</p>

          <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-6" for="loginNameInput">Full name</label>
          <input id="loginNameInput" class="${INPUT}" placeholder="e.g. Dela Cruz, Juan S." autocomplete="off" value="${escapeHtml(ui.loginDraft.name)}" />
          ${err.name ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.name)}</p>` : `<p class="text-xs text-slate-400 mt-1.5">Format: Last name, First name M.I. — same as on your sign-in form.</p>`}

          <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="loginPasswordInput">Password</label>
          <div class="relative">
            <input id="loginPasswordInput" type="${ui.loginPasswordVisible ? "text" : "password"}" class="${INPUT} pr-11" placeholder="••••••••" autocomplete="current-password" />
            <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 size-5" data-action="toggle-login-password" aria-label="${ui.loginPasswordVisible ? "Hide password" : "Show password"}">${icon(ui.loginPasswordVisible ? "eyeOff" : "eye", "size-5")}</button>
          </div>
          ${err.password ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.password)}</p>` : ""}

          <button class="${BTN_SOLID} w-full mt-5" data-action="submit-login">Log in</button>

          <p class="text-center text-sm text-slate-500 mt-6">New here? <button class="font-semibold text-emerald-600 hover:text-emerald-700" data-action="show-signin-form">Fill out the sign-in form →</button></p>
        </div>
      </div>
    </div>`;
}
function renderSigninFormPage() {
  const isTeacher = ui.signinRole === "teacher";
  if (ui.signinSubmitted) {
    return `
      <div class="flex-1 min-w-0 min-h-0 flex flex-col md:flex-row w-full h-full overflow-y-auto md:overflow-hidden no-scrollbar">
        ${authHeroPanel()}
        <div class="flex-1 flex items-center justify-center px-6 py-10 bg-slate-50">
          <div class="w-full max-w-sm text-center animate-fadein">
            <div class="grid place-items-center size-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 mb-4">${icon("check", "size-6")}</div>
            <div class="text-xs font-semibold tracking-wider text-amber-600">PENDING ACCOUNT</div>
            <h2 class="font-display text-2xl font-semibold text-slate-800 mt-1">Successfully signed in</h2>
            <p class="text-sm text-slate-500 mt-2 leading-relaxed">${isTeacher ? "An admin will review your Faculty ID photo and confirm you're a registered teacher before you can log in." : "Present your matriculation to verify your account."}</p>
            <button class="${BTN_SOLID} w-full mt-6" data-action="back-to-login">Back to log in</button>
          </div>
        </div>
      </div>`;
  }
  const err = ui.signinErrors;
  const field = (id, label, placeholder, extra = "") => `
    <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="${id}">${label}</label>
    <input id="${id}" class="${INPUT}" placeholder="${placeholder}" autocomplete="off" value="${escapeHtml(ui.signinDraft[id] || "")}" ${extra} />
    ${err[id] ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err[id])}</p>` : ""}`;
  const cameraBlock = `
    <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3 md:mt-0">Faculty ID + Face Photo</label>
    ${
      teacherPhotoCameraOpen
        ? `<div class="relative w-full h-52 md:h-72 rounded-xl overflow-hidden bg-slate-900">
             <video id="teacherPhotoVideo" class="w-full h-full object-cover" muted playsinline></video>
           </div>
           <div class="grid grid-cols-2 gap-2 mt-2">
             <button type="button" class="${BTN_GHOST}" data-action="close-teacher-photo-camera">Cancel</button>
             <button type="button" class="${BTN_SOLID}" data-action="capture-teacher-photo">${icon("camera", "size-4")} Capture</button>
           </div>`
        : ui.teacherIdPhotoPreview
        ? `<img src="${ui.teacherIdPhotoPreview}" class="w-full h-52 md:h-72 object-cover rounded-xl" alt="" />
           <button type="button" class="${BTN_GHOST} w-full mt-2" data-action="open-teacher-photo-camera">${icon("camera", "size-4")} Retake photo</button>`
        : `<div class="w-full h-52 md:h-72 rounded-xl bg-slate-100 grid place-items-center text-slate-400 text-sm text-center px-4">Hold your Faculty ID next to your face</div>
           <button type="button" class="${BTN_GHOST} w-full mt-2" data-action="open-teacher-photo-camera">${icon("camera", "size-4")} Open camera</button>`
    }
    ${err.teacherIdPhoto ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.teacherIdPhoto)}</p>` : ""}`;
  const formFields = `
    ${field("signinNameInput", "Full name", "e.g. Dela Cruz, Juan S.")}
    ${isTeacher ? field("signinFacultyIdInput", "Faculty ID", "e.g. FAC-2019-0031") : ""}

    <label class="block text-xs font-semibold text-slate-500 mb-1.5 mt-3" for="signinEmailInput">Email</label>
    <div class="flex gap-2">
      <input id="signinEmailInput" type="email" class="${INPUT} flex-1" placeholder="e.g. juan.delacruz@gmail.com" autocomplete="off" value="${escapeHtml(ui.signinDraft.signinEmailInput || "")}" ${!isTeacher && ui.signinEmailVerified ? "disabled" : ""} />
      ${isTeacher ? "" : `<button type="button" class="${BTN_GHOST} shrink-0" data-action="send-verify-code" ${ui.signinEmailVerified ? "disabled" : ""}>${ui.signinEmailVerified ? "Verified" : ui.signinCodeSent ? "Resend" : "Verify"}</button>`}
    </div>
    ${err.signinEmailInput ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.signinEmailInput)}</p>` : ""}
    ${!isTeacher && ui.signinEmailVerified ? `<p class="text-emerald-600 text-xs font-semibold mt-1.5 inline-flex items-center gap-1">${icon("check", "size-3.5")} Email verified</p>` : ""}
    ${
      !isTeacher && ui.signinCodeSent && !ui.signinEmailVerified
        ? `<div class="mt-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-3">
            <p class="text-xs text-emerald-800 leading-relaxed">We sent a 6-digit code to <span class="font-semibold">${escapeHtml(ui.signinDraft.signinEmailInput || "")}</span>. Enter it below to verify.</p>
            <div class="flex gap-2 mt-2">
              <input id="signinCodeInput" class="${INPUT} flex-1 text-center font-semibold tracking-[0.3em]" placeholder="••••••" maxlength="6" inputmode="numeric" autocomplete="off" />
              <button type="button" class="${BTN_SOLID} shrink-0" data-action="confirm-verify-code">Confirm</button>
            </div>
            ${err.signinCodeInput ? `<p class="text-red-600 text-xs font-semibold mt-1.5">${escapeHtml(err.signinCodeInput)}</p>` : ""}
            <button type="button" class="text-xs font-semibold text-emerald-700 hover:text-emerald-800 mt-2" data-action="send-verify-code">Resend code</button>
          </div>`
        : ""
    }

    ${field("signinPasswordInput", "Create password", "••••••••", 'type="password"')}
    ${field("signinConfirmInput", "Confirm password", "••••••••", 'type="password"')}
    ${isTeacher ? "" : `<button class="${BTN_SOLID} w-full mt-5" data-action="submit-signin-form">Submit sign-in form</button>`}`;
  return `
    <div class="flex-1 min-w-0 min-h-0 flex flex-col md:flex-row w-full h-full overflow-y-auto md:overflow-hidden no-scrollbar">
      ${authHeroPanel()}
      <div class="flex-1 flex items-center justify-center px-6 py-10 md:overflow-y-auto no-scrollbar bg-slate-50">
        <div class="w-full ${isTeacher ? "max-w-2xl" : "max-w-sm"} animate-fadein">
          <button class="text-xs font-semibold text-slate-500 hover:text-slate-700 inline-flex items-center gap-1 mb-4" data-action="back-to-login">${icon("chevronLeft", "size-3.5")} Back to log in</button>
          <div class="text-xs font-semibold tracking-wider text-slate-400">${isTeacher ? "NEW TEACHER" : "NEW STUDENT"}</div>
          <h2 class="font-display text-3xl font-semibold text-slate-800 mt-1">Sign-in form</h2>
          <p class="text-sm text-slate-500 mt-2">${isTeacher ? "Register your faculty account for admin verification." : "Fill this out once — present it at the matriculation window to activate your account."}</p>

          <div class="flex gap-1 mt-5 bg-slate-100 rounded-full p-1 ${isTeacher ? "max-w-sm" : ""}">
            <button class="flex-1 rounded-full py-2 text-sm font-semibold transition ${!isTeacher ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}" data-action="set-signin-role" data-role="student">Student</button>
            <button class="flex-1 rounded-full py-2 text-sm font-semibold transition ${isTeacher ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}" data-action="set-signin-role" data-role="teacher">Teacher</button>
          </div>

          ${
            isTeacher
              ? `<div class="grid md:grid-cols-2 gap-x-8">
                   <div>${formFields}</div>
                   <div>${cameraBlock}</div>
                 </div>
                 <button class="${BTN_SOLID} w-full mt-5" data-action="submit-signin-form">Submit for admin verification</button>`
              : formFields
          }
        </div>
      </div>
    </div>`;
}
function renderAuthGate() {
  return ui.authScreen === "signinForm" ? renderSigninFormPage() : renderLoginPage();
}
function afterRenderAuthGate() {
  const video = document.getElementById("teacherPhotoVideo");
  if (video && teacherPhotoStream && video.srcObject !== teacherPhotoStream) {
    video.srcObject = teacherPhotoStream;
    video.play().catch(() => {});
  }
}
function render() {
  const app = document.getElementById("app");
  if (ui.signedOut) {
    app.innerHTML = renderAuthGate();
    afterRenderAuthGate();
    return;
  }
  const modalReopen = !!(ui.modal && ui.modal.type === lastModalType);
  lastModalType = ui.modal ? ui.modal.type : null;
  let modalHtml = renderModal();
  if (modalReopen) modalHtml = modalHtml.replace(/\s*animate-(fadein|slideup|drawer-in)\b/g, "");
  const modal2Html = renderModal2();
  if (ui.userRole === "verifier") {
    app.innerHTML = renderVerifierPage() + modalHtml + modal2Html;
    afterRenderVerifierPage();
    return;
  }
  const route = parseHash();
  const routeKey = `${route.view}|${route.code || ""}|${route.tab || ""}`;
  const prevRouteKey = lastRouteKey;
  const didNavigate = routeKey !== prevRouteKey;
  lastRouteKey = routeKey;
  let animClass = "";
  if (didNavigate) {
    const isTabSwitch = route.view === "classDetail" && (route.tab === "assignments" || route.tab === "portfolio") && prevRouteKey && prevRouteKey.startsWith(`classDetail|${route.code}|`);
    const prevTab = isTabSwitch ? prevRouteKey.split("|")[2] : null;
    if (prevTab === "assignments" || prevTab === "portfolio") {
      animClass = route.tab === "portfolio" ? "animate-slide-from-right" : "animate-slide-from-left";
    } else {
      animClass = "animate-fadein";
    }
  }
  const views = {
    home: renderHome,
    classes: renderClasses,
    classDetail: () => renderClassDetail(route),
    profile: renderProfile,
    about: renderAbout,
    guideline: renderGuideline,
    report: renderReport,
    portfolio: renderPortfolioHub,
    teacherHome: renderTeacherHome,
    teacherClasses: () => renderTeacherClasses(route.tab),
    teacherClassDetail: () => renderTeacherClassDetail(route.code, route.tab),
    teacherProfile: renderTeacherProfile,
    adminHome: renderAdminHome,
    adminUsers: renderAdminUsers,
    adminDepartments: renderAdminDepartments,
    adminProfile: renderAdminProfile,
  };
  app.innerHTML = `
    ${renderSidebar(route)}
    <div class="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
      ${renderTopbar(route)}
      <main class="flex-1 min-h-0 overflow-y-auto no-scrollbar ${ui.userRole === "admin" ? "md:max-w-6xl" : "md:max-w-3xl"} md:w-full md:mx-auto ${animClass}">${views[route.view]()}</main>
      ${renderBottomNav(route)}
    </div>
    ${renderRightPanel(route)}
    ${modalHtml}
    ${modal2Html}`;
  if (didNavigate) app.querySelector("main")?.scrollTo(0, 0);
  afterRender(route);
}

function afterRender(route) {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) {
    overlay.addEventListener("click", (e) => e.target === overlay && closeModal());
    overlay.querySelector("input, textarea, select")?.focus();
  }
  const overlay2 = document.getElementById("modalOverlay2");
  if (overlay2) {
    overlay2.addEventListener("click", (e) => e.target === overlay2 && closeModal2());
    overlay2.querySelector("input, textarea, select")?.focus();
  }
  if (ui.showAddClassForm) document.getElementById("joinCodeInput")?.focus();
  if (route.view === "classDetail" && route.tab !== "tickets") {
    document.querySelector(".swipe-area") && wireSwipe(document.querySelector(".swipe-area"), route.code, route.tab);
  }
  if (route.view === "classDetail" && route.tab === "portfolio") {
    wirePortfolioActiveCard("classPortfolioGrid");
    wireDragSort(document.getElementById("classPortfolioGrid"), (draggedId, targetId) => {
      STATE.portfolio[route.code] = reorderById(STATE.portfolio[route.code] || [], draggedId, targetId);
      ui.portfolioSort[route.code] = "custom";
      save();
      render();
    });
  }
  if (route.view === "portfolio") {
    wirePortfolioActiveCard("mainPortfolioGrid");
    wireDragSort(document.getElementById("mainPortfolioGrid"), (draggedId, targetId) => {
      STATE.mainPortfolio = reorderById(STATE.mainPortfolio, draggedId, targetId);
      save();
      render();
    });
  }
}
function wirePortfolioActiveCard(gridId) {
  const grid = document.getElementById(gridId);
  const cards = grid && [...grid.querySelectorAll(".portfolio-card")];
  if (!cards || !cards.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--tiltY", `${px * 14}deg`);
      card.style.setProperty("--tiltX", `${-py * 14}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tiltY", "0deg");
      card.style.setProperty("--tiltX", "0deg");
    });
  });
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
function closeModal2() {
  ui.modal2 = null;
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
function homeHashForRole(role) {
  if (role === "teacher") return "#/teacher/home";
  if (role === "admin") return "#/admin/home";
  if (role === "verifier") return "#/verifier";
  return "#/home";
}
const STUDENT_WORKSPACE_KEYS = ["joinedClasses", "submissions", "portfolio", "mainPortfolio", "comments", "tickets", "reports", "classStatus", "avatarDataUrl"];
function loadStudentWorkspace(idNumber, identity) {
  STATE.studentWorkspaces = STATE.studentWorkspaces || {};
  if (STATE.activeStudentId && STATE.activeStudentId !== idNumber) {
    STATE.studentWorkspaces[STATE.activeStudentId] = {
      identity: STUDENT,
      data: Object.fromEntries(STUDENT_WORKSPACE_KEYS.map((k) => [k, STATE[k]])),
    };
  }
  const saved = STATE.studentWorkspaces[idNumber];
  if (saved) {
    STUDENT = saved.identity;
    STUDENT_WORKSPACE_KEYS.forEach((k) => (STATE[k] = saved.data[k]));
  } else {
    STUDENT = identity;
    Object.assign(STATE, blankStudentWorkspace());
  }
  STATE.activeStudentId = idNumber;
  save();
}
const TEACHER_WORKSPACE_KEYS = ["roster", "teacherSubmissions", "teacherComments", "teacherTickets", "teacherAssignmentEdits", "teacherExtraAssignments", "teacherDeletedAssignments", "teacherClasses"];
const DEFAULT_TEACHER_KEY = DEFAULT_TEACHER_NAME.toLowerCase();
function loadTeacherWorkspace(key, name) {
  STATE.teacherWorkspaces = STATE.teacherWorkspaces || {};
  const currentKey = STATE.activeTeacherId || DEFAULT_TEACHER_KEY;
  if (currentKey !== key) {
    STATE.teacherWorkspaces[currentKey] = {
      name: TEACHER_NAME,
      data: Object.fromEntries(TEACHER_WORKSPACE_KEYS.map((k) => [k, STATE[k]])),
    };
  }
  const saved = STATE.teacherWorkspaces[key];
  if (saved) {
    TEACHER_NAME = saved.name;
    TEACHER_WORKSPACE_KEYS.forEach((k) => (STATE[k] = saved.data[k]));
  } else if (currentKey !== key) {
    TEACHER_NAME = name;
    Object.assign(STATE, blankTeacherWorkspace());
  } else {
    TEACHER_NAME = name;
  }
  STATE.activeTeacherId = key;
  save();
}
function handleSubmitLogin() {
  const name = document.getElementById("loginNameInput").value.trim();
  const password = document.getElementById("loginPasswordInput").value;
  ui.loginDraft.name = name;
  const errors = {};
  if (!name) errors.name = "Enter your full name.";
  if (!password) errors.password = "Enter your password.";
  if (errors.name || errors.password) {
    ui.loginErrors = errors;
    return render();
  }
  const norm = name.toLowerCase();
  const staff = STAFF_ACCOUNTS.find((a) => a.name.toLowerCase() === norm && a.password === password);
  const student = (STATE.accounts || []).find((a) => a.name.toLowerCase() === norm && a.password === password);
  const teacherAcct = (STATE.teacherAccounts || []).find((a) => a.password && a.name.toLowerCase() === norm && a.password === password);
  if (!staff && !student && !teacherAcct) {
    ui.loginErrors = { name: "Account Not Found." };
    return render();
  }
  let role;
  if (teacherAcct) {
    if (teacherAcct.status !== "Approved") {
      ui.loginErrors = { password: teacherAcct.status === "Denied" ? "Your teacher account was denied by the admin." : "Your account is pending admin verification." };
      return render();
    }
    role = "teacher";
    loadTeacherWorkspace(teacherAcct.name.toLowerCase(), teacherAcct.name);
  } else if (student) {
    const roster = STATE.pendingAccounts.find((p) => p.fullName.toLowerCase() === norm);
    if (!roster || !roster.verified) {
      ui.loginErrors = { password: "Account not verified yet. Verify your matriculation first." };
      return render();
    }
    role = "student";
    loadStudentWorkspace(roster.idNumber, {
      idNumber: roster.idNumber,
      fullName: student.name,
      course: roster.course || "",
      year: roster.yearLevel || "",
      block: "",
      semester: "1st Semester",
      schoolYear: roster.schoolYear || "",
      department: roster.department || "",
    });
  } else {
    role = staff.role;
    if (role === "teacher") loadTeacherWorkspace(staff.name.toLowerCase(), staff.name);
  }
  ui.loginErrors = {};
  ui.loginDraft.name = "";
  ui.userRole = role;
  ui.signedOut = false;
  saveSession();
  location.hash = homeHashForRole(role);
  render();
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function genVerifyCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}
function captureSigninDraft() {
  ["signinNameInput", "signinFacultyIdInput", "signinEmailInput", "signinPasswordInput", "signinConfirmInput"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) ui.signinDraft[id] = el.value;
  });
}
function handleSendVerifyCode() {
  captureSigninDraft();
  const email = document.getElementById("signinEmailInput").value.trim();
  ui.signinDraft.signinEmailInput = email;
  if (!email || !EMAIL_RE.test(email)) {
    ui.signinErrors = { ...ui.signinErrors, signinEmailInput: "Enter a valid email address before verifying." };
    return render();
  }
  const errors = { ...ui.signinErrors };
  delete errors.signinEmailInput;
  delete errors.signinCodeInput;
  ui.signinErrors = errors;
  ui.signinEmailCode = genVerifyCode();
  ui.signinEmailVerified = false;
  ui.signinCodeSent = true;
  render();
  showToast(`Demo mode: verification code for ${email} is ${ui.signinEmailCode} (a real deployment would email this via StudyFolio's Gmail).`);
}
function handleConfirmVerifyCode() {
  captureSigninDraft();
  const entered = document.getElementById("signinCodeInput").value.trim();
  if (!entered || entered !== ui.signinEmailCode) {
    ui.signinErrors = { ...ui.signinErrors, signinCodeInput: "That code doesn't match. Try again." };
    return render();
  }
  const errors = { ...ui.signinErrors };
  delete errors.signinCodeInput;
  ui.signinErrors = errors;
  ui.signinEmailVerified = true;
  ui.signinCodeSent = false;
  render();
  showToast("Email verified.");
}
function handleSubmitSigninForm() {
  if (ui.signinRole === "teacher") return handleSubmitTeacherSigninForm();
  return handleSubmitStudentSigninForm();
}
function handleSubmitStudentSigninForm() {
  const values = {
    signinNameInput: document.getElementById("signinNameInput").value.trim(),
    signinEmailInput: document.getElementById("signinEmailInput").value.trim(),
    signinPasswordInput: document.getElementById("signinPasswordInput").value,
    signinConfirmInput: document.getElementById("signinConfirmInput").value,
  };
  ui.signinDraft.signinNameInput = values.signinNameInput;
  ui.signinDraft.signinEmailInput = values.signinEmailInput;
  const errors = {};
  if (!values.signinNameInput) errors.signinNameInput = "Enter your full name.";
  else if ((STATE.accounts || []).some((a) => a.name.toLowerCase() === values.signinNameInput.toLowerCase())) errors.signinNameInput = "An account already exists for this name.";
  if (!values.signinEmailInput) errors.signinEmailInput = "Enter your email.";
  else if (!EMAIL_RE.test(values.signinEmailInput)) errors.signinEmailInput = "Enter a valid email address.";
  else if (!ui.signinEmailVerified) errors.signinEmailInput = "Verify your email first.";
  if (!values.signinPasswordInput) errors.signinPasswordInput = "Create a password.";
  else if (values.signinPasswordInput.length < 6) errors.signinPasswordInput = "Use at least 6 characters.";
  if (!values.signinConfirmInput) errors.signinConfirmInput = "Confirm your password.";
  else if (values.signinConfirmInput !== values.signinPasswordInput) errors.signinConfirmInput = "Passwords don't match.";
  if (Object.keys(errors).length) {
    ui.signinErrors = errors;
    return render();
  }
  STATE.accounts = STATE.accounts || [];
  STATE.accounts.push({
    name: values.signinNameInput,
    email: values.signinEmailInput,
    password: values.signinPasswordInput,
    role: "student",
  });
  save();
  ui.signinErrors = {};
  ui.signinSubmitted = true;
  ui.signinDraft = { signinNameInput: "", signinEmailInput: "" };
  ui.signinEmailVerified = false;
  ui.signinCodeSent = false;
  ui.signinEmailCode = null;
  render();
}
async function handleSubmitTeacherSigninForm() {
  const values = {
    signinNameInput: document.getElementById("signinNameInput").value.trim(),
    signinFacultyIdInput: document.getElementById("signinFacultyIdInput").value.trim(),
    signinEmailInput: document.getElementById("signinEmailInput").value.trim(),
    signinPasswordInput: document.getElementById("signinPasswordInput").value,
    signinConfirmInput: document.getElementById("signinConfirmInput").value,
  };
  ui.signinDraft.signinNameInput = values.signinNameInput;
  ui.signinDraft.signinFacultyIdInput = values.signinFacultyIdInput;
  ui.signinDraft.signinEmailInput = values.signinEmailInput;
  const errors = {};
  if (!values.signinNameInput) errors.signinNameInput = "Enter your full name.";
  if (!values.signinFacultyIdInput) errors.signinFacultyIdInput = "Enter your Faculty ID.";
  else if ((STATE.teacherAccounts || []).some((a) => a.facultyId === values.signinFacultyIdInput)) errors.signinFacultyIdInput = "An account already exists for this Faculty ID.";
  if (!values.signinEmailInput) errors.signinEmailInput = "Enter your email.";
  else if (!EMAIL_RE.test(values.signinEmailInput)) errors.signinEmailInput = "Enter a valid email address.";
  if (!values.signinPasswordInput) errors.signinPasswordInput = "Create a password.";
  else if (values.signinPasswordInput.length < 6) errors.signinPasswordInput = "Use at least 6 characters.";
  if (!values.signinConfirmInput) errors.signinConfirmInput = "Confirm your password.";
  else if (values.signinConfirmInput !== values.signinPasswordInput) errors.signinConfirmInput = "Passwords don't match.";
  const photoFile = pendingFileContext && pendingFileContext.type === "teacher-id-photo" ? pendingFileContext.file : null;
  if (!photoFile) errors.teacherIdPhoto = "Take a photo of your Faculty ID with your face.";
  if (Object.keys(errors).length) {
    ui.signinErrors = errors;
    return render();
  }
  const entry = {
    id: genId("ta"),
    name: values.signinNameInput,
    department: "",
    facultyId: values.signinFacultyIdInput,
    email: values.signinEmailInput,
    password: values.signinPasswordInput,
    status: "Pending",
    active: false,
    idPhotoUrl: null,
    registrationDate: new Date().toISOString(),
    activityLog: [{ id: genId("log"), text: "Account created (self sign-up) — pending admin verification", date: new Date().toISOString() }],
  };
  STATE.teacherAccounts = STATE.teacherAccounts || [];
  STATE.teacherAccounts.push(entry);
  pendingFileContext = null;
  ui.teacherIdPhotoPreview = null;
  ui.signinErrors = {};
  ui.signinSubmitted = true;
  ui.signinDraft = { signinNameInput: "", signinEmailInput: "" };
  save();
  render();
  try {
    const { url } = await uploadFile(photoFile);
    entry.idPhotoUrl = url;
    save();
  } catch (e) {
    showToast("Photo upload failed — it won't be visible to the admin after reload.");
  }
}
function handleSubmitReport() {
  const category = document.getElementById("reportCategoryInput").value;
  const description = document.getElementById("reportDescriptionInput").value.trim();
  const errorEl = document.getElementById("reportError");
  if (!description) return void (errorEl.textContent = "Describe what happened.");
  STATE.reports.push({ id: genId("rep"), category, description, status: "Received", date: new Date().toISOString() });
  save();
  ui.modal = { type: "reportConfirm", category };
  render();
}
function handleSaveAssignmentEdit(assignmentId) {
  const code = ui.modal.code;
  const title = document.getElementById("editAssignmentTitle").value.trim();
  const dateVal = document.getElementById("editAssignmentDeadline").value;
  const description = document.getElementById("editAssignmentDescription").value.trim();
  if (!title || !dateVal || !description) return showToast("Fill in all fields.");
  const deadline = new Date(`${dateVal}T09:00:00`).toISOString();
  STATE.teacherAssignmentEdits[code] = STATE.teacherAssignmentEdits[code] || {};
  STATE.teacherAssignmentEdits[code][assignmentId] = { title, deadline, description };
  save();
  closeModal();
  showToast("Assignment updated.");
}
function handleDeleteAssignment(code, assignmentId) {
  STATE.teacherDeletedAssignments[code] = STATE.teacherDeletedAssignments[code] || [];
  if (!STATE.teacherDeletedAssignments[code].includes(assignmentId)) STATE.teacherDeletedAssignments[code].push(assignmentId);
  save();
  render();
  showToast("Assignment deleted.");
}
async function handleSaveNewAssignment() {
  const code = ui.modal.code;
  const title = document.getElementById("newAssignmentTitle").value.trim();
  const kind = document.getElementById("newAssignmentKind").value;
  const dateVal = document.getElementById("newAssignmentDeadline").value;
  const description = document.getElementById("newAssignmentDescription").value.trim();
  const errorEl = document.getElementById("newAssignmentError");
  if (!title || !dateVal || !description) return void (errorEl.textContent = "Fill in all fields.");
  const deadline = new Date(`${dateVal}T09:00:00`).toISOString();
  const file = pendingFileContext && pendingFileContext.type === "assignment-file" ? pendingFileContext.file : null;
  const a = { id: genId("ta"), title, kind, deadline, description };
  if (file) a.fileName = file.name;
  STATE.teacherExtraAssignments[code] = STATE.teacherExtraAssignments[code] || [];
  STATE.teacherExtraAssignments[code].push(a);
  pendingFileContext = null;
  save();
  closeModal();
  if (file) {
    try {
      const { url } = await uploadFile(file);
      a.fileUrl = url;
      save();
    } catch (e) {
      showToast("File upload failed — attachment won't persist after reload.");
    }
  }
  showToast(`Posted "${title}".`);
}
function handleSaveNewClass() {
  const subject = document.getElementById("newClassSubjectInput").value.trim();
  const schedule = document.getElementById("newClassScheduleInput").value.trim();
  const errors = {};
  if (!subject) errors.subject = "Enter a subject.";
  if (!schedule) errors.schedule = "Enter a schedule.";
  if (Object.keys(errors).length) {
    ui.modal = { type: "newClass", subject, schedule, errors };
    return render();
  }
  const code = genClassCode(subject);
  STATE.teacherClasses.push({ code, subject, schedule, teacher: TEACHER_NAME, assignments: [] });
  STATE.roster[code] = [];
  STATE.teacherComments[code] = {};
  STATE.teacherTickets[code] = [];
  STATE.teacherAssignmentEdits[code] = {};
  STATE.teacherExtraAssignments[code] = [];
  STATE.teacherDeletedAssignments[code] = [];
  save();
  ui.modal = { type: "classCreated", code, subject };
  render();
}
function handleTeacherViewSubmission(code, assignmentId, studentId) {
  if (studentId === "stu-maria") {
    const itemId = findSubmissionPortfolioItemId(code, assignmentId);
    if (itemId) return handleViewPortfolioItem(code, itemId);
    return showToast("File still uploading, or unavailable — try again in a moment.");
  }
  showToast("Demo student — no real file to preview.");
}
function handlePostTeacherComment(code, assignmentId, studentId) {
  const input = document.getElementById("teacherCommentInput");
  const text = input.value.trim();
  if (!text) return showToast("Write a comment first.");
  const comment = { id: genId("cmt"), author: TEACHER_NAME, text, date: new Date().toISOString() };
  if (studentId === "stu-maria") {
    STATE.comments[code] = STATE.comments[code] || {};
    STATE.comments[code][assignmentId] = STATE.comments[code][assignmentId] || [];
    STATE.comments[code][assignmentId].push(comment);
  } else {
    STATE.teacherComments[code] = STATE.teacherComments[code] || {};
    STATE.teacherComments[code][assignmentId] = STATE.teacherComments[code][assignmentId] || {};
    STATE.teacherComments[code][assignmentId][studentId] = STATE.teacherComments[code][assignmentId][studentId] || [];
    STATE.teacherComments[code][assignmentId][studentId].push(comment);
  }
  save();
  input.value = "";
  render();
  showToast("Comment posted.");
}
function findTeacherTicket(code, id, own) {
  const list = own ? STATE.tickets[code] : STATE.teacherTickets[code];
  return (list || []).find((t) => t.id === id) || null;
}
function handleDecideTicket(code, id, own, status) {
  const t = findTeacherTicket(code, id, own);
  if (!t || t.status !== "Pending") return;
  t.status = status;
  save();
  render();
  showToast(`Ticket ${status.toLowerCase()}.`);
}
function handleSendTicketMessage(code, id, own) {
  const input = document.getElementById("ticketChatInput");
  const text = input.value.trim();
  if (!text) return;
  const t = findTeacherTicket(code, id, own);
  if (!t) return;
  t.messages = t.messages || [];
  t.messages.push({ author: "teacher", text, date: new Date().toISOString() });
  save();
  render();
}
function handleConfirmCloseTicket(code, id, own) {
  const t = findTeacherTicket(code, id, own);
  if (!t) return closeModal();
  t.status = "Closed";
  save();
  closeModal();
  showToast("Ticket closed.");
}
function handleSetAccountStatus(id, status) {
  const t = STATE.teacherAccounts.find((a) => a.id === id);
  if (!t || t.status !== "Pending") return;
  t.status = status;
  const now = new Date().toISOString();
  t.activityLog = t.activityLog || [];
  t.activityLog.push({ id: genId("log"), text: `${status} by admin`, date: now });
  STATE.adminActivity.push({ id: genId("aact"), text: `${t.name} ${status.toLowerCase()}`, date: now });
  save();
  render();
  showToast(`${t.name} ${status.toLowerCase()}.`);
}
function handleSaveResetTeacherPassword(id) {
  const t = STATE.teacherAccounts.find((a) => a.id === id);
  if (!t) return closeModal2();
  const current = document.getElementById("resetCurrentPasswordInput").value;
  const next = document.getElementById("resetNewPasswordInput").value;
  const confirm = document.getElementById("resetConfirmPasswordInput").value;
  const errors = {};
  if (current !== STATE.adminPassword) errors.current = "Current password is incorrect.";
  if (!next) errors.next = "Enter a new password.";
  else if (next.length < 6) errors.next = "Use at least 6 characters.";
  if (!confirm) errors.confirm = "Confirm the new password.";
  else if (confirm !== next) errors.confirm = "Passwords don't match.";
  if (Object.keys(errors).length) {
    ui.modal2 = { type: "resetTeacherPassword", id, errors };
    return render();
  }
  t.resetPassword = next;
  const now = new Date().toISOString();
  t.activityLog = t.activityLog || [];
  t.activityLog.push({ id: genId("log"), text: "Password reset by admin", date: now });
  STATE.adminActivity.push({ id: genId("aact"), text: `Password reset for ${t.name}`, date: now });
  save();
  closeModal2();
  showToast(`Password reset for ${t.name}.`);
}
function handleApplyAccountChanges(id) {
  const t = STATE.teacherAccounts.find((a) => a.id === id);
  const m = ui.modal;
  if (!t || !m) return;
  const now = new Date().toISOString();
  const entries = [];
  if (!!t.suspended !== !!m.suspended) entries.push(m.suspended ? "Account suspended by admin" : "Account unsuspended by admin");
  if (t.active !== m.activeStaged) entries.push(m.activeStaged ? "Marked Active by admin" : "Marked Inactive by admin");
  t.suspended = m.suspended;
  t.active = m.activeStaged;
  t.activityLog = t.activityLog || [];
  entries.forEach((text) => {
    t.activityLog.push({ id: genId("log"), text, date: now });
    STATE.adminActivity.push({ id: genId("aact"), text: `${t.name}: ${text.toLowerCase()}`, date: now });
  });
  save();
  render();
  showToast(entries.length ? "Changes applied." : "No changes to apply.");
}
async function handleSaveNewDepartment() {
  const department = document.getElementById("newDeptDepartmentInput").value.trim();
  const course = document.getElementById("newDeptCourseInput").value.trim();
  const major = document.getElementById("newDeptMajorInput").value.trim();
  const m = ui.modal;
  const errorEl = document.getElementById("newDeptError");
  if (!department || !course) return void (errorEl.textContent = "Fill in both fields.");
  const file = pendingFileContext && pendingFileContext.type === "department-image" ? pendingFileContext.file : null;
  if (!file) return void (errorEl.textContent = "Upload an image.");
  const dept = { id: genId("dept"), department, course, major, imageUrl: m.previewUrl };
  STATE.departments = [...STATE.departments, dept];
  pendingFileContext = null;
  ui.modal = null;
  save();
  render();
  showToast(`Added "${department}".`);
  try {
    const { url } = await uploadFile(file);
    dept.imageUrl = url;
    save();
  } catch (e) {
    showToast("Upload failed — image won't persist after reload.");
  }
}
function handleUpdateAdminPassword() {
  const current = document.getElementById("currentPasswordInput").value;
  const next = document.getElementById("newPasswordInput").value;
  const confirm = document.getElementById("confirmPasswordInput").value;
  const errors = {};
  if (current !== STATE.adminPassword) errors.current = "Current password is incorrect.";
  if (!next) errors.next = "Enter a new password.";
  else if (next.length < 6) errors.next = "Use at least 6 characters.";
  if (!confirm) errors.confirm = "Confirm your new password.";
  else if (confirm !== next) errors.confirm = "Passwords don't match.";
  if (Object.keys(errors).length) {
    ui.modal = { type: "changePassword", errors };
    return render();
  }
  STATE.adminPassword = next;
  save();
  closeModal();
  showToast("Password updated.");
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
  } else if (ctx.type === "teacher-id-photo") {
    pendingFileContext = { ...ctx, file };
    ui.teacherIdPhotoPreview = URL.createObjectURL(file);
    render();
  } else if (ctx.type === "department-image") {
    pendingFileContext = { ...ctx, file };
    ui.modal = { type: "newDepartment", department: ctx.department, course: ctx.course, major: ctx.major, previewUrl: URL.createObjectURL(file) };
    render();
  } else if (ctx.type === "assignment-file") {
    pendingFileContext = { ...ctx, file };
    ui.modal = { type: "newAssignment", code: ctx.code, title: ctx.title, kind: ctx.kind, deadline: ctx.deadline, description: ctx.description, fileName: file.name };
    render();
  }
}
async function handleConfirmSubmitWork() {
  const ctx = pendingFileContext;
  if (!ctx || !ctx.file) return closeModal();
  const { code, assignmentId, file } = ctx;
  const assignment = findAssignment(code, assignmentId);
  STATE.submissions[code] = STATE.submissions[code] || {};
  STATE.submissions[code][assignmentId] = { fileName: file.name, submittedAt: new Date().toISOString() };
  const item = { id: genId("port"), source: "submission", assignmentId, title: assignment.title, kind: assignment.kind, fileName: file.name, date: new Date().toISOString() };
  STATE.portfolio[code] = STATE.portfolio[code] || [];
  STATE.portfolio[code].push(item);
  pendingFileContext = null;
  ui.modal = { type: "submitConfirm", noun: (KIND_META[assignment.kind] || KIND_META.other).noun, title: assignment.title };
  save();
  render();
  try {
    const { url } = await uploadFile(file);
    item.fileUrl = url;
    save();
  } catch (e) {
    showToast("Upload failed — file won't be viewable after reload.");
  }
}
function findSubmissionPortfolioItemId(code, assignmentId) {
  const item = (STATE.portfolio[code] || []).find((i) => i.source === "submission" && i.assignmentId === assignmentId);
  return item ? item.id : null;
}
function handleUsePortfolioItem(code, assignmentId, itemId) {
  const sourceItem = (STATE.portfolio[code] || []).find((i) => i.id === itemId);
  const assignment = findAssignment(code, assignmentId);
  if (!sourceItem || !assignment) return closeModal();
  STATE.submissions[code] = STATE.submissions[code] || {};
  STATE.submissions[code][assignmentId] = { fileName: sourceItem.fileName, submittedAt: new Date().toISOString() };
  const list = STATE.portfolio[code] || [];
  const item = {
    id: genId("port"),
    source: "submission",
    assignmentId,
    title: assignment.title,
    kind: assignment.kind,
    fileName: sourceItem.fileName,
    fileUrl: sourceItem.fileUrl,
    date: new Date().toISOString(),
    sortOrder: list.length,
  };
  STATE.portfolio[code] = [...list, item];
  ui.modal = { type: "submitConfirm", noun: (KIND_META[assignment.kind] || KIND_META.other).noun, title: assignment.title };
  save();
  render();
}
async function handleSavePortfolioUpload() {
  const ctx = pendingFileContext;
  const file = ctx && ctx.file;
  if (!file) return closeModal();
  const code = ctx.code;
  const title = document.getElementById("portfolioTitleInput").value.trim() || file.name;
  const kind = document.getElementById("portfolioKindInput").value;
  const item = { id: genId("port"), source: "upload", title, kind, fileName: file.name, date: new Date().toISOString() };
  if (code) {
    item.sortOrder = (STATE.portfolio[code] || []).length;
    STATE.portfolio[code] = STATE.portfolio[code] || [];
    STATE.portfolio[code].push(item);
  } else {
    item.sortOrder = STATE.mainPortfolio.length;
    item.origin = null;
    STATE.mainPortfolio = [...STATE.mainPortfolio, item];
  }
  pendingFileContext = null;
  ui.modal = null;
  save();
  render();
  showToast(`Added "${title}" to your portfolio.`);
  try {
    const { url } = await uploadFile(file);
    item.fileUrl = url;
    save();
  } catch (e) {
    showToast("Upload failed — file won't be viewable after reload.");
  }
}
function handleRemovePortfolio(code, itemId) {
  STATE.portfolio[code] = (STATE.portfolio[code] || []).filter((i) => i.id !== itemId);
  save();
  ui.modal = null;
  render();
}
function handleRemoveMainPortfolio(itemId) {
  STATE.mainPortfolio = STATE.mainPortfolio.filter((i) => i.id !== itemId);
  save();
  ui.modal = null;
  render();
}
function handleCopyToMainPortfolio(code, itemId) {
  const source = (STATE.portfolio[code] || []).find((i) => i.id === itemId);
  if (!source) return closeModal();
  const item = {
    id: genId("main"),
    title: source.title,
    kind: source.kind,
    fileName: source.fileName,
    fileUrl: source.fileUrl,
    date: new Date().toISOString(),
    sortOrder: STATE.mainPortfolio.length,
    origin: { code, itemId: source.id },
  };
  STATE.mainPortfolio = [...STATE.mainPortfolio, item];
  ui.modal = null;
  save();
  render();
  showToast(`Added "${item.title}" to your portfolio.`);
}
const DOC_VIEWER_KINDS = new Set(["presentation", "word", "excel"]);
function openFileViewer(item) {
  if (!item || !item.fileUrl) return showToast("File still uploading, or unavailable — try again in a moment.");
  const absoluteUrl = new URL(item.fileUrl, window.location.href).href;
  if (DOC_VIEWER_KINDS.has(item.kind)) {
    window.open(`https://docs.google.com/viewer?url=${encodeURIComponent(absoluteUrl)}&embedded=true`, "_blank");
  } else {
    window.open(absoluteUrl, "_blank");
  }
}
function handleViewPortfolioItem(code, itemId) {
  openFileViewer((STATE.portfolio[code] || []).find((i) => i.id === itemId));
}
function handleViewMainPortfolioItem(itemId) {
  openFileViewer(STATE.mainPortfolio.find((i) => i.id === itemId));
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
    else if (action === "class-category") { ui.classCategory = target.dataset.cat; render(); }
    else if (action === "copy-contact") {
      const value = target.dataset.value;
      navigator.clipboard.writeText(value).then(
        () => showToast(`Copied "${value}"`),
        () => showToast("Couldn't copy — copy it manually")
      );
    }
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
    else if (action === "view-main-portfolio-item") handleViewMainPortfolioItem(target.dataset.item);
    else if (action === "remove-main-portfolio") {
      const title = STATE.mainPortfolio.find((i) => i.id === target.dataset.item)?.title || "";
      ui.modal = { type: "removeConfirm", scope: "main", itemId: target.dataset.item, title };
      render();
    } else if (action === "confirm-remove-main-portfolio") handleRemoveMainPortfolio(target.dataset.item);
    else if (action === "add-from-uploaded") {
      ui.uploadedPickerSearch = "";
      ui.modal = { type: "addFromUploadedPicker" };
      render();
    } else if (action === "copy-to-main-portfolio") handleCopyToMainPortfolio(target.dataset.code, target.dataset.item);
    else if (action === "move-portfolio-item") {
      STATE.portfolio[code] = moveDisplayedItem("classPortfolioGrid", STATE.portfolio[code] || [], target.dataset.item, Number(target.dataset.dir));
      ui.portfolioSort[code] = "custom";
      save();
      render();
    } else if (action === "move-main-portfolio-item") {
      STATE.mainPortfolio = moveDisplayedItem("mainPortfolioGrid", STATE.mainPortfolio, target.dataset.item, Number(target.dataset.dir));
      save();
      render();
    }
    else if (action === "confirm-submit-work") handleConfirmSubmitWork();
    else if (action === "view-portfolio-item") handleViewPortfolioItem(code, target.dataset.item);
    else if (action === "view-assignment-reference-file") openFileViewer({ fileUrl: target.dataset.url, kind: target.dataset.kind });
    else if (action === "view-assignment") {
      const assignment = findAssignment(code, target.dataset.assignment);
      const submission = (STATE.submissions[code] || {})[target.dataset.assignment];
      ui.modal = { type: "assignmentDetails", code, assignment, submission, portfolioItemId: submission ? findSubmissionPortfolioItemId(code, target.dataset.assignment) : null };
      render();
    } else if (action === "submit-from-portfolio") {
      ui.modal = { type: "submitFromPortfolioPicker", code, assignmentId: target.dataset.assignment };
      render();
    } else if (action === "open-comments") {
      ui.modal = { type: "comments", code, assignmentId: target.dataset.assignment };
      render();
    } else if (action === "use-portfolio-item") handleUsePortfolioItem(code, target.dataset.assignment, target.dataset.item);
    else if (action === "toggle-open-ticket") { ui.showTicketForm[code] = true; render(); }
    else if (action === "open-ticket-picker") { ui.modal = { type: "openTicketPicker" }; render(); }
    else if (action === "pick-ticket-class") { ui.modal = null; navigate(`#/classes/${code}/tickets`); }
    else if (action === "cancel-ticket-form") { ui.showTicketForm[code] = false; ui.ticketErrors[code] = {}; render(); }
    else if (action === "submit-ticket") handleSubmitTicket(code);
    else if (action === "submit-report") handleSubmitReport();
    else if (action === "save-portfolio-upload") handleSavePortfolioUpload();
    else if (action === "cancel-portfolio-upload") closeModal();
    else if (action === "close-modal") closeModal();
    else if (action === "edit-avatar") {
      pendingFileContext = { type: "avatar" };
      const input = document.getElementById("hiddenFileInput");
      input.accept = "image/*";
      input.click();
    } else if (action === "sign-out") { ui.modal = { type: "signOutConfirm" }; render(); }
    else if (action === "confirm-sign-out") {
      if (verifierStream) {
        handleStopLiveScan();
        verifierStream.getTracks().forEach((t) => t.stop());
        verifierStream = null;
        verifierCameraOpen = false;
        verifierResult = null;
        verifierStatus = null;
      }
      ui.signedOut = true;
      ui.userRole = "student";
      saveSession();
      ui.authScreen = "login";
      ui.loginErrors = {};
      ui.loginDraft = { name: "" };
      ui.signinErrors = {};
      ui.signinSubmitted = false;
      ui.signinDraft = { signinNameInput: "", signinEmailInput: "" };
      ui.signinEmailVerified = false;
      ui.signinCodeSent = false;
      ui.signinEmailCode = null;
      ui.modal = null;
      location.hash = "";
      render();
    }
    else if (action === "teacher-top-tab") navigate(target.dataset.tab === "students" ? "#/teacher/classes/students" : "#/teacher/classes");
    else if (action === "teacher-tab") navigate(`#/teacher/classes/${code}/${target.dataset.tab}`);
    else if (action === "new-class") { ui.modal = { type: "newClass" }; render(); }
    else if (action === "save-new-class") handleSaveNewClass();
    else if (action === "view-submissions") {
      const a = findAssignment(code, target.dataset.assignment);
      ui.modal = { type: "assignmentSubmissions", code, assignmentId: a.id, title: a.title };
      render();
    }
    else if (action === "open-ticket-from-info") { ui.modal = null; navigate(`#/teacher/classes/${code}/tickets`); }
    else if (action === "view-student-full-info") {
      const sid = target.dataset.student;
      ui.modal = { type: "studentFullInfo", code, studentId: sid, studentName: studentName(sid) };
      render();
    }
    else if (action === "edit-assignment") {
      ui.modal = { type: "editAssignment", code, assignment: findAssignment(code, target.dataset.assignment) };
      render();
    }
    else if (action === "save-assignment-edit") handleSaveAssignmentEdit(target.dataset.assignment);
    else if (action === "delete-assignment") handleDeleteAssignment(target.dataset.code, target.dataset.assignment);
    else if (action === "new-assignment") { ui.modal = { type: "newAssignment", code }; render(); }
    else if (action === "save-new-assignment") handleSaveNewAssignment();
    else if (action === "teacher-view-submission") handleTeacherViewSubmission(target.dataset.code, target.dataset.assignment, target.dataset.student);
    else if (action === "open-teacher-comment") {
      const sid = target.dataset.student;
      ui.modal = { type: "teacherComments", code: target.dataset.code, assignmentId: target.dataset.assignment, studentId: sid, studentName: studentName(sid) };
      render();
    }
    else if (action === "post-teacher-comment") handlePostTeacherComment(target.dataset.code, target.dataset.assignment, target.dataset.student);
    else if (action === "approve-ticket") handleDecideTicket(target.dataset.code, target.dataset.id, target.dataset.own === "true", "Approved");
    else if (action === "deny-ticket") handleDecideTicket(target.dataset.code, target.dataset.id, target.dataset.own === "true", "Denied");
    else if (action === "open-ticket-chat") {
      ui.modal = { type: "ticketChat", code: target.dataset.code, id: target.dataset.id, own: target.dataset.own === "true" };
      render();
    }
    else if (action === "send-ticket-message") handleSendTicketMessage(target.dataset.code, target.dataset.id, target.dataset.own === "true");
    else if (action === "close-ticket") {
      ui.modal = { type: "closeTicketConfirm", code: target.dataset.code, id: target.dataset.id, own: target.dataset.own === "true" };
      render();
    }
    else if (action === "confirm-close-ticket") handleConfirmCloseTicket(target.dataset.code, target.dataset.id, target.dataset.own === "true");
    else if (action === "toggle-login-password") { ui.loginPasswordVisible = !ui.loginPasswordVisible; render(); }
    else if (action === "submit-login") handleSubmitLogin();
    else if (action === "show-signin-form") {
      ui.authScreen = "signinForm";
      ui.signinRole = "student";
      ui.signinErrors = {};
      ui.signinSubmitted = false;
      ui.signinDraft = { signinNameInput: "", signinEmailInput: "" };
      ui.signinEmailVerified = false;
      ui.signinCodeSent = false;
      ui.signinEmailCode = null;
      ui.teacherIdPhotoPreview = null;
      pendingFileContext = null;
      render();
    }
    else if (action === "set-signin-role") {
      ui.signinRole = target.dataset.role;
      ui.signinErrors = {};
      ui.teacherIdPhotoPreview = null;
      pendingFileContext = null;
      handleCloseTeacherPhotoCamera();
    }
    else if (action === "back-to-login") {
      ui.authScreen = "login";
      ui.signinSubmitted = false;
      handleCloseTeacherPhotoCamera();
    }
    else if (action === "submit-signin-form") handleSubmitSigninForm();
    else if (action === "open-teacher-photo-camera") handleOpenTeacherPhotoCamera();
    else if (action === "close-teacher-photo-camera") handleCloseTeacherPhotoCamera();
    else if (action === "capture-teacher-photo") handleCaptureTeacherPhoto();
    else if (action === "send-verify-code") handleSendVerifyCode();
    else if (action === "confirm-verify-code") handleConfirmVerifyCode();
    else if (action === "clear-admin-search") { ui.adminUserSearch = { name: "", department: "", facultyId: "" }; render(); }
    else if (action === "sort-admin-users") { ui.adminUserSort = target.dataset.sort; render(); }
    else if (action === "clear-teacher-student-search") { ui.teacherStudentSearch = ""; render(); }
    else if (action === "clear-teacher-roster-search") { ui.teacherRosterSearch = ""; render(); }
    else if (action === "open-teacher-account") {
      const t = STATE.teacherAccounts.find((a) => a.id === target.dataset.id);
      ui.modal = { type: "teacherAccountDetail", id: t.id, suspended: !!t.suspended, activeStaged: t.active };
      render();
    }
    else if (action === "approve-teacher-account") handleSetAccountStatus(target.dataset.id, "Approved");
    else if (action === "deny-teacher-account") handleSetAccountStatus(target.dataset.id, "Denied");
    else if (action === "toggle-suspend-staged") { ui.modal.suspended = !ui.modal.suspended; render(); }
    else if (action === "toggle-active-staged") { ui.modal.activeStaged = !ui.modal.activeStaged; render(); }
    else if (action === "reset-teacher-password") { ui.modal2 = { type: "resetTeacherPassword", id: target.dataset.id, errors: {} }; render(); }
    else if (action === "save-reset-teacher-password") handleSaveResetTeacherPassword(target.dataset.id);
    else if (action === "view-teacher-activity") { ui.modal2 = { type: "teacherActivityLog", id: target.dataset.id }; render(); }
    else if (action === "close-modal2") closeModal2();
    else if (action === "apply-account-changes") handleApplyAccountChanges(target.dataset.id);
    else if (action === "new-department") { ui.modal = { type: "newDepartment", department: "", course: "", previewUrl: null }; render(); }
    else if (action === "pick-department-image") {
      pendingFileContext = { type: "department-image", department: document.getElementById("newDeptDepartmentInput").value, course: document.getElementById("newDeptCourseInput").value, major: document.getElementById("newDeptMajorInput").value };
      const input = document.getElementById("hiddenFileInput");
      input.accept = "image/*";
      input.click();
    }
    else if (action === "save-new-department") handleSaveNewDepartment();
    else if (action === "pick-assignment-file") {
      pendingFileContext = {
        type: "assignment-file",
        code: ui.modal.code,
        title: document.getElementById("newAssignmentTitle").value,
        kind: document.getElementById("newAssignmentKind").value,
        deadline: document.getElementById("newAssignmentDeadline").value,
        description: document.getElementById("newAssignmentDescription").value,
      };
      const input = document.getElementById("hiddenFileInput");
      input.accept = "*";
      input.click();
    }
    else if (action === "change-password") { ui.modal = { type: "changePassword", errors: {} }; render(); }
    else if (action === "update-admin-password") handleUpdateAdminPassword();
    else if (action === "open-camera") handleOpenCamera();
    else if (action === "close-camera") handleCloseCamera();
    else if (action === "start-live-scan") handleStartLiveScan();
    else if (action === "stop-live-scan") handleStopLiveScan();
  });

  document.getElementById("app").addEventListener("input", (e) => {
    const el = e.target;
    const role = el.dataset.role;
    const setters = {
      "class-search": (v) => (ui.classSearch = v),
      "uploaded-picker-search": (v) => (ui.uploadedPickerSearch = v),
      "admin-search-name": (v) => (ui.adminUserSearch.name = v),
      "admin-search-department": (v) => (ui.adminUserSearch.department = v),
      "admin-search-facultyid": (v) => (ui.adminUserSearch.facultyId = v),
      "teacher-student-search": (v) => (ui.teacherStudentSearch = v),
      "teacher-roster-search": (v) => (ui.teacherRosterSearch = v),
    };
    if (!setters[role]) return;
    const pos = el.selectionStart;
    setters[role](el.value);
    render();
    const fresh = document.getElementById(el.id);
    if (fresh) {
      fresh.focus();
      fresh.setSelectionRange(pos, pos);
    }
  });

  document.getElementById("app").addEventListener("change", (e) => {
    const sortEl = e.target.closest('[data-role="portfolio-sort"]');
    if (sortEl) {
      ui.portfolioSort[sortEl.dataset.code] = sortEl.value;
      render();
    }
  });

  document.getElementById("hiddenFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    e.target.removeAttribute("capture");
    handleFileChosen(file);
  });

  window.addEventListener("hashchange", render);
}

initEventDelegation();
render();
