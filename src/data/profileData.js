/**
 * Profile & Timeline Data Layer - Single Source of Truth
 */

const LINKEDIN_URL = 'https://www.linkedin.com/in/jnaneshsharma';

const profileData = {
  name: 'Jnanesh Sharma H.',
  handle: 'jnanesh.sh',
  role: 'Backend & Systems Engineer',
  headline: 'Building low-latency server runtimes, distributed APIs, and local AI tooling.',
  summary:
    'Computer Science undergraduate at VCET (VTU) focused on backend architecture, production security pipelines, high-concurrency Java/Node.js systems, and local-first ML/Rust tooling.',
  education: {
    institution: 'Vivekananda College of Engineering and Technology (VCET)',
    affiliation: 'Visvesvaraya Technological University (VTU)',
    degree: 'B.E. in Computer Science Engineering',
    status: '3rd Year, Semester 5',
    cgpa: '7.4 / 10.0',
    expectedGraduation: '2028',
    location: 'Puttur, Karnataka, India'
  },
  contact: {
    email: 'jnaneshsharmah@gmail.com',
    github: 'https://github.com/Jnanesh321',
    linkedin: LINKEDIN_URL,
    resume: '/resume',
    location: 'Puttur, IN'
  },
  stats: [
    { label: 'Server Manager', value: 'MGU.One', context: 'MGU.One · Aug 2025 – Present' },
    { label: 'Production Intern', value: '6 Months', context: 'Akanksha Charitable Trust · Prep4E' },
    { label: 'Full-Stack & DB', value: 'O~Bele', context: 'obele.jnaneshsharma.xyz' },
    { label: 'Academic', value: '7.4 CGPA', context: 'B.E. CSE · VCET (VTU)' }
  ],
  experience: [
    {
      period: 'Jan 2026 – Jul 2026',
      role: 'Software Intern',
      organization: 'Akanksha Charitable Trust — Prep4E Learning Platform',
      type: 'Industry',
      highlights: [
        'Hardened JWT authentication interceptors to reject malformed and tampered tokens.',
        'Built a Firebase Cloud Messaging (FCM) notification service with an in-process scheduler for streak reminders.',
        'Integrated achievement notifications with the gamification system and extended user preference models.',
        'Added Jest unit tests for notification logic, gamification milestones, and auth scenarios; optimized Firestore compound indexes.'
      ]
    },
    {
      period: 'Aug 2025 – Present',
      role: 'Server Manager',
      organization: 'MGU.One',
      type: 'Operations',
      highlights: [
        'Manage live multiplayer server operations, community moderation, and incident response.',
        'Coordinate player support workflows, platform rules, and day-to-day infrastructure administration.'
      ]
    },
    {
      period: '2022 – 2025',
      role: 'Creative Head',
      organization: 'WeMod (Atlantis Corporation)',
      type: 'Operations',
      highlights: [
        'Directed creative planning and asset pipelines across gaming and creator initiatives (including MrGamerJay and Mineplex-related projects).',
        'Coordinated cross-functional schedules and deliverables between external partners and internal teams.'
      ]
    },
    {
      period: 'Active',
      role: 'Technical Member & Event Architect',
      organization: 'CoRE (Centre of Research Excellence) — VCET',
      type: 'Community',
      highlights: [
        'Built the CodeQuest multiplayer C programming event platform (Next.js, PostgreSQL, Prisma) and lead technical workshops and hackathons.'
      ]
    }
  ],
  activitiesAndCertifications: [
    'IEEE Xtreme Competitive Programming (24-hour international competition)',
    '50+ algorithmic problems solved on LeetCode',
    'Python Programming Certificate — MICE Institute',
    'Entrepreneurship & Venture Incubation Workshop — NITK Surathkal'
  ]
};

module.exports = profileData;
