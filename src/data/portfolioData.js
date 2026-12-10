export const FRONTEND_SKILLS = [
  { name: "React.js", icon: "bxl-react", pct: 88 },
  { name: "JavaScript", icon: "bxl-javascript", pct: 85 },
  { name: "HTML5 & CSS3", icon: "bxl-html5", pct: 90 },
  { name: "Tailwind CSS", icon: "bxl-tailwind-css", pct: 84 },
  { name: "GSAP Motion", icon: "bx-cube", pct: 82 },
  { name: "Vite & Vercel", icon: "bx-bolt-circle", pct: 80 },
  { name: "REST APIs", icon: "bx-transfer-alt", pct: 82 },
];

export const BACKEND_SKILLS = [
  { name: "Node.js", icon: "bxl-nodejs", pct: 82 },
  { name: "Express.js", icon: "bx-server", pct: 84 },
  { name: "MongoDB", icon: "bx-data", pct: 80 },
  { name: "Appwrite", icon: "bx-cloud", pct: 78 },
  { name: "Core Java", icon: "bxl-java", pct: 80 },
  { name: "OOP", icon: "bx-shape-polygon", pct: 80 },
  { name: "Git & GitHub", icon: "bxl-git", pct: 84 },
  { name: "Cyber Hygiene", icon: "bx-shield-quarter", pct: 82 },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science Engineering",
  institution: "ABES Engineering College",
  location: "Ghaziabad, Uttar Pradesh",
  period: "2024 – 2028",
  status: "Currently Pursuing",
};

export const EXPERIENCE = [
  {
    company: "Neary",
    role: "Frontend Intern",
    mode: "Remote",
    period: "2026",
    highlights: [
      "Built an internal admin dashboard from scratch using React and JavaScript, reducing manual data-tracking effort by 40% with live metric monitoring.",
      "Tracked down and fixed existing website bugs, making the product smoother and more reliable for everyday users.",
    ],
  },
  {
    company: "IBM Cyber Security Virtual Internship",
    role: "Cyber Security Intern",
    mode: "Virtual",
    period: "2025",
    highlights: [
      "Completed hands-on training across 6+ core security areas including network safety, cryptography, malware analysis, and risk assessment.",
      "Evaluated 10+ real-world cyber attack scenarios using industry-standard threat detection frameworks.",
    ],
  },
];

export const CERTIFICATES = [
  {
    title: "JavaScript Developer Certification",
    issuer: "freeCodeCamp · 300+ hours of coursework",
    date: "Apr 2026",
  },
  {
    title: "IBM Cyber Security Virtual Internship",
    issuer: "Verified completion · security principles & threat analysis",
    date: "2025",
  },
];

export const SERVICES = [
  {
    num: "01",
    icon: "bx-server",
    titleTop: "Complete",
    titleItalic: "Web Apps",
    desc: "Everything from the screen you tap to the database that remembers it, built as one cohesive product.",
    backTitle: "Full-Stack Delivery",
    items: [
      "Fast, reliable server & database architecture",
      "Clean user accounts & secure login flows",
      "Real-time updates & smooth data syncing",
      "Live deployment ready for real users",
    ],
  },
  {
    num: "02",
    icon: "bx-palette",
    titleTop: "Expressive",
    titleItalic: "Interfaces",
    desc: "Clean, responsive screens with thoughtful motion that guide people naturally without clutter.",
    backTitle: "Design & Interaction",
    items: [
      "Mobile-first layouts that adapt to any screen",
      "Interactive React experiences that feel alive",
      "Clear typography & effortless navigation",
      "High performance & accessibility focus",
    ],
  },
  {
    num: "03",
    icon: "bx-shield-alt-2",
    titleTop: "Reliable",
    titleItalic: "Foundations",
    desc: "Built with security awareness and problem-solving discipline so products stay fast and dependable.",
    backTitle: "Security & Logic",
    items: [
      "Data protection & safe API handling",
      "Threat-aware engineering mindset",
      "Strong Java & algorithmic problem solving",
      "IBM Cyber Security certified",
    ],
  },
];

export const PROJECTS = [
  {
    id: "devroom",
    title: "DevRoom",
    subtitle: "Real-Time Team Collaboration Platform",
    category: ["fullstack"],
    badge: "REACT · APPWRITE · GSAP",
    previewImg: "/assets/img/devroom-preview.jpg",
    desc: "A shared digital workspace where teams organize projects, invite members with a link, get live updates, and brainstorm with a built-in AI assistant.",
    whatItDoes:
      "DevRoom gives teams one calm, real-time room to work together. You can spin up private project spaces, invite teammates via a shareable link, control who can edit what, get instant notifications, and use an embedded AI Workspace right alongside your tasks.",
    features: [
      "Private project rooms with role-based permissions for every team member",
      "Live notifications & one-click shareable invite links",
      "Built-in AI Workspace to brainstorm, debug, and move faster",
      "Clean, responsive interface with smooth motion",
    ],
    techStack: ["React", "Appwrite", "GSAP", "Tailwind CSS"],
    url: "https://devroom-zeta.vercel.app/",
  },
  {
    id: "curate",
    title: "Curate – Discover What Matters",
    subtitle: "Knowledge, Refined",
    category: ["fullstack", "tool"],
    badge: "DUAL-API SEARCH · 99+ LIGHTHOUSE",
    previewImg: "/assets/img/curate-preview.jpg",
    desc: "Type any topic and instantly get the highest-signal YouTube videos and GitHub repositories, ranked and clutter-free.",
    whatItDoes:
      "Searching for quality learning resources usually means sifting through dozens of noisy tabs. Curate searches both YouTube and GitHub in real time, ranks the most useful videos and codebases together, and presents them in a distraction-free reading layout.",
    features: [
      "Instant search across YouTube tutorials & GitHub repositories in one place",
      "Smart filtering & clean ranking so the best resources rise to the top",
      "Ultra-fast performance (99+ Lighthouse score) on desktop and mobile",
      "Zero ads, zero clutter. Built purely for focused discovery.",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Vercel"],
    url: "https://curate-discover-what-matters.vercel.app/",
  },
  {
    id: "tabvault",
    title: "TabVault",
    subtitle: "Declutter Your Browser Life",
    category: ["tool"],
    badge: "BROWSER WORKSPACE · 7+ FEATURES",
    previewImg: "/assets/img/tabvault-preview.jpg",
    desc: "Saves messy browser tabs into clean, searchable folders so you can close 50 tabs without losing your work.",
    whatItDoes:
      "Anyone who researches or builds online ends up with dozens of open tabs slowing down their browser. TabVault lets you save, group, search, remove duplicates, and restore entire tab sessions in a single click, right inside your browser.",
    features: [
      "Save, tag, and organize tabs into clean, searchable categories",
      "Automatic duplicate detection & one-click session restore",
      "Import & export backups anytime with Local Storage persistence",
      "Comfortable dark interface built for everyday focus",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    url: "https://tabvault-silk.vercel.app/",
  },
];
