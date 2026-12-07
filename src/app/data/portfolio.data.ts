export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber';
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend & DB' | 'Cloud & DevOps' | 'Specializations';
  level: number;
  tag: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  current?: boolean;
  highlights: {
    text: string;
    metric?: string;
  }[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  highlights: string[];
  architectureSteps: {
    stage: string;
    detail: string;
  }[];
  accent: 'cyan' | 'indigo';
  link: string;
  liveLink?: string;
  badge: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
}

export const PROFILE = {
  name: 'Sanjivani Bhongade',
  shortName: 'Sanjivani.dev',
  role: 'Full-Stack Developer',
  roles: [
    'Full-Stack Developer',
    'Angular & React Architect',
    'Node.js & NestJS Engineer',
    'Agentic AI Builder'
  ],
  phone: '+91 9022323575',
  email: 'sanjivanibhongade2001@gmail.com',
  linkedin: 'https://linkedin.com/in/sanjivaniab',
  linkedinLabel: 'linkedin.com/in/sanjivaniab',
  github: 'https://github.com/sanju200',
  githubLabel: 'github.com/sanju200',
  summary:
    'Full-Stack Developer skilled in Angular, React, Node.js, Express, and NestJS with 3+ years of experience building scalable applications. Proficient in REST APIs, Playwright automation, and optimizing performance across MongoDB and MySQL.'
};

export const METRICS: MetricItem[] = [
  {
    value: 3,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Production Full-Stack',
    accent: 'cyan'
  },
  {
    value: 40,
    suffix: '%',
    label: 'Faster APIs & Insights',
    sublabel: 'Express & Chart.js',
    accent: 'indigo'
  },
  {
    value: 2,
    suffix: 'X',
    label: 'Traffic Scalability',
    sublabel: '+25% Architecture Gain',
    accent: 'emerald'
  },
  {
    value: 300,
    suffix: '+',
    label: 'DSA Problems Solved',
    sublabel: 'LeetCode, GFG & CodeChef',
    accent: 'amber'
  }
];

export const SKILLS: SkillItem[] = [
  // Languages
  { name: 'TypeScript', category: 'Languages', level: 94, tag: 'Strict Types' },
  { name: 'JavaScript (ES6+)', category: 'Languages', level: 95, tag: 'Async / DOM' },
  { name: 'Java', category: 'Languages', level: 82, tag: 'DSA / OOP' },
  { name: 'HTML5', category: 'Languages', level: 95, tag: 'Semantic' },
  { name: 'CSS3', category: 'Languages', level: 90, tag: 'Animations / Grid' },

  // Frontend
  { name: 'Angular', category: 'Frontend', level: 94, tag: 'Signals & RxJS' },
  { name: 'React', category: 'Frontend', level: 92, tag: 'Hooks & UI' },
  { name: 'React Native', category: 'Frontend', level: 80, tag: 'Mobile' },
  { name: 'RxJS', category: 'Frontend', level: 88, tag: 'Streams' },
  { name: 'NgRx', category: 'Frontend', level: 85, tag: 'State Store' },
  { name: 'Redux Toolkit', category: 'Frontend', level: 88, tag: 'State' },

  // Backend & Databases
  { name: 'Node.js', category: 'Backend & DB', level: 92, tag: 'Runtime' },
  { name: 'Express.js', category: 'Backend & DB', level: 92, tag: 'REST APIs' },
  { name: 'NestJS', category: 'Backend & DB', level: 86, tag: 'Modular' },
  { name: 'MongoDB', category: 'Backend & DB', level: 90, tag: 'NoSQL' },
  { name: 'Mongoose', category: 'Backend & DB', level: 88, tag: 'ODM' },
  { name: 'PostgreSQL', category: 'Backend & DB', level: 85, tag: 'Relational' },
  { name: 'MySQL', category: 'Backend & DB', level: 86, tag: 'SQL' },
  { name: 'Prisma', category: 'Backend & DB', level: 85, tag: 'Type-Safe ORM' },

  // Cloud & DevOps
  { name: 'Microsoft Azure', category: 'Cloud & DevOps', level: 82, tag: 'Cloud' },
  { name: 'Docker', category: 'Cloud & DevOps', level: 86, tag: 'Containers' },
  { name: 'CI/CD', category: 'Cloud & DevOps', level: 88, tag: 'Playwright' },
  { name: 'Git', category: 'Cloud & DevOps', level: 92, tag: 'Workflow' },

  // Specializations
  { name: 'Agentic AI', category: 'Specializations', level: 85, tag: 'Autonomous' },
  { name: 'RESTful APIs', category: 'Specializations', level: 94, tag: 'Security & Speed' },
  { name: 'Data Structures & Algorithms', category: 'Specializations', level: 89, tag: '300+ Solved' },
  { name: 'System Design', category: 'Specializations', level: 85, tag: '2X Scale' }
];

