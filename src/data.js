// Every figure on the site comes from this file.
// Sources: Ekansh_Singh_Resume.pdf and public GitHub data (github.com/ekansh2010), read Nov 2026.

export const PROFILE = {
  name: "Ekansh Singh",
  role: "AI/ML Engineer",
  tagline: "I build real-time voice agents, computer-vision models and the full-stack products around them.",
  intro: "Final-year B.Tech student at VIT Bhopal, specialising in AI and machine learning. Previously a software engineering intern at Hughes Systique.",
  location: "Dehradun, India",
  school: "VIT Bhopal University",
  degree: "B.Tech, Computer Science (AI & ML)",
  years: "2023 – 2027",
  email: "ekansh.singh20105@gmail.com",
  phone: "+91 70171 26024",
  phoneHref: "tel:+917017126024",
  github: "https://github.com/ekansh2010",
  linkedin: "https://linkedin.com/in/ekansh-singh-005887289",
  resume: "/Ekansh_Singh_Resume.pdf",
  photo: "/profile-studio.png",
};

// The page is a descent through six floors. Each floor has its own light.
export const SECTIONS = [
  { id: "status", n: "B1", title: "Status", label: "About", color: "#5fb2ff" },
  { id: "arsenal", n: "B2", title: "Arsenal", label: "Skills", color: "#8a86ff" },
  { id: "gates", n: "B3", title: "Gates", label: "Projects", color: "#a77bff" },
  { id: "quests", n: "B4", title: "Quest log", label: "Experience", color: "#f0c46a" },
  { id: "inventory", n: "B5", title: "Inventory", label: "Education", color: "#c99bff" },
  { id: "final", n: "B6", title: "Final gate", label: "Contact", color: "#ff5f3d" },
];
export const SURFACE_COLOR = "#6aa8ff";

// Gate colour by rank: blue, violet, gold, ember red.
export const RANK_COLOR = { S: "#ff5f3d", A: "#f0c46a", B: "#a77bff", C: "#5fb2ff" };

// Rank = scope of the build, not a self-rating. Legend is shown on the projects chapter.
export const RANKS = {
  S: "Deployed full-stack app with an automated test suite",
  A: "Real-time system across several components",
  B: "Focused model or production-style site",
  C: "Learning build",
};

