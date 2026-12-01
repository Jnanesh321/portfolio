/**
 * Projects & Systems Data Layer - Single Source of Truth
 */

const projects = [
  {
    id: 'obele',
    tier: 'featured',
    index: '01',
    title: 'O~Bele',
    subtitle: 'Peer-to-Peer Agricultural Equipment Rental Platform',
    category: 'Full-Stack Marketplace',
    role: 'Lead Backend & Platform Engineer',
    timeline: '2025 — Present',
    status: 'Live',
    github: 'https://github.com/Jnanesh321/Payaswini-O-Bele',
    liveUrl: 'https://obele.jnaneshsharma.xyz',
    overview:
      'Peer-to-peer agricultural equipment rental platform connecting machinery owners with smallholder farmers and certified operators across regional markets.',
    problem:
      'Idle farm machinery outside peak windows and fragmented manual bookings lacked verified operator enforcement and standardized confirmation SLAs.',
    solution:
      'Built a type-safe Next.js and TypeScript platform backed by Prisma, Neon PostgreSQL, and Firebase Authentication with an automated 4-hour operator confirmation SLA and escrow deposit lifecycle.',
    highlights: [
      '4-Hour Operator SLA: State-machine booking flow preventing silent fallback to uncertified operation.',
      'Relational Integrity: Normalized Prisma schema on Neon PostgreSQL for equipment, bookings, deposits, and operator assignments.',
      'Firebase Auth Integration: Role-aware authentication for equipment owners, operators, and renters.',
      'Multi-Tier Billing: Hourly and daily rental rate calculations factoring operator charges and security deposits.'
    ],
    metrics: [
      { label: 'Stack', value: 'Next.js / TS' },
      { label: 'Database', value: 'Neon Postgres' },
      { label: 'Booking SLA', value: '4 Hours' }
    ],
    architecture: [
      {
        title: 'Prisma + Neon PostgreSQL Schema',
        description: 'Transactional booking state transitions ensuring atomic inventory locking and deposit tracking.'
      },
      {
        title: 'Certified Operator SLA State Machine',
        description: 'Enforces a 4-hour confirmation window before payment capture, preventing unverified self-service fallback.'
      },
      {
        title: 'Firebase Authentication Layer',
        description: 'Stateless token verification guarding owner, operator, and renter endpoints.'
      }
    ],
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'Neon PostgreSQL', 'Firebase Auth'],
    sampleEndpoint: `// Booking SLA creation with Prisma transaction
const booking = await prisma.$transaction(async (tx) => {
  return tx.booking.create({
    data: {
      machineryId,
      renterId,
      requireOperator: true,
      slaExpiresAt: new Date(Date.now() + 4 * 3600 * 1000),
      status: 'PENDING_OPERATOR'
    }
  });
});`,
    cheers: 24
  },
  {
    id: 'prep4e',
    tier: 'featured',
    index: '02',
    title: 'Prep4E Learning Platform Backend',
    subtitle: 'Production Backend Engineering & Security Services (Akanksha Charitable Trust)',
    category: 'Production Backend',
    role: 'Software Intern',
    timeline: 'Jan 2026 — Jul 2026',
    status: 'Production',
    github: null,
    isPrivate: true,
    privateNote: 'Private Enterprise Repository (Akanksha Charitable Trust)',
    liveUrl: 'https://play.google.com/store/apps/details?id=dev.act.codex&hl=en_IN',
    overview:
      'Production backend infrastructure for Prep4E by Akanksha Charitable Trust (1K+ downloads, 4.7★ rating on Google Play), powering student authentication, gamification milestones, and push notification pipelines.',
    problem:
      'Authentication middleware needed stricter tamper rejection, students lacked automated streak reminders, and unindexed Firestore queries increased notification feed latency.',
    solution:
      'Hardened JWT verification interceptors, built an in-process Firebase Cloud Messaging (FCM) streak scheduler, extended user notification preference models, and added Jest unit test coverage.',
    highlights: [
      'JWT Security Hardening: Strict signature and payload validation rejecting tampered or malformed tokens.',
      'In-Process FCM Scheduler: Non-blocking cron worker dispatching localized streak and achievement push notifications.',
      'Firestore Indexing: Compound index optimization reducing notification query latency and read overhead.',
      'Unit Test Coverage: Jest suites covering auth edge cases, gamification triggers, and notification dispatch.'
    ],
    metrics: [
      { label: 'Google Play', value: '1K+ · 4.7★' },
      { label: 'Delivery', value: 'Firebase FCM' },
      { label: 'Auth', value: 'Hardened JWT' }
    ],
    architecture: [
      {
        title: 'JWT Tamper & Expiry Interceptor',
        description: 'Validates cryptographic signatures, token structure, and revocation state before route execution.'
      },
      {
        title: 'In-Process FCM Notification Scheduler',
        description: 'Lightweight scheduler evaluating user streak windows and dispatching targeted FCM payloads.'
      },
      {
        title: 'Firestore Compound Indexing',
        description: 'Restructured repository queries and composite indexes for low-latency notification reads.'
      }
    ],
    techStack: ['Node.js', 'Express.js', 'JWT Auth', 'Firebase FCM', 'Firestore', 'Jest'],
    sampleEndpoint: `// FCM Streak Reminder Worker
async function dispatchDailyStreakReminder(userId) {
  const user = await userRepo.findById(userId);
  if (!user.notificationsEnabled || user.streakSavedToday) return;

  await fcmService.sendPush(user.deviceToken, {
    title: 'Daily Streak Reminder',
    body: 'Complete today\\'s lesson to maintain your learning streak.'
  });
}`,
    cheers: 42
  },
  {
    id: 'vision',
    tier: 'featured',
    index: '03',
    title: 'VISION — Personal Desktop Assistant',
    subtitle: 'Local-First Windows Assistant with Tauri 2, Rust & Ollama Inference',
    category: 'Desktop & Local AI',
    role: 'Systems & Desktop Engineer',
    timeline: '2025 — Present',
    status: 'Active',
    github: null,
    liveUrl: null,
    overview:
      'Local-first Windows desktop assistant built with Tauri 2, Rust, React/TypeScript, Bun, SQLite, and local Ollama (qwen3:4b) inference.',
    problem:
      'Cloud-dependent AI assistants introduce network latency, privacy exposure, and recurring API costs for everyday local desktop workflows.',
    solution:
      'Engineered a lightweight Rust/Tauri 2 desktop shell paired with a React/TypeScript UI, Bun runtime, local SQLite persistence, and streaming on-device Ollama qwen3:4b inference.',
    highlights: [
      'Zero-Cloud Local Inference: Streams responses directly from local Ollama (qwen3:4b) with no external API dependency.',
      'Tauri 2 + Rust IPC: Native Windows shell integration and low-overhead system command execution.',
      'SQLite Context Store: Persistent local conversation history, workspace metadata, and fast full-text lookup.',
      'React + TypeScript + Bun: Responsive desktop interface with fast local bundling and typed IPC contracts.'
    ],
    metrics: [
      { label: 'Shell', value: 'Tauri 2 / Rust' },
      { label: 'Model', value: 'Ollama qwen3:4b' },
      { label: 'Storage', value: 'SQLite' }
    ],
    architecture: [
      {
        title: 'Tauri 2 + Rust Core',
        description: 'Handles native window lifecycle, OS-level IPC commands, and sandboxed local process execution.'
      },
      {
        title: 'Local Ollama Streaming Pipeline',
        description: 'Connects to local Ollama endpoints for qwen3:4b inference with streaming token updates.'
      },
      {
        title: 'SQLite Persistence Layer',
        description: 'Stores session threads, user preferences, and indexed context locally on disk.'
      }
    ],
    techStack: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Bun', 'SQLite', 'Ollama'],
    sampleEndpoint: `// Tauri 2 Rust IPC command invoking local Ollama stream
#[tauri::command]
async fn query_local_model(prompt: String) -> Result<String, String> {
  // Streams completion from local Ollama qwen3:4b runtime
  ollama_client::generate("qwen3:4b", &prompt).await.map_err(|e| e.to_string())
}`,
    cheers: 21
  },
  {
    id: 'cells',
    tier: 'featured',
    index: '04',
    title: 'Cells AMS (VCET-AMS)',
    subtitle: 'Institutional Academic Management & Attendance System',
    category: 'Full-Stack & Mobile Systems',
    role: 'Backend & Systems Architect',
    timeline: '2025 — Present',
    status: 'Active Development',
    github: 'https://github.com/Jnanesh321/Cells-Ams',
    liveUrl: null,
    overview:
      'Institutional academic management and attendance tracking platform for VCET built with Express, PostgreSQL, Prisma, and Expo React Native.',
    problem:
      'Manual roll-call sheets and fragmented spreadsheets caused slow eligibility audits, lacked day-order calendar support, and offered no granular role-based visibility.',
    solution:
      'Engineered an Express + Prisma + PostgreSQL backend paired with an Expo React Native mobile client supporting day-order academic calendars, batch session submission, 75% eligibility alerts, and role-scoped access control.',
    highlights: [
      'Day-Order Calendar Engine: Maps institutional day-order schedules to class sessions and faculty timetables.',
      'Granular Role Visibility: Scoped permissions separating student, faculty, and administrative views.',
      'Batch Session Ingestion: Transactional Express endpoints recording full-class attendance in a single payload.',
      'Eligibility Thresholds: Automated tracking flagging students below the statutory 75% attendance gate.'
    ],
    metrics: [
      { label: 'Backend', value: 'Express / Prisma' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Client', value: 'Expo RN' }
    ],
    architecture: [
      {
        title: 'PostgreSQL + Prisma Relational Model',
        description: 'Models semesters, day-order calendars, courses, batch sessions, and immutable edit audit records.'
      },
      {
        title: 'Role-Based Visibility Middleware',
        description: 'Enforces strict per-role data scoping across faculty, coordinator, and student API endpoints.'
      },
      {
        title: 'Expo React Native Client',
        description: 'Cross-platform mobile interface for rapid roll-call capture and real-time attendance summaries.'
      }
    ],
    techStack: ['Express.js', 'PostgreSQL', 'Prisma', 'Expo React Native', 'Node.js'],
    sampleEndpoint: `// Batch attendance ingestion with Prisma transaction
router.post('/sessions/:id/attendance', requireRole('FACULTY'), async (req, res) => {
  const { records } = req.body;
  const result = await prisma.attendanceRecord.createMany({ data: records });
  res.json({ success: true, recordedCount: result.count });
});`,
    cheers: 15
  },
  {
    id: 'slm-from-scratch',
    tier: 'experiment',
    index: '05',
    title: '8.41M-Parameter SLM',
    subtitle: 'Transformer Small Language Model Trained from Scratch',
    category: 'AI/ML & Deep Learning',
    role: 'ML Engineer',
    timeline: '2025',
    status: 'Completed',
    github: null,
    liveUrl: null,
    overview:
      'Decoder-only Transformer Small Language Model (8.41M parameters) implemented, trained, and evaluated from scratch in PyTorch on CUDA.',
    problem:
      'Understanding attention scaling, tokenization, and training stability requires building the full forward/backward training loop without high-level wrapper abstractions.',
    solution:
      'Implemented multi-head self-attention, positional embeddings, AdamW optimization, and validation loss evaluation loops directly in PyTorch with CUDA acceleration.',
    highlights: [
      '8.41M trainable parameters implemented in pure PyTorch.',
      'Custom training, checkpointing, and perplexity/loss evaluation pipeline on CUDA.',
      'Autoregressive text generation with configurable temperature and top-k sampling.'
    ],
    metrics: [
      { label: 'Parameters', value: '8.41M' },
      { label: 'Framework', value: 'PyTorch' },
      { label: 'Compute', value: 'CUDA' }
    ],
    architecture: [
      {
        title: 'Custom Transformer Blocks',
        description: 'Causal multi-head self-attention, layer normalization, and residual MLP blocks.'
      },
      {
        title: 'CUDA Training & Eval Loop',
        description: 'Mixed-precision training with gradient clipping and validation loss tracking.'
      }
    ],
    techStack: ['PyTorch', 'CUDA', 'Python', 'Transformers'],
    sampleEndpoint: null,
    cheers: 18
  },
  {
    id: 'savespark',
    tier: 'experiment',
    index: '06',
    title: 'SaveSpark Energy Forecasting',
    subtitle: 'Hourly Household Electricity Consumption Pipeline',
    category: 'ML & Data Engineering',
    role: 'ML Engineer',
    timeline: '2025',
    status: 'Completed',
    github: null,
    liveUrl: null,
    overview:
      'Hourly household electricity consumption forecasting pipeline evaluating Seasonal Naive, Linear Regression, and Random Forest models.',
    problem:
      'Household load profiles exhibit strong diurnal and weekly seasonality that simple rolling averages fail to capture accurately.',
    solution:
      'Engineered temporal lag and calendar features across hourly consumption data and benchmarked Seasonal Naive baselines against Linear Regression and Random Forest regressors.',
    highlights: [
      'Comparative model evaluation across Seasonal Naive, Linear Regression, and Random Forest.',
      'Time-series feature engineering for hour-of-day, day-of-week, and lagged consumption.',
      'Reproducible evaluation metrics (MAE/RMSE) across holdout time windows.'
    ],
    metrics: [
      { label: 'Granularity', value: 'Hourly' },
      { label: 'Models', value: '3 Benchmarked' },
      { label: 'Stack', value: 'Python / ML' }
    ],
    architecture: [
      {
        title: 'Temporal Feature Pipeline',
        description: 'Extracts lag features and cyclical time encodings without lookahead leakage.'
      },
      {
        title: 'Model Benchmarking Suite',
        description: 'Evaluates Seasonal Naive, Linear Regression, and Random Forest on identical splits.'
      }
    ],
    techStack: ['Python', 'scikit-learn', 'Random Forest', 'Linear Regression', 'Time-Series'],
    sampleEndpoint: null,
    cheers: 12
  },
  {
    id: 'codequest',
    tier: 'experiment',
    index: '07',
    title: 'CodeQuest & CoRE VCET Platform',
    subtitle: 'Multiplayer C Programming Event Platform',
    category: 'Full-Stack & Community',
    role: 'Event Platform Engineer & CoRE Member',
    timeline: '2025',
    status: 'Deployed',
    github: null,
    liveUrl: null,
    overview:
      'Multiplayer C programming event platform built with Next.js, PostgreSQL, and Prisma for technical competitions hosted by CoRE (Centre of Research Excellence, VCET).',
    problem:
      'College coding events needed synchronized multiplayer challenge state, real-time leaderboard tracking, and reliable relational persistence under concurrent student submissions.',
    solution:
      'Developed a Next.js + Prisma + PostgreSQL platform managing team sessions, C challenge rounds, and live scoring alongside technical community leadership at CoRE VCET.',
    highlights: [
      'Multiplayer challenge state and team scoring persisted in PostgreSQL via Prisma.',
      'Built for live campus coding competitions under concurrent participant load.',
      'Part of ongoing technical leadership and workshop initiatives at CoRE, VCET.'
    ],
    metrics: [
      { label: 'Framework', value: 'Next.js' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Org', value: 'CoRE VCET' }
    ],
    architecture: [
      {
        title: 'Next.js + Prisma Event Engine',
        description: 'Coordinates round progression, submission state, and live leaderboard queries.'
      }
    ],
    techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'TypeScript'],
    sampleEndpoint: null,
    cheers: 16
  },
  {
    id: 'elibrary',
    tier: 'experiment',
    index: '08',
    title: 'E-Library Management System',
    subtitle: 'Full-Stack MERN Catalog & Borrowing System',
    category: 'Full-Stack Web',
    role: 'Full-Stack Developer',
    timeline: '2025',
    status: 'Completed',
    github: 'https://github.com/Jnanesh321/E-Library-Management',
    liveUrl: null,
    overview:
      'Full-stack library management application featuring catalog search, book availability tracking, member loan records, and dynamic overdue fine calculation.',
    problem:
      'Manual library logging caused inventory discrepancies, race-condition checkouts, and slow catalog lookups.',
    solution:
      'Built a React frontend connected to modular Express REST controllers with Mongoose schema validation, atomic copy decrements, and MongoDB compound text indexing.',
    highlights: [
      'Atomic checkout updates decrementing available copies to prevent over-borrowing.',
      'Date-differential middleware calculating overdue return penalties.',
      'MongoDB compound text indexing across book titles, ISBNs, and authors.'
    ],
    metrics: [
      { label: 'Stack', value: 'MERN' },
      { label: 'Indexing', value: 'MongoDB Text' },
      { label: 'Pattern', value: 'REST MVC' }
    ],
    architecture: [
      {
        title: 'Express REST Controllers',
        description: 'Modular CRUD endpoints for book catalogs, member accounts, and loan histories.'
      },
      {
        title: 'MongoDB Compound Indexing',
        description: 'Text indices across title, ISBN, and author fields for fast catalog filtering.'
      }
    ],
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Mongoose'],
    sampleEndpoint: `// POST /api/books/:id/borrow
router.post('/books/:id/borrow', requireAuth, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (book.availableCopies < 1) return res.status(400).json({ error: 'Out of stock' });
  await Loan.create({ userId: req.user.id, bookId: book._id, dueDate: addDays(14) });
  book.availableCopies -= 1;
  await book.save();
  res.json({ success: true });
});`,
    cheers: 19
  },
  {
    id: 'game1700',
    tier: 'experiment',
    index: '09',
    title: '17-00',
    subtitle: 'Express & MERN Game-Engine Experiment',
    category: 'Full-Stack Game',
    role: 'Full-Stack Engineer',
    timeline: '2025',
    status: 'Completed',
    github: 'https://github.com/Jnanesh321/17-00',
    liveUrl: null,
    overview:
      'Interactive game engineered with Express.js and the MERN stack to explore server-authoritative game loops, player action endpoints, and persistent high-score state.',
    problem:
      'Synchronizing turn-based game state and validating player moves cleanly across client and server.',
    solution:
      'Implemented modular Express game-loop routes with server-side move validation and persistent MongoDB scoreboards.',
    highlights: [
      'Server-side move validation and state transition endpoints in Express.js.',
      'Persistent session state and high-score leaderboard in MongoDB.'
    ],
    metrics: [
      { label: 'Stack', value: 'MERN' },
      { label: 'Engine', value: 'Express.js' }
    ],
    architecture: [
      {
        title: 'Express REST Game Loop',
        description: 'Validates player actions against server-side rules and persists scores.'
      }
    ],
    techStack: ['Node.js', 'Express.js', 'React', 'MongoDB'],
    sampleEndpoint: null,
    cheers: 28
  }
];

module.exports = projects;
