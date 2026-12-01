/**
 * Skills Data Layer - Single Source of Truth
 * Four categorized engineering domains without percentage bars.
 */

const skillsData = {
  categories: [
    {
      id: 'systems-backend',
      index: '01',
      name: 'Systems & Backend',
      description: 'Low-latency runtimes, concurrency, API design, and relational persistence.',
      items: [
        'Node.js',
        'Express.js',
        'Java 17',
        'Paper / Bukkit API',
        'Rust',
        'C / C++',
        'PostgreSQL',
        'MongoDB',
        'SQLite',
        'RESTful APIs',
        'JWT & Auth Hardening',
        'In-Process Schedulers'
      ]
    },
    {
      id: 'fullstack-web',
      index: '02',
      name: 'Full-Stack Web & Mobile',
      description: 'Type-safe application architecture, ORMs, and cross-platform clients.',
      items: [
        'TypeScript',
        'JavaScript (ES6+)',
        'Next.js',
        'React',
        'Expo React Native',
        'Prisma ORM',
        'Neon PostgreSQL',
        'Firebase Auth & FCM',
        'Firestore',
        'HTML5 / CSS3'
      ]
    },
    {
      id: 'ai-ml-inference',
      index: '03',
      name: 'AI/ML & Local Inference',
      description: 'From-scratch transformer training, local SLM runtimes, and forecasting pipelines.',
      items: [
        'PyTorch (CUDA)',
        'Transformer Architecture',
        'Ollama (qwen3:4b)',
        'Python',
        'scikit-learn',
        'Random Forest / Regression',
        'Headless AI Gateways',
        'Prompt & Context Sandboxing'
      ]
    },
    {
      id: 'infra-tooling',
      index: '04',
      name: 'Infrastructure & Tooling',
      description: 'Desktop runtimes, process isolation, testing, and deployment automation.',
      items: [
        'Tauri 2',
        'Bun',
        'Docker',
        'Linux / systemd',
        'Bash',
        'Pterodactyl Panel',
        'Jest / Unit Testing',
        'Git & GitHub',
        'Vercel'
      ]
    }
  ]
};

module.exports = skillsData;