export const PROJECTS = [
  {
    slug: "phantom-veil",
    commits: 12,
    title: "Phantom Veil",
    rank: "S",
    year: "2026",
    kind: "Full-stack web app",
    oneLine: "A horror film catalogue with search, watchlists, accounts and an admin console.",
    live: "https://phantom-veil-omega.vercel.app",
    source: "https://github.com/ekansh2010/phantom-veil-haunts",
    image: "/phantomveil-preview.png",
    stack: ["React 18", "TypeScript", "Express", "MongoDB", "Vitest"],
    metrics: [
      { value: 1000, prefix: "≈ ", label: "Horror titles imported from TMDB (about)" },
      { value: 29, label: "REST endpoints" },
      { value: 5, label: "Sub-genre collections" },
      { value: 12, label: "Commits" },
    ],
    brief:
      "A catalogue site for horror films and shows. The first version called a Supabase project that no longer existed, so every login, profile and watchlist call failed. I rebuilt the backend on MongoDB and moved the catalogue to TMDB.",
    built: [
      "Imports about 1,000 popular horror films from TMDB, with idempotent upserts and a daily refresh job on Vercel Cron.",
      "Falls back to a bundled catalogue plus TVmaze shows when no TMDB key is set, so the site never goes blank.",
      "Accounts with single-use, 1-hour password-reset tokens and token revocation on logout.",
      "Browse with sub-genre, decade, rating and sort filters, plus infinite scroll.",
      "Admin console for catalogue CRUD, most-watchlisted stats and user roles.",
    ],
    flow: ["React SPA", "Express routes", "Zod validation", "Services", "MongoDB"],
  },
  {
    slug: "eerie-echoes",
    commits: 23,
    title: "Eerie Echoes",
    rank: "S",
    year: "2026",
    kind: "Full-stack publishing platform",
    oneLine: "A gothic fiction platform with AI-generated covers, comments and moderation.",
    live: "https://eerie-echoes.vercel.app",
    source: "https://github.com/ekansh2010/eerie-echoes-haunting-story-teller",
    image: "/eerie-preview.png",
    stack: ["React 18", "TypeScript", "Express 5", "MongoDB", "Pollinations AI"],
    metrics: [
      { value: 315, label: "Automated tests (308 API + 7 UI)" },
      { value: 29, label: "ESLint errors fixed with real types" },
      { value: 12, label: "bcrypt cost factor (raised from 10)" },
      { value: 23, label: "Commits" },
    ],
    brief:
      "Readers publish and listen to short horror stories. Each story gets a cover generated through the Pollinations AI API. Most of the work went into making it safe to run publicly.",
    built: [
      "Closed an account-takeover path: password reset now needs an emailed, single-use token that expires in 1 hour.",
      "Tokens are stored as SHA-256 hashes, and a reset revokes every existing session.",
      "File uploads are checked by magic bytes, capped at 4 MB, and served with a sandboxing CSP.",
      "Fixed a seeder that deleted all stories on boot, and made likes atomic so counts can't drift.",
      "Wrote 315 tests with Vitest, Supertest and an in-memory MongoDB.",
    ],
    flow: ["React + TanStack Query", "Express 5 API", "JWT + rate limits", "MongoDB", "Pollinations AI"],
  },
  {
    slug: "helen",
    commits: 15,
    title: "Helen",
    rank: "A",
    year: "2025",
    kind: "Real-time voice assistant",
    oneLine: "A voice assistant that talks in real time, searches the web and runs desktop tasks.",
    live: null,
    source: "https://github.com/ekansh2010/AI-Assistant-Helen",
    image: "/helen-preview.png",
    stack: ["Python", "LiveKit Agents", "Gemini Realtime", "Next.js 15", "Mem0"],
    metrics: [
      { value: 3, label: "Spoken languages (Hindi, English, Hinglish)" },
      { value: 2, label: "Live tool APIs (weather, web search)" },
      { value: 2, label: "Runtimes (Python agent + Next.js client)" },
      { value: 15, label: "Commits" },
    ],
    brief:
      "A voice-to-voice assistant. The agent runs on LiveKit Agents with LLM tool calling. The client is a Next.js dashboard that shows when Helen is listening, thinking or speaking.",
    built: [
      "Fully asyncio-based agent, so tool calls run without blocking the audio stream.",
      "Tools for weather, Google web search, local time by location, and opening Windows apps.",
      "Long-term memory through Mem0, so context survives restarts.",
      "Background folder indexing with cache invalidation for instant file lookups.",
    ],
    flow: ["Microphone", "LiveKit room", "Python agent", "Tool calls", "Voice reply"],
  },
  {
    slug: "aurolis",
    commits: null, // private repo
    title: "Aurolis",
    rank: "B",
    year: "2026",
    kind: "Music streaming web app",
    oneLine: "A music streaming app with mood-based discovery, song uploads and a custom audio player.",
    live: null,
    source: null,
    image: "/aurolis-preview.png",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    metrics: [
      { value: 5, label: "Tools in the stack" },
      { value: 4, label: "Core features" },
    ],
    brief:
      "A full-stack music streaming web app. Listeners browse by mood, upload their own songs, and play everything through a custom audio player, with Supabase as the backend.",
    built: [
      "Mood-based playlist discovery.",
      "A song upload flow in a modal, with uploads stored in Supabase.",
      "Custom React hooks for audio playback: play, pause, seek and queue.",
      "Real-time database integration through Supabase.",
    ],
    flow: ["Next.js UI", "Audio hooks", "Supabase API", "Postgres + storage"],
  },
  {
    slug: "aniplanet",
    commits: null, // private repo
    title: "AniPlanet",
    rank: "B",
    year: "2026",
    kind: "Anime streaming platform",
    oneLine: "An anime streaming and discovery site with episode bookmarks, genre and season filters, and watchlists.",
    live: null,
    source: null,
    image: "/aniplanet-preview.png",
    stack: ["React 18", "TypeScript", "Node.js", "Express", "Tailwind CSS"],
    metrics: [
      { value: 5, label: "Tools in the stack" },
      { value: 4, label: "Core features" },
    ],
    brief:
      "A full-stack anime streaming and discovery platform: a React front end over a Node.js and Express REST API, with responsive, animated UI.",
    built: [
      "HD video playback with an episode picker.",
      "Episode bookmarking, so viewers can pick up where they left off.",
      "Search plus genre and season filters.",
      "Personal watchlists for each user.",
    ],
    flow: ["React SPA", "REST API", "Express services", "Catalogue + watchlists"],
  },
  {
    slug: "foot-ulcer-detection",
    commits: 2,
    title: "Foot Ulcer Detection",
    rank: "B",
    year: "2025",
    kind: "Medical image classifier",
    oneLine: "A ResNet50 classifier for early screening of diabetic foot ulcers.",
    live: null,
    source: "https://github.com/ekansh2010/Diabetic-foot-ulcer-detection-model",
    image: "/dfud-preview.png",
    stack: ["Python", "TensorFlow", "Keras"],
    metrics: [
      { value: 90, suffix: "%", label: "Validation accuracy" },
      { value: 50, label: "Layers in the ResNet50 backbone" },
      { value: 3, label: "Extra metrics checked (precision, recall, F1)" },
    ],
    brief:
      "A transfer-learning classifier that flags diabetic foot ulcers from images, meant to support early diagnosis.",
    built: [
      "ResNet50 pre-trained on ImageNet, with a new classification head.",
      "Data augmentation to make up for a small medical dataset.",
      "Judged on precision, recall and F1 as well as accuracy before finalising.",
    ],
    flow: ["Foot image", "Augmentation", "ResNet50", "Classifier head", "Ulcer / healthy"],
  },
  {
    slug: "outpro",
    commits: 1,
    title: "Outpro.India",
    rank: "B",
    year: "2026",
    kind: "Corporate website",
    oneLine: "A statically generated company site built around the client's real KPIs.",
    live: null,
    source: "https://github.com/ekansh2010/Outpro",
    image: null,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    metrics: [
      { value: 6, label: "Pages shipped" },
      { value: 2, label: "Routes stubbed for later (Blog, Careers)" },
      { value: 3, label: "Typefaces, self-hosted at build" },
    ],
    brief:
      "A corporate site for Outpro. Instead of a generic template, the design centres on an 'Engagement Ledger' panel that shows the client's actual operating metrics.",
    built: [
      "Home, About, Services, Portfolio, Testimonials and Contact pages, statically generated.",
      "Custom design tokens rather than default Tailwind colours.",
      "Docs for architecture, database schema, user manual and maintenance.",
    ],
    flow: ["Content files", "Next.js App Router", "Static build", "CDN"],
  },
  {
    slug: "quickhire",
    commits: 3,
    title: "QuickHire",
    rank: "C",
    year: "2026",
    kind: "Job portal (Unlox internship)",
    oneLine: "A single-page job board for students and freshers.",
    live: null,
    source: "https://github.com/ekansh2010/Quickhire",
    image: null,
    stack: ["React", "React Router", "Vite"],
    metrics: [
      { value: 3, label: "Routes (home, jobs, job detail)" },
      { value: 4, label: "Reusable components" },
    ],
    brief: "Built during the Unlox internship: search, category filters and a detail page with an apply flow.",
    built: [
      "Instant search and category filters over the job list.",
      "Job detail page with an apply action and confirmation.",
      "Component-based structure: Navbar, JobCard, SearchBar, FilterButtons.",
    ],
    flow: ["Job data", "Search + filter", "Job cards", "Detail page"],
  },
];

