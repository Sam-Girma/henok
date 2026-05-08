import { ExperienceItem, SkillCategory, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: "Natinael Kebede Megra",
  titles: ["Software Engineer", "Full Stack Developer"],
  email: "natinaelkebedemegra@gmail.com",
  summary: "A versatile software engineer with extensive experience in full-stack development and modern web technologies. Proven track record of delivering innovative solutions across diverse industries, from educational platforms to enterprise applications."
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: '#', icon: 'linkedin' },
  { name: 'GitHub', url: '#', icon: 'github' },
  { name: 'Telegram', url: 'https://t.me/NatinaelKebede', icon: 'send' },
  { name: 'Email', url: `mailto:${PERSONAL_INFO.email}`, icon: 'mail' },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'aladia',
    company: 'Aladia',
    role: 'QA Engineer and Full Stack Developer',
    type: 'Full Stack',
    description: 'Contributed to building Aladia, an all-in-one educational platform that empowers learners and instructors with AI-powered course creation, live events, collaborative spaces, and seamless communication tools.',
    achievements: [
      'Developed backend services using NestJS, implementing RESTful APIs for course management, user authentication, and role-based access control.',
      'Built frontend features with Nuxt.js, creating responsive and interactive user interfaces for courses, events, and collaborative spaces.',
      'Implemented AI-powered course creation tools that enable instructors to generate dynamic, engaging content effortlessly.',
      'Developed real-time chat and collaboration features to facilitate seamless communication between instructors and students.',
      'Created structured role assignment systems for managing permissions and workflows across teams and learning spaces.',
      'Integrated event management functionality for hosting webinars, workshops, and training sessions.',
      'Optimized application performance and ensured scalability to support growing user base and content library.'
    ],
    highlight: 'Key contributor to Aladia\'s platform development, helping build an innovative educational ecosystem that combines courses, events, AI tools, and social networking in one seamless experience.',
    technologies: ['NestJS', 'Nuxt.js', 'Vue.js', 'TypeScript', 'PostgreSQL', 'WebSockets', 'AI Integration', 'REST APIs'],
    images: [
      '/aladia/Screenshot 2026-01-16 at 3.17.44 in the afternoon.png',
      '/aladia/Screenshot 2026-01-16 at 3.17.58 in the afternoon.png',
      '/aladia/Screenshot 2026-01-16 at 3.18.14 in the afternoon.png',
      '/aladia/Screenshot 2026-01-16 at 3.18.25 in the afternoon.png'
    ]
  },
  {
    id: 'cowsville',
    company: 'Cowsville - Addis Ababa University Veterinary Campus',
    role: 'Full Stack Developer',
    type: 'Full Stack',
    description: 'Developed a comprehensive cow health and productivity management system aimed at increasing milk production efficiency through controlled monitoring of cow estrus cycles.',
    achievements: [
      'Built a full-stack application to track cow estrus cycles and provide timely alerts for farmers, inseminators, and veterinarians.',
      'Implemented automated notification system using Afro Message API to alert stakeholders when cows need insemination or health checkups.',
      'Developed the backend using Django with MySQL database for reliable data management and tracking.',
      'Initially built the frontend with HTML, CSS, and JavaScript, later migrated to React for improved user experience and maintainability.',
      'Created a dashboard for monitoring multiple cows\' health status and reproductive cycles in real-time.'
    ],
    highlight: 'Successfully developed a livestock management system that helps farmers optimize milk production through timely health monitoring and insemination alerts.',
    technologies: ['Django', 'React', 'JavaScript', 'HTML/CSS', 'MySQL', 'Afro Message API'],
    images: [
      '/cowsville/Screenshot 2025-12-16 at 1.03.52 in the afternoon.png',
      '/cowsville/Screenshot 2025-12-16 at 1.04.07 in the afternoon.png',
      '/cowsville/Screenshot 2025-12-16 at 1.04.20 in the afternoon.png',
      '/cowsville/Screenshot 2025-12-16 at 1.04.29 in the afternoon.png',
      '/cowsville/Screenshot 2025-12-16 at 1.04.37 in the afternoon.png',
      '/cowsville/Screenshot 2025-12-16 at 1.04.49 in the afternoon.png',
      '/cowsville/Screenshot 2025-12-16 at 1.05.54 in the afternoon.png'
    ]
  },
  {
    id: 'turing',
    company: 'Turing',
    role: 'AI/ML Engineer',
    type: 'AI/ML',
    description: 'Specialized in SFT (Supervised Fine-Tuning) dataset generation for large language models through RLHF (Reinforcement Learning from Human Feedback), focusing on Gemini\'s visualization capabilities.',
    achievements: [
      'Generated and crafted high-quality datasets for training large language models using RLHF methodologies.',
      'Conducted comparative analysis and evaluations of Gemini\'s data visualization outputs using Matplotlib, Altair, and other visualization libraries.',
      'Performed comprehensive dataset crafting to improve model performance on visualization tasks.',
      'Evaluated agentic workflows of Gemini through simulated APIs, testing autonomous decision-making capabilities.',
      'Contributed to improving LLM performance through systematic evaluation and feedback loops.'
    ],
    highlight: 'Led dataset generation and evaluation for Gemini LLM, focusing on visualization capabilities and agentic workflow assessments.',
    technologies: ['Python', 'RLHF', 'Gemini', 'Matplotlib', 'Altair', 'LLM Evaluation', 'Dataset Generation', 'API Simulation'],
    images: [
      '/turing/Screenshot 2025-12-16 at 2.02.55 in the afternoon.png',
      '/turing/Screenshot 2025-12-16 at 2.03.43 in the afternoon.png',
      '/turing/Screenshot 2025-12-16 at 2.04.12 in the afternoon.png',
      '/turing/Screenshot 2025-12-16 at 2.04.24 in the afternoon.png',
      '/turing/Screenshot 2025-12-16 at 2.04.55 in the afternoon.png',
      '/turing/Screenshot 2025-12-16 at 2.05.41 in the afternoon.png',
      '/turing/Screenshot 2025-12-16 at 2.07.18 in the afternoon.png'
    ]
  },
  {
    id: 'divoorah',
    company: 'Divoorah',
    role: 'Full Stack Developer',
    type: 'Full Stack',
    description: 'Provided full-stack development and technical support for a food delivery platform, focusing on live operations and system stability.',
    achievements: [
      'Managed real-time bug fixes for live customers to prevent order cancellations and service disruptions.',
      'Collaborated directly with management via Slack to triage and resolve critical issues in a high-pressure environment.',
      'Identified and fixed a logic error in the backend code that prevented discount coupons from applying during a major marketing campaign.',
      'Transitioned hotfixes into permanent solution tickets to improve long-term system reliability.'
    ],
    highlight: 'Diagnosed and fixed a complex backend logic error preventing discount coupons from applying, directly rescuing a marketing campaign.',
    technologies: ['React', 'Node.js', 'Live Ops', 'Bug Fixing', 'Slack'],
    images: [
      '/divoora/Screenshot 2025-12-16 at 1.53.16 in the afternoon.png',
      '/divoora/Screenshot 2025-12-16 at 1.53.36 in the afternoon.png',
      '/divoora/Screenshot 2025-12-16 at 1.54.49 in the afternoon.png',
      '/divoora/Screenshot 2025-12-16 at 1.55.08 in the afternoon.png',
      '/divoora/Screenshot 2025-12-16 at 1.55.18 in the afternoon.png',
      '/divoora/Screenshot 2025-12-16 at 1.56.03 in the afternoon.png'
    ]
  },
  {
    id: 'escalate',
    company: 'Escalate',
    role: 'Product Manager & Full Stack Developer',
    type: 'Product Management',
    description: 'Led the product workflow and documentation for application development projects. Developed multiple full-stack applications including RateEat and Atrons Resource Sharing Platform.',
    achievements: [
      'Built Atrons Resource Sharing Platform for Addis Ababa University using PHP and MySQL, serving 500+ students with file sharing and search functionality.',
      'Developed RateEat: A full-stack rating application using React and NestJS for food rating platform for users of restaurants.',
      'Implemented user authentication, file upload system, and advanced search features for the university platform.',
      'Built an admin dashboard for cafeteria managers to view ratings, comments, and track meal popularity trends.',
      'Authored comprehensive Product Requirements Documents (PRDs) on Confluence, detailing the full application workflow.',
      'Conducted initial phase meetings with customers to gather requirements and validate product ideas.',
      'Facilitated constant team communication to ensure development aligned with the product roadmap.'
    ],
    highlight: 'Successfully delivered multiple full-stack solutions including a university resource platform (PHP/MySQL) and food rating system (React/NestJS).',
    technologies: ['Product Management', 'PHP', 'React', 'NestJS', 'MySQL', 'Confluence', 'Agile', 'User Research', 'Jira'],
    images: [
      '/rateeat/Screenshot 2025-12-16 at 1.21.12 in the afternoon.png',
      '/rateeat/Screenshot 2025-12-16 at 1.21.25 in the afternoon.png',
      '/rateeat/Screenshot 2025-12-16 at 1.21.35 in the afternoon.png',
      '/rateeat/Screenshot 2025-12-16 at 1.21.47 in the afternoon.png',
      '/rateeat/Screenshot 2025-12-16 at 1.22.17 in the afternoon.png'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 95 },
      { name: "HTML5/CSS3", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Angular", level: 85 }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "NestJS", level: 95 },
      { name: "Django", level: 95 },
      { name: "Node.js", level: 85 },
      { name: "FastAPI", level: 80 },
      { name: "PHP", level: 75 },
      { name: "Spring Boot", level: 75 }
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", level: 90 },
      { name: "SQL", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 80 }
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git/GitLab", level: 90 },
      { name: "Docker", level: 85 },
      { name: "Cursor/VS Code", level: 95 },
      { name: "Claude AI", level: 90 },
      { name: "Slack", level: 95 },
      { name: "Jira/Confluence", level: 85 }
    ]
  }
];