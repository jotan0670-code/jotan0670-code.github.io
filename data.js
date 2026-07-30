// Student Route — mock data (no backend). Dates are computed relative to "today"
// so the demo always looks current.

function daysFromNow(n) {
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

const STUDENT = {
  idNumber: "2023-04521",
  fullName: "Maria Isabel Santos",
  course: "BSIT",
  year: "3rd Year",
  semester: "1st Semester",
  schoolYear: "2025–2026",
  department: "College of Computer Studies",
};

// Kind of work being assigned/submitted.
const KIND_META = {
  presentation: { label: "Presentation (PPT)", noun: "presentation", accept: ".ppt,.pptx" },
  word: { label: "Word Document", noun: "document", accept: ".doc,.docx" },
  excel: { label: "Excel Spreadsheet", noun: "spreadsheet", accept: ".xls,.xlsx" },
  premiere: { label: "Premiere (Video)", noun: "video project", accept: "video/*,.prproj" },
  photoshop: { label: "Photoshop (Image)", noun: "image design", accept: "image/*,.psd" },
  other: { label: "File", noun: "file", accept: "*" },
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

function findClass(code) {
  return CATALOG.find((c) => c.code.toLowerCase() === String(code).toLowerCase());
}

function findAssignment(classCode, assignmentId) {
  const cls = findClass(classCode);
  if (!cls) return null;
  return cls.assignments.find((a) => a.id === assignmentId) || null;
}

// Seed state for a first-time visitor so every screen has something to show.
function seedState() {
  const now = Date.now();
  return {
    joinedClasses: ["IT301-A", "GNED08-A"],
    submissions: {
      "GNED08-A": {
        "gned08-a1": { fileName: "rizal-reaction-paper.docx", submittedAt: new Date(now - 86400000 * 2).toISOString() },
      },
    },
    portfolio: {
      "IT301-A": [
        {
          id: "port-seed-1",
          source: "upload",
          title: "Old Portfolio Site Screenshot",
          kind: "photoshop",
          fileName: "portfolio-site-screenshot.png",
          date: new Date(now - 86400000 * 6).toISOString(),
        },
      ],
      "GNED08-A": [
        {
          id: "port-seed-2",
          source: "submission",
          assignmentId: "gned08-a1",
          title: "Reaction Paper: Noli Me Tangere",
          kind: "word",
          fileName: "rizal-reaction-paper.docx",
          date: new Date(now - 86400000 * 2).toISOString(),
        },
      ],
    },
    tickets: {
      "IT301-A": [
        {
          id: "tix-seed-1",
          number: 1,
          topic: "Clarification on rubric",
          question: "Will the ERD be graded on notation style or just correctness of relationships?",
          status: "Pending",
          date: new Date(now - 86400000 * 1).toISOString(),
        },
      ],
    },
    avatarDataUrl: null,
  };
}