export const EXPERIENCE = [
  {
    org: "Hughes Systique Pvt. Ltd.",
    role: "Software Engineering Intern",
    when: "May – Jul 2026",
    type: "Internship",
    objectives: [
      "Built and extended core C++ modules for the Comcheck project, shipping into an established production codebase.",
      "Implemented XML parsing and schema validation for data moving through the system.",
      "Debugged and maintained existing modules to improve stability.",
    ],
    gained: ["C++", "XML", "Production codebases"],
  },
  {
    org: "Unlox",
    role: "Web Development Intern",
    when: "Dates TBC", // résumé has "[Add dates]"; fill in
    type: "Internship",
    objectives: [
      "Built full-stack apps with React, Node.js, Express and MongoDB: REST APIs, CRUD, auth and responsive UI.",
      "Shipped QuickHire, a job portal with JWT auth, search, filters and application management.",
      "Built a Dynamic Resume Builder with live preview and saved data.",
    ],
    gained: ["React", "Express", "MongoDB", "JWT"],
    link: { label: "QuickHire", slug: "quickhire" },
  },
  {
    org: "GDG on Campus, VIT Bhopal",
    role: "Event Team",
    when: "2026",
    type: "Club",
    active: true,
    objectives: ["Coordinated developer meetups and technical workshops on campus."],
    gained: ["Planning", "Coordination"],
  },
  {
    org: "GDG on Campus, VIT Bhopal",
    role: "Design Team",
    when: "2025",
    type: "Club",
    objectives: ["Designed event posters and visual assets for the chapter."],
    gained: ["Visual design"],
  },
];

