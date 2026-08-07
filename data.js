// My StudyFolio — mock data (no backend). Dates are computed relative to "today"
// so the demo always looks current.

function daysFromNow(n) {
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

let STUDENT = {
  idNumber: "2023-04521",
  fullName: "Maria Isabel Santos",
  course: "BSIT",
  year: "3rd Year",
  block: "BSIT 3A",
  semester: "1st Semester",
  schoolYear: "2025–2026",
  department: "College of Computer Studies",
};
function blankStudentWorkspace() {
  return { joinedClasses: [], submissions: {}, portfolio: {}, mainPortfolio: [], comments: {}, tickets: {}, reports: [], classStatus: {}, avatarDataUrl: null };
}

// Kind of work being assigned/submitted.
const KIND_META = {
  presentation: { label: "Presentation (PPT)", noun: "presentation", accept: ".ppt,.pptx" },
  word: { label: "Word Document", noun: "document", accept: ".doc,.docx" },
  excel: { label: "Excel Spreadsheet", noun: "spreadsheet", accept: ".xls,.xlsx" },
  premiere: { label: "Video", noun: "video project", accept: "video/*,.prproj" },
  photoshop: { label: "Image", noun: "image design", accept: "image/*,.psd" },
  other: { label: "Other", noun: "file", accept: "*" },
};

// Every class a teacher has created. A student joins one by entering its code.
const CATALOG = [
  {
    code: "IT301-A",
    subject: "Web Systems and Technologies",
    teacher: "Prof. Angelo Cruz",
    schedule: "MWF 9:00–10:30 AM",
    assignments: [
      {
        id: "it301-a1",
        title: "Landing Page Mockup",
        kind: "photoshop",
        deadline: daysFromNow(5),
        description: "Design a high-fidelity landing page mockup for the course project's marketing site.",
      },
      {
        id: "it301-a2",
        title: "Client Requirements Deck",
        kind: "presentation",
        deadline: daysFromNow(2),
        description: "Prepare a slide deck summarizing the gathered client requirements for your capstone group.",
      },
      {
        id: "it301-a3",
        title: "Database Schema (ERD)",
        kind: "word",
        deadline: daysFromNow(-1),
        description: "Submit your entity-relationship diagram and normalization notes as a Word document.",
      },
    ],
  },
  {
    code: "IT305-B",
    subject: "Information Assurance and Security",
    teacher: "Prof. Liza Ramos",
    schedule: "TTH 1:00–2:30 PM",
    assignments: [
      {
        id: "it305-a1",
        title: "Risk Assessment Report",
        kind: "word",
        deadline: daysFromNow(6),
        description: "Complete a risk assessment report for the sample organization case study.",
      },
      {
        id: "it305-a2",
        title: "Vulnerability Scan Summary",
        kind: "excel",
        deadline: daysFromNow(9),
        description: "Tabulate vulnerability scan findings and remediation priority in a spreadsheet.",
      },
    ],
  },
  {
    code: "IT310-C",
    subject: "Systems Integration and Architecture",
    teacher: "Dr. Ramon Dizon",
    schedule: "MWF 1:00–2:30 PM",
    assignments: [
      {
        id: "it310-a1",
        title: "Integration Architecture Diagram",
        kind: "presentation",
        deadline: daysFromNow(4),
        description: "Present your proposed system integration architecture to the class.",
      },
      {
        id: "it310-a2",
        title: "API Test Plan",
        kind: "excel",
        deadline: daysFromNow(8),
        description: "Document your API test cases and expected results.",
      },
      {
        id: "it310-a3",
        title: "Demo Video Walkthrough",
        kind: "premiere",
        deadline: daysFromNow(12),
        description: "Record and edit a walkthrough video of your working prototype.",
      },
    ],
  },
  {
    code: "GNED08-A",
    subject: "Life and Works of Rizal",
    teacher: "Prof. Carmela Reyes",
    schedule: "TTH 10:00–11:30 AM",
    assignments: [
      {
        id: "gned08-a1",
        title: "Reaction Paper: Noli Me Tangere",
        kind: "word",
        deadline: daysFromNow(3),
        description: "Write a two-page reaction paper on the assigned chapters.",
      },
    ],
  },
];

// Teacher demo: Prof. Angelo Cruz teaches exactly one class in CATALOG.
const TEACHER_CODE = "IT301-A";
const DEFAULT_TEACHER_NAME = "Prof. Angelo Cruz";
let TEACHER_NAME = DEFAULT_TEACHER_NAME;
function blankTeacherWorkspace() {
  return { roster: {}, teacherSubmissions: {}, teacherComments: {}, teacherTickets: {}, teacherAssignmentEdits: {}, teacherExtraAssignments: {}, teacherDeletedAssignments: {}, teacherClasses: [] };
}
const MOCK_STUDENTS = [
  { id: "stu-2", name: "Juan Miguel Torres", idNumber: "2023-04522", block: "BSIT 2B" },
  { id: "stu-3", name: "Angela Mae Ramos", idNumber: "2023-04523", block: "BSIT 3A" },
  { id: "stu-4", name: "Carlos Dominic Villanueva", idNumber: "2023-04524", block: "BSIT 2B" },
  { id: "stu-5", name: "Faith Nicole Bautista", idNumber: "2023-04525", block: "BSIT 3A" },
  { id: "stu-6", name: "Rafael Santiago Cruz", idNumber: "2023-04526", block: "BSIT 1A" },
  { id: "stu-7", name: "Kristine Joy Manalo", idNumber: "2023-04527", block: "BSIT 2B" },
];

// Accounts awaiting Certificate of Matriculation verification (Verifier account demo).
const PENDING_ACCOUNTS = [
  { idNumber: "2023-04521", fullName: "Maria Isabel Santos", course: "BSIT", yearLevel: "3rd Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
  { idNumber: "2023-04522", fullName: "Juan Miguel Torres", course: "BSIT", yearLevel: "2nd Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
  { idNumber: "2023-04523", fullName: "Angela Mae Ramos", course: "BSIT", yearLevel: "3rd Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
  { idNumber: "2023-04524", fullName: "Carlos Dominic Villanueva", course: "BSIT", yearLevel: "2nd Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
  { idNumber: "2023-04525", fullName: "Faith Nicole Bautista", course: "BSIT", yearLevel: "3rd Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
  { idNumber: "2023-04526", fullName: "Rafael Santiago Cruz", course: "BSIT", yearLevel: "1st Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
  { idNumber: "2023-04527", fullName: "Kristine Joy Manalo", course: "BSIT", yearLevel: "2nd Year", schoolYear: "2025-2026", department: "College of Computer Studies", verified: false },
];

const ADMIN_NAME = "Admin";

// Staff login credentials (Teacher/Admin/Verifier have no self-registration flow, so these are fixed demo accounts).
const STAFF_ACCOUNTS = [
  { name: TEACHER_NAME, password: "teacher123", role: "teacher" },
  { name: "Admin", password: "Passmid", role: "admin" },
  { name: "Matriculation", password: "Password", role: "verifier" },
];
function findClass(code) {
  const norm = String(code).toLowerCase();
  return CATALOG.find((c) => c.code.toLowerCase() === norm) || (STATE.teacherClasses || []).find((c) => c.code.toLowerCase() === norm);
}
// Classes this teacher teaches: CATALOG's pre-seeded ones + any created via the
// Teacher Route "Create Class" flow.
function myTeacherClasses() {
  return CATALOG.filter((c) => c.teacher === TEACHER_NAME).concat(STATE.teacherClasses || []);
}
function genClassCode(subject) {
  const initials = subject
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
  let code;
  do {
    const digits = Math.floor(100 + Math.random() * 900);
    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    code = `${initials}${digits}-${letter}`;
  } while (findClass(code));
  return code;
}

// Merges CATALOG's hardcoded assignments with teacher-created ones and applies
// any teacher edits, so a teacher's changes show up on the student side too.
function classAssignments(code) {
  const cls = findClass(code);
  const base = cls ? cls.assignments : [];
  const extra = (STATE.teacherExtraAssignments || {})[code] || [];
  const deleted = (STATE.teacherDeletedAssignments || {})[code] || [];
  return base
    .concat(extra)
    .filter((a) => !deleted.includes(a.id))
    .map((a) => effectiveAssignment(code, a));
}
function effectiveAssignment(code, a) {
  const edits = ((STATE.teacherAssignmentEdits || {})[code] || {})[a.id];
  return edits ? { ...a, ...edits } : a;
}
function findAssignment(classCode, assignmentId) {
  return classAssignments(classCode).find((a) => a.id === assignmentId) || null;
}

// Seed state for a first-time visitor so every screen has something to show.
function seedState() {
  const now = Date.now();
  return {
    ...blankStudentWorkspace(),
    studentWorkspaces: {},
    activeStudentId: null,
    roster: {
      "IT301-A": ["stu-maria", ...MOCK_STUDENTS.map((s) => s.id)],
    },
    teacherSubmissions: {
      "IT301-A": {
        "it301-a1": {
          "stu-2": { fileName: "landing-mockup-torres.png", submittedAt: new Date(now - 86400000 * 3).toISOString() },
          "stu-3": { fileName: "landing-mockup-ramos.png", submittedAt: new Date(now - 86400000 * 2).toISOString() },
          "stu-5": { fileName: "landing-mockup-bautista.png", submittedAt: new Date(now - 86400000 * 4).toISOString() },
          "stu-6": { fileName: "landing-mockup-cruz.png", submittedAt: new Date(now - 86400000 * 1).toISOString() },
        },
        "it301-a2": {
          "stu-2": { fileName: "requirements-deck-torres.pptx", submittedAt: new Date(now - 86400000 * 2).toISOString() },
          "stu-4": { fileName: "requirements-deck-villanueva.pptx", submittedAt: new Date(now - 86400000 * 1).toISOString() },
          "stu-6": { fileName: "requirements-deck-cruz.pptx", submittedAt: new Date(now - 86400000 * 1).toISOString() },
        },
        "it301-a3": {
          "stu-3": { fileName: "erd-ramos.docx", submittedAt: new Date(now - 86400000 * 2).toISOString() },
          "stu-5": { fileName: "erd-bautista.docx", submittedAt: new Date(now - 86400000 * 3).toISOString() },
        },
      },
    },
    teacherComments: { "IT301-A": {} },
    teacherTickets: {
      "IT301-A": [
        {
          id: "ttix-seed-1",
          studentId: "stu-4",
          studentName: "Carlos Dominic Villanueva",
          number: 2,
          topic: "Deadline extension request",
          question: "Can we get a 1-day extension on the Client Requirements Deck? Our group had a scheduling conflict.",
          status: "Pending",
          date: new Date(now - 86400000 * 1).toISOString(),
          reply: null,
        },
        {
          id: "ttix-seed-2",
          studentId: "stu-7",
          studentName: "Kristine Joy Manalo",
          number: 3,
          topic: "File format question",
          question: "Is .png acceptable for the landing page mockup, or does it need to be a layered .psd?",
          status: "Pending",
          date: new Date(now - 86400000 * 2).toISOString(),
          reply: null,
        },
      ],
    },
    teacherAssignmentEdits: { "IT301-A": {} },
    teacherExtraAssignments: { "IT301-A": [] },
    teacherDeletedAssignments: { "IT301-A": [] },
    teacherClasses: [],
    teacherAccounts: [],
    departments: [],
    adminActivity: [],
    adminPassword: "Passmid",
    pendingAccounts: JSON.parse(JSON.stringify(PENDING_ACCOUNTS)),
    accounts: [],
    teacherWorkspaces: {},
    activeTeacherId: null,
  };
}