export const MARQUEE_TECH = [
  'Angular',
  'React',
  'TypeScript',
  'Node.js',
  'NestJS',
  'Express.js',
  'RxJS',
  'NgRx',
  'Redux Toolkit',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Prisma',
  'Playwright',
  'Docker',
  'Microsoft Azure',
  'Agentic AI',
  'REST APIs'
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Kizora Software Private Limited',
    role: 'Software Developer',
    period: 'Sep 2023 – Present',
    current: true,
    highlights: [
      {
        text: 'Led the migration of legacy systems to modern frameworks using Angular and Node.js, resulting in a 25% increase in application scalability and positioning the company to handle 2X user traffic seamlessly.',
        metric: '+25% Scale / 2X Traffic'
      },
      {
        text: 'Developed and integrated secure RESTful APIs with Express.js and Mongoose, cutting average response times by 40% for critical financial data transactions.',
        metric: '-40% Latency'
      },
      {
        text: 'Implemented Playwright end-to-end tests in the CI/CD pipeline, reducing critical bug occurrences by 25% within the Agile framework.',
        metric: '-25% Bugs'
      },
      {
        text: 'Containerized services with Docker for consistent builds and deployments across environments.',
        metric: 'Dockerized'
      }
    ],
    stack: ['Angular', 'Node.js', 'Express.js', 'Mongoose', 'MongoDB', 'Playwright', 'Docker', 'CI/CD']
  },
  {
    company: 'ShubhChintak Technology Private Limited',
    role: 'React Developer Intern',
    period: 'Feb 2023 – Jul 2023',
    current: false,
    highlights: [
      {
        text: 'Engineered 15+ reusable UI components using React.js, Redux and modern JavaScript (ES6+), enhancing development efficiency and UI consistency.',
        metric: '15+ Components'
      },
      {
        text: 'Built and implemented 3 major features, enhancing user interface functionality and contributing to the overall product development lifecycle.',
        metric: '3 Major Features'
      },
      {
        text: 'Resolved 20+ software defects and bugs through systematic debugging and troubleshooting, improving application stability and user experience.',
        metric: '20+ Bugs Fixed'
      }
    ],
    stack: ['React.js', 'Redux', 'JavaScript (ES6+)', 'HTML5', 'CSS3']
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fasttrackinvo',
    title: 'FastTrackInvo',
    subtitle: 'Full Stack Invoice Automation System',
    badge: 'Angular + Node.js + Playwright',
    description:
      'Automated project-based invoice generation platform with Excel work-hour parsing, configurable hourly billing calculations, JWT + bcrypt security, and Playwright E2E coverage.',
    tech: [
      'Angular',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'REST APIs',
      'JWT',
      'Playwright',
      'Excel Parsing'
    ],
    highlights: [
      'Developed a full-stack invoice automation system using Angular, Node.js, and Express.js, featuring project-based invoice generation, Excel parsing for work-hour data, and automated billing calculations with configurable hourly rates.',
      'Implemented secure user authentication using JWT and bcrypt, with role-based access control to protect sensitive customer data and manage authorized access.'
    ],
    architectureSteps: [
      { stage: '01. Excel Ingestion', detail: 'Parses work-hour spreadsheets & validates project timesheets' },
      { stage: '02. Billing Engine', detail: 'Applies configurable hourly rates & tax rules per project' },
      { stage: '03. RBAC & JWT', detail: 'bcrypt hashing + role-based guards protect customer records' },
      { stage: '04. Playwright E2E', detail: 'Automated end-to-end verification of invoice workflows' }
    ],
    accent: 'cyan',
    link: 'https://github.com/sanju200',
    liveLink: 'https://fasttrackinvo-dev.kizora.tech/'
  },
  {
    id: 'quickcart',
    title: 'QuickCart',
    subtitle: 'Real-Time On-Demand Grocery Delivery Platform',
    badge: 'React + NestJS + PostgreSQL',
    description:
      'Modular full-stack commerce architecture featuring role-based access control (RBAC), encrypted data pipelines, and a real-time Chart.js stakeholder analytics dashboard.',
    tech: [
      'React',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'RESTful APIs',
      'JWT Authentication',
      'Secure Data Encryption',
      'Chart.js'
    ],
    highlights: [
      'Architected a full-stack web-based commerce platform with modular user, product, cart, and order management, incorporating role-based access control (RBAC) to enforce secure, permission-driven operations across system modules.',
      'Spearheaded the development of a real-time analytics dashboard using React and chart.js, providing stakeholders with immediate insights into user engagement metrics and improving decision-making speed by 40%.'
    ],
    architectureSteps: [
      { stage: '01. Modular NestJS', detail: 'Isolated User, Product, Cart, and Order domain modules' },
      { stage: '02. Prisma + Postgres', detail: 'Type-safe relational schema with encrypted sensitive payloads' },
      { stage: '03. RBAC Guards', detail: 'Permission-driven JWT verification across all API routes' },
      { stage: '04. Live Analytics', detail: 'React + Chart.js dashboard accelerating decisions by 40%' }
    ],
    accent: 'indigo',
    link: 'https://github.com/sanju200',
    liveLink: 'https://quick-cart-web-tau.vercel.app/'
  }
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2019 – 2023',
    degree: 'B.Tech. – Computer Engineering',
    institution: 'Dr. Babasaheb Ambedkar Technological University (DBATU)',
    score: 'CGPA: 8.4'
  },
  {
    period: '2019',
    degree: 'HSSC (12th)',
    institution: 'Late Bhaiyyasaheb Urkande Junior College, Waigaon (Nipani)',
    score: '73.06%'
  },
  {
    period: '2017',
    degree: 'SSC (10th)',
    institution: 'Yeshwant High School, Waigaon (Nipani)',
    score: '82.40%'
  }
];

export const ACHIEVEMENTS = [
  {
    title: '300+ DSA Problems Solved',
    platform: 'LeetCode, GeeksforGeeks & CodeChef',
    description: 'Strong algorithmic foundation in graphs, dynamic programming, trees, and system optimization.'
  },
  {
    title: 'CEO Appreciation Award',
    platform: 'Kizora Software Private Limited',
    description: 'Recognized directly by the CEO of Kizora for exceptional learning ability, ownership, and high-impact engineering performance.'
  }
];
