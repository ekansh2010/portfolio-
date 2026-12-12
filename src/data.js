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
  phone: "+91 74538 26026",
  phoneHref: "tel:+917453826026",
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
    commits: 14,
    tests: 184, // 160 API + 24 UI
    title: "Phantom Veil",
    rank: "S",
    year: "2026",
    kind: "Full-stack web app",
    oneLine: "A horror film catalogue with search, watchlists, accounts and an admin console.",
    live: "https://phantom-veil-haunts.vercel.app",
    source: "https://github.com/ekansh2010/phantom-veil-haunts",
    image: "/phantomveil-preview.png",
    stack: ["React 18", "TypeScript", "Express", "MongoDB", "Vitest"],
    metrics: [
      { value: 1000, prefix: "≈ ", label: "Horror titles imported from TMDB (about)" },
      { value: 29, label: "REST endpoints" },
      { value: 5, label: "Sub-genre collections" },
      { value: 14, label: "Commits" },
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
    commits: 27,
    tests: 331, // 325 API + 6 UI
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
      { value: 331, label: "Automated tests (325 API + 6 UI)" },
      { value: 29, label: "ESLint errors fixed with real types" },
      { value: 12, label: "bcrypt cost factor (raised from 10)" },
      { value: 27, label: "Commits" },
    ],
    brief:
      "Readers publish and listen to short horror stories. Each story gets a cover generated through the Pollinations AI API. Most of the work went into making it safe to run publicly.",
    built: [
      "Closed an account-takeover path: password reset now needs an emailed, single-use token that expires in 1 hour.",
      "Tokens are stored as SHA-256 hashes, and a reset revokes every existing session.",
      "File uploads are checked by magic bytes, capped at 4 MB, and served with a sandboxing CSP.",
      "Fixed a seeder that deleted all stories on boot, and made likes atomic so counts can't drift.",
      "Wrote 331 tests with Vitest, Supertest and an in-memory MongoDB.",
    ],
    flow: ["React + TanStack Query", "Express 5 API", "JWT + rate limits", "MongoDB", "Pollinations AI"],
  },
  {
    slug: "helen",
    commits: 19,
    title: "Helen",
    rank: "A",
    year: "2025",
    kind: "Real-time voice assistant",
    oneLine: "A voice assistant that talks in real time, searches the web and runs desktop tasks.",
    live: null,
    source: "https://github.com/ekansh2010/AI-Assistant-Helen",
    image: "/helen-preview.png",
    stack: ["Python", "LiveKit Agents", "Gemini Realtime", "MCP", "Next.js 15", "Mem0"],
    metrics: [
      { value: 3, label: "Spoken languages (Hindi, English, Hinglish)" },
      { value: 6, label: "Tools on its own MCP server" },
      { value: 3.1, suffix: " s", label: "Typical reply time (down from 12 s)" },
      { value: 19, label: "Commits" },
    ],
    brief:
      "A voice-to-voice assistant. The agent runs on LiveKit Agents with LLM tool calling. The client is a Next.js dashboard that shows when Helen is listening, thinking or speaking.",
    built: [
      "Fully asyncio-based agent, so tool calls run without blocking the audio stream.",
      "Tools for weather, Google web search, local time by location, and opening Windows apps.",
      "Its own MCP server (FastMCP) for notes, to-dos and system status, plus any extra MCP servers listed in a config file.",
      "Long-term memory through Mem0 with remember/recall tools and a local fallback, so context survives restarts and outages.",
      "Background folder indexing with cache invalidation for instant file lookups.",
      "Found why replies slowed down over a chat: audio now goes to Gemini only while you speak. Typical reply time fell from 12 s to 3.1 s, and missed replies from 5 in 16 to 0.",
    ],
    flow: ["Microphone", "LiveKit room", "Python agent", "Tool calls", "Voice reply"],
  },
  {
    slug: "aurolis",
    commits: 11, // private repo
    tests: 224, // 157 API + 67 UI
    title: "Aurolis",
    rank: "B",
    year: "2026",
    kind: "Mood-driven music streaming app",
    oneLine: "A music player where you draw a path across a mood map and get a setlist that travels from one feeling to the next.",
    live: "https://aurolis-flow.vercel.app",
    source: null,
    image: "/aurolis-preview.png",
    stack: ["React 18", "TypeScript", "Express 5", "MongoDB", "Tailwind CSS"],
    metrics: [
      { value: 1073, label: "Playable songs from Jamendo and iTunes" },
      { value: 224, label: "Automated tests (157 API + 67 UI)" },
      { value: 7, label: "Moods on the map" },
      { value: 11, label: "Commits" },
    ],
    brief:
      "A full-stack music app built around mood. Instead of picking a playlist, you drag a line from, say, melancholic to happy, and Aurolis builds a setlist that moves along that path.",
    built: [
      "Mood Map: songs are placed on a calm–energetic, heavy–bright plane; a drawn path is sampled and turned into a setlist with no repeats and no same-artist runs.",
      "Queue with play next, reorder and one-click radio, plus a full-screen player with a ring scrubber.",
      "Sleep timer that fades out gently, Ctrl+K search and commands, and full keyboard control.",
      "The queue, song, position and volume survive a reload; a listening 'aura' card can be saved as an image.",
      "Express 5 API on MongoDB with JWT auth and rate limits, deployed on Vercel.",
    ],
    flow: ["Mood path", "Setlist builder", "React player", "Express API", "MongoDB"],
  },
  {
    slug: "aniplanet",
    commits: 18, // private repo
    tests: 165,
    title: "AniPlanet",
    rank: "B",
    year: "2026",
    kind: "Anime discovery platform",
    oneLine: "An anime discovery site with live data from MyAnimeList, AniList and Kitsu, official free episodes and watchlists.",
    live: "https://aniplanet.vercel.app",
    source: null,
    image: "/aniplanet-preview.png",
    stack: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Tailwind CSS"],
    metrics: [
      { value: 3, label: "Live data sources (MyAnimeList, AniList, Kitsu)" },
      { value: 165, label: "Automated tests" },
      { value: 18, label: "Commits" },
    ],
    brief:
      "A cinematic, Japanese-inspired anime catalogue. A daily import fills MongoDB from MyAnimeList, and when the library runs short the API tops results up live from AniList and Kitsu.",
    built: [
      "Search and filters by genre, type, status, year and season, with an airing schedule.",
      "Free official episodes from Muse Asia and GUNDAM CHANNEL play in the site; other titles link to legal streams.",
      "Watchlists, recently watched, watch-party links and Ami, a chat helper that recommends from the catalogue.",
      "bcrypt + JWT logins, rate limiting, Zod validation and an admin role.",
    ],
    flow: ["Jikan import", "MongoDB library", "Next.js API routes", "AniList / Kitsu top-up", "React UI"],
  },
  {
    slug: "purrfect-match",
    title: "Purrfect Match",
    rank: "B",
    year: "2025",
    kind: "Pet adoption platform",
    oneLine: "A pet adoption site where people adopt and admins manage pets, vaccines and adoption requests.",
    live: null,
    source: null,
    image: null,
    stack: ["Next.js", "React", "Express", "MySQL", "Tailwind CSS"],
    metrics: [
      { value: 25, label: "REST endpoints" },
      { value: 7, label: "MySQL tables" },
      { value: 12, label: "Pages (public, auth and dashboards)" },
    ],
    brief:
      "A full-stack adoption platform. Visitors browse pets and start an adoption; admins review requests, keep vaccine records and follow adoption status on charts.",
    built: [
      "Express API on MySQL for pets, users, vaccines and adoption requests, with JWT auth and bcrypt passwords.",
      "Input checks with express-validator and photo uploads through Multer.",
      "Admin dashboard with adoption-status charts (Chart.js) and a notifications page.",
      "Separate dashboards for donors and NGOs, plus profile editing.",
    ],
    flow: ["Pet listing", "Adoption request", "Express API", "MySQL", "Admin review"],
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
    slug: "flood-risk",
    commits: 1,
    tests: 7,
    title: "Flood Risk Prediction",
    rank: "B",
    year: "2026",
    kind: "Data audit + explainable risk model",
    oneLine: "I rebuilt my old 99%-accuracy flood model, showed why that score was misleading, and replaced it with an explainable risk scorer.",
    live: null,
    source: "https://github.com/ekansh2010/Flood-prediction-model",
    image: "/flood-preview.png",
    stack: ["Python", "scikit-learn", "pandas", "Gemini"],
    metrics: [
      { value: 50000, label: "Rows audited" },
      { value: 5, label: "Models compared with 5-fold CV" },
      { value: 36, suffix: "×", label: "Lower error from one engineered feature" },
      { value: 7, label: "Automated tests" },
    ],
    brief:
      "The first version was a Keras network that reported about 99% accuracy. The rebuild found that the test set had also been used for validation, and that in every row of the dataset the target equals exactly 0.005 × the sum of the 20 factors. So the honest model is a linear one, and the real work is explaining the score.",
    built: [
      "Data audit that checks the file's SHA-256 and finds the exact formula behind the target.",
      "Fair comparison of a baseline, gradient boosting, an MLP and linear regression, with a 10,000-row test set used only once.",
      "Risk scorer that shows each factor's exact effect, gives Low / Moderate / High bands, and returns a range when some inputs are missing.",
      "Optional Gemini briefing that explains the computed numbers in plain English without inventing data.",
    ],
    flow: ["Raw CSV", "Audit", "Cross-validation", "Linear scorer", "Risk band + briefing"],
  },
  {
    slug: "outpro",
    commits: 2,
    title: "Outpro.India",
    rank: "B",
    year: "2026",
    kind: "Corporate website",
    oneLine: "A statically generated company site built around the client's real KPIs.",
    live: null,
    source: "https://github.com/ekansh2010/Outpro",
    image: null,
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    metrics: [
      { value: 8, label: "Sections (incl. Blog and Careers)" },
      { value: 5, label: "Service lines, each with a detail page" },
      { value: 3, label: "Typefaces, self-hosted at build" },
    ],
    brief:
      "A corporate site for Outpro. Instead of a generic template, the design centres on an 'Engagement Ledger' panel that shows the client's actual operating metrics.",
    built: [
      "Home, About, Services, Portfolio, Testimonials, Blog, Careers and Contact, statically generated, with detail pages for services, case studies, posts and roles.",
      "Contact form validated on the server and sent to HubSpot and/or a webhook.",
      "Per-page SEO metadata, a generated sitemap.xml and robots.txt, and Google Analytics 4 behind one environment variable.",
      "Custom design tokens rather than default Tailwind colours.",
      "Docs for architecture, database schema, user manual and maintenance.",
    ],
    flow: ["Content files", "Next.js App Router", "Static build", "CDN"],
  },
  {
    slug: "quickhire",
    commits: 6,
    title: "QuickHire",
    rank: "B",
    year: "2026",
    kind: "AI job board (started at Unlox)",
    oneLine: "A job board for students that reads your résumé and ranks the jobs that fit you.",
    live: "https://quickhire-ekansh.vercel.app",
    source: "https://github.com/ekansh2010/Quickhire",
    image: null,
    stack: ["React 19", "React Router 7", "Vite", "Gemini", "Vercel Functions"],
    metrics: [
      { value: 18, label: "Jobs in the matching index" },
      { value: 5, label: "Pages (jobs, detail, AI match, saved, applications)" },
      { value: 20, label: "AI calls per IP every 10 min (rate limit)" },
    ],
    brief:
      "Started as a job board during the Unlox internship and grew into a RAG matcher: paste or upload a résumé and it shortlists jobs by embedding similarity, then Gemini reranks them with a reason for each.",
    built: [
      "Résumé to structured profile, then embeddings and cosine similarity to shortlist jobs, then a Gemini rerank with a score and verdict.",
      "Résumé coach on every job page: fit summary, missing keywords, rewritten bullets and a short cover note.",
      "API key stays server-side in Vercel Functions; inputs are length-capped and PDFs limited to 2.5 MB.",
      "Search, filters and sort live in the URL, so every search can be shared; saved jobs and an applications tracker.",
    ],
    flow: ["Résumé", "Gemini profile", "Embeddings + cosine", "Gemini rerank", "Ranked jobs"],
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
    when: "Apr – Jul 2026",
    type: "Internship",
    objectives: [
      "Built full-stack apps with React, Node.js, Express and MongoDB: REST APIs, CRUD, auth and responsive UI.",
      "Shipped QuickHire, a job board with instant search, category filters and an apply flow.",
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
  "Next.js": ["Next.js", "Next.js 15", "Next.js 16"],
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
  Vercel: "Phantom Veil, Eerie Echoes, Aurolis, AniPlanet",
};

export const TOTALS = {
  projects: PROJECTS.length,
  live: PROJECTS.filter(p => p.live).length,
  commits: PROJECTS.reduce((n, p) => n + (p.commits || 0), 0),
  tests: PROJECTS.reduce((n, p) => n + (p.tests || 0), 0),
  internships: 2,
  certificates: CERTIFICATES.length,
};

// ---- Copy and figures for the cinematic layout ----

// Intro paragraph that lights up word by word. *word* = serif italic accent.
export const INTRO =
  "I build software that *listens,* *sees* and *ships.* A voice assistant that answers in real time, a ResNet50 foot-ulcer classifier with 90% validation accuracy, and full-stack apps with 900+ tests behind them. This summer I wrote production C++ at Hughes Systique.";

export const FACTS = [
  { k: "Now", v: "Final-year B.Tech, CSE (AI & ML), VIT Bhopal" },
  { k: "Before", v: "Software Engineering Intern, Hughes Systique" },
  { k: "Focus", v: "Voice agents, computer vision, full-stack products" },
  { k: "Based in", v: "Dehradun, India" },
];

// "By the numbers": every value is sourced above (projects, GitHub, résumé).
export const NUMBERS = [
  { v: "331", l: "automated tests written for Eerie Echoes" },
  { v: "~1,000", l: "horror titles imported from TMDB into Phantom Veil" },
  { v: "29", l: "REST endpoints in the Phantom Veil API" },
  { v: "90%", l: "validation accuracy on the foot ulcer classifier" },
  { v: "4", l: "apps live on the open web right now" },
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
    { v: "3", l: "Routes in the job board" },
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