export const CERTIFICATES = [
  { name: "OCI 2025 Certified Generative AI Professional", by: "Oracle", year: "May 2025" },
  { name: "Applied Machine Learning in Python", by: "University of Michigan", year: "2025" },
  { name: "Supervised ML: Regression & Classification", by: "Stanford Online", year: "2025" },
  { name: "Java Certified Foundations Associate", by: "Oracle", year: "2025" },
  { name: "Cloud Computing (NPTEL)", by: "IIT Kharagpur", year: "2025" },
];

// Kept short on purpose: only tools that appear in shipped work.
export const ARSENAL = [
  { group: "AI & ML", items: ["Python", "PyTorch", "TensorFlow", "OpenCV", "LiveKit Agents"] },
  { group: "Web", items: ["React", "TypeScript", "Next.js", "Express"] },
  { group: "Data", items: ["MongoDB", "Supabase"] },
  { group: "Shipping", items: ["Docker", "Git", "Vitest", "Vercel"] },
];

// Where each tool shows up. Names are matched loosely against project stacks.
const ALIASES = {
  React: ["React 18", "React"],
  TensorFlow: ["TensorFlow", "Keras"],
  Express: ["Express", "Express 5"],
  "Next.js": ["Next.js", "Next.js 15"],
  "Node.js": ["Node.js"],
};
export function projectsUsing(tool) {
  const names = ALIASES[tool] || [tool];
  return PROJECTS.filter(p => p.stack.some(s => names.includes(s)));
}
// Tools proven outside the listed projects.
export const TOOL_EVIDENCE = {
  Supabase: "Phantom Veil v1, later migrated to MongoDB",
  OpenCV: "Real-time Sudoku solver (on GitHub)",
  PyTorch: "Real-time Sudoku solver (on GitHub)",
  Docker: "Eerie Echoes ships as one container",
  Git: "Every repo",
  Vercel: "Phantom Veil, Eerie Echoes",
};

export const TOTALS = {
  projects: PROJECTS.length,
  live: PROJECTS.filter(p => p.live).length,
  commits: PROJECTS.reduce((n, p) => n + (p.commits || 0), 0),
  tests: 315,
  internships: 2,
  certificates: CERTIFICATES.length,
};

// ---- Copy and figures for the cinematic layout ----

// Intro paragraph that lights up word by word. *word* = serif italic accent.
export const INTRO =
  "I build software that *listens,* *sees* and *ships.* A voice assistant that answers in real time, a ResNet50 model that screens foot ulcers at 90% accuracy, and full-stack apps with 315 tests behind them. This summer I wrote production C++ at Hughes Systique.";

export const FACTS = [
  { k: "Now", v: "Final-year B.Tech, CSE (AI & ML), VIT Bhopal" },
  { k: "Before", v: "Software Engineering Intern, Hughes Systique" },
  { k: "Focus", v: "Voice agents, computer vision, full-stack products" },
  { k: "Based in", v: "Dehradun, India" },
];

// "By the numbers": every value is sourced above (projects, GitHub, résumé).
export const NUMBERS = [
  { v: "315", l: "automated tests written for Eerie Echoes" },
  { v: "~1,000", l: "horror titles imported from TMDB into Phantom Veil" },
  { v: "29", l: "REST endpoints in the Phantom Veil API" },
  { v: "90%", l: "validation accuracy on the foot ulcer classifier" },
  { v: "2", l: "apps live on the open web right now" },
  { v: "5", l: "certifications, from Oracle to Stanford Online" },
];

// Short stat rows shown under each internship chapter.
export const EXPERIENCE_STATS = {
  "Hughes Systique Pvt. Ltd.": [
    { v: "3", l: "Months on a production team" },
    { v: "C++", l: "Core Comcheck modules" },
    { v: "XML", l: "Parsing + schema validation" },
  ],
  Unlox: [
    { v: "2", l: "Apps shipped (QuickHire, Resume Builder)" },
    { v: "JWT", l: "Auth on the job portal" },
    { v: "4", l: "Reusable React components" },
  ],
};

// Skills split into two halves, like "build the system / ship the product".
export const SPLIT = [
  {
    h: "Models",
    sub: "What I train and run.",
    groups: [ARSENAL[0]],
  },
  {
    h: "Products",
    sub: "What I ship them inside.",
    groups: [ARSENAL[1], ARSENAL[2], ARSENAL[3]],
  },
];
