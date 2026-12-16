export const personalInfo = {
  name: 'Shubham Khamkarhatti',
  shortName: 'Shubham',
  initials: 'SK',
  role: 'Full Stack Developer',
  experience: '4.5+',
  tagline: 'I Build Scalable Digital Experiences.',
  bio: 'Full Stack Developer with 4.5+ years of experience building enterprise-grade and customer-facing applications across healthcare and financial operations domains. Passionate about scalable backend systems, secure API design, modern frontend development, and cloud-native architectures.',
  email: 'shubham.khamkarhatti@pwc.com',
  github: 'https://github.com/devmind-shubham',
  linkedin: '#',
  location: 'Bengaluru, Karnataka, India',
  currentCompany: 'PwC India',
};

export const heroRoles = [
  'Full Stack Developer',
  'Backend Developer',
  'API Developer',
  'Cloud Developer',
];

export const stats = [
  { label: 'Years Experience', value: '4.5+' },
  { label: 'Companies', value: '3' },
  { label: 'Technologies', value: '20+' },
  { label: 'Certifications', value: '1' },
];

export const skills = {
  backend: [
    { name: 'Node.js', level: 'primary' },
    { name: 'JavaScript (ES6+)', level: 'primary' },
    { name: 'TypeScript', level: 'primary' },
    { name: 'Express.js', level: 'primary' },
    { name: 'Koa', level: 'secondary' },
    { name: 'REST APIs', level: 'primary' },
    { name: 'JWT / OAuth 2.0', level: 'primary' },
    { name: 'RBAC', level: 'primary' },
  ],
  frontend: [
    { name: 'React.js', level: 'primary' },
    { name: 'Next.js', level: 'primary' },
    { name: 'Redux Toolkit', level: 'primary' },
    { name: 'RTK Query', level: 'primary' },
    { name: 'HTML5 / CSS3', level: 'primary' },
    { name: 'Tailwind CSS', level: 'primary' },
    { name: 'Responsive Design', level: 'primary' },
  ],
  database: [
    { name: 'Microsoft SQL Server', level: 'primary' },
    { name: 'MySQL', level: 'primary' },
    { name: 'MongoDB', level: 'primary' },
    { name: 'Redis', level: 'secondary' },
    { name: 'Prisma ORM', level: 'secondary' },
    { name: 'SQL', level: 'primary' },
  ],
  cloud: [
    { name: 'Azure Functions', level: 'primary' },
    { name: 'Azure Service Bus', level: 'primary' },
    { name: 'Azure Event Grid', level: 'primary' },
    { name: 'Azure Storage', level: 'primary' },
    { name: 'Azure FHIR Server', level: 'primary' },
    { name: 'Azure Container Apps', level: 'primary' },
    { name: 'Azure Cognitive Services', level: 'primary' },
    { name: 'AWS S3', level: 'secondary' },
    { name: 'SAP CAP', level: 'learning' },
    { name: 'SAP BTP', level: 'learning' },
  ],
  tools: [
    { name: 'Git / GitHub', level: 'primary' },
    { name: 'Docker', level: 'secondary' },
    { name: 'VS Code', level: 'primary' },
    { name: 'Postman', level: 'primary' },
    { name: 'New Relic', level: 'secondary' },
    { name: 'Jest', level: 'secondary' },
    { name: 'Jira', level: 'primary' },
    { name: 'WebdriverIO', level: 'secondary' },
    { name: 'FFmpeg', level: 'learning' },
  ],
};

export const experience = [
  {
    id: 1,
    company: 'PricewaterhouseCoopers (PwC) India',
    shortName: 'PwC',
    role: 'Associate',
    duration: 'May 2025 – Present',
    location: 'Bengaluru, Karnataka',
    type: 'current',
    description:
      'Working as a Full Stack Developer at PwC India, contributing to enterprise-scale client projects in the financial and technology domains.',
    projects: [
      {
        name: 'ACIS — Adobe Customer Information Site',
        client: 'Adobe',
        duration: 'May 2025 – Present',
        description:
          "Adobe's enterprise customer billing and payments platform enabling customers and internal stakeholders to manage invoices, outstanding balances, billing profiles, payment methods, and user access through a secure self-service web portal.",
        tech: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Koa', 'Redux Toolkit', 'Prisma ORM', 'MySQL', 'Tailwind CSS', 'AWS S3', 'New Relic', 'Docker'],
        highlights: [
          'Built billing portal with invoice management, advanced filtering, CSV exports, and PDF downloads',
          'Implemented PSD2-compliant card payment workflows with tokenization and 3-D Secure authentication',
          'Designed JWT-based session management and role-based payer-level authorization',
          'Developed Backend-for-Frontend (BFF) services orchestrating identity, billing, and payment systems',
          'Integrated New Relic monitoring and Adobe Analytics for observability and production troubleshooting',
        ],
      },
    ],
  },
  {
    id: 2,
    company: 'iNetFrame',
    shortName: 'iNetFrame',
    role: 'Software Developer',
    duration: 'Aug 2022 – Apr 2025',
    location: 'India',
    type: 'previous',
    description:
      'Developed and maintained full-stack healthcare and cloud applications, working across both backend services and responsive frontend interfaces on Azure-based architectures.',
    projects: [
      {
        name: 'Risk Adjustment',
        client: 'Healthcare',
        duration: 'Aug 2022 – Dec 2024',
        description:
          'Full-stack MERN application integrated with automated Azure backend workflows for healthcare risk adjustment and clinical data processing.',
        tech: ['React.js', 'Node.js', 'Express.js', 'Azure Service Bus', 'Azure Storage', 'Azure FHIR Server', 'Azure Cognitive Services', 'Azure Event Grid', 'Azure Container Apps'],
        highlights: [
          'Built responsive UI with React.js, Redux Toolkit, and RESTful API integration',
          'Implemented OAuth authentication for secure FHIR server read/write operations',
          'Integrated Azure Cognitive Services AI model to predict diseases from clinical data',
          'Deployed event-driven workflows with Azure Service Bus and Azure Event Grid triggers',
          'Containerized services using Azure Container Apps for scalability',
        ],
      },
      {
        name: 'Provider Data Transformation (PDT)',
        client: 'Healthcare',
        duration: 'Dec 2024 – Apr 2025',
        description:
          'Node.js backend application to transform raw healthcare provider data into standardized FHIR format for interoperability and compliance.',
        tech: ['JavaScript', 'Node.js', 'Azure Function App', 'Azure Storage', 'Azure SQL', 'Azure FHIR Server'],
        highlights: [
          'Implemented FHIR compliance validation rules ensuring data integrity',
          'Enriched JSON data by integrating additional details from external APIs and Azure SQL',
          'Optimized parallel processing using json-rule-engine, reducing processing time significantly',
          'Automated workflows using Azure Function App triggers',
        ],
      },
    ],
  },
  {
    id: 3,
    company: 'Vi2 Web Technologies',
    shortName: 'Vi2',
    role: 'Software Developer',
    duration: 'Mar 2022 – Jul 2022',
    location: 'India',
    type: 'previous',
    description:
      'Early-career software development role contributing to web application development and gaining foundational full-stack expertise.',
    projects: [],
  },
];

export const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: '[Add Institution Name]',
    cgpa: '8.5',
    year: '[Add Year]',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: '[Add Institution Name]',
    cgpa: '8.4',
    year: '[Add Year]',
  },
];

export const certifications = [
  {
    name: 'Microsoft Azure AZ-900',
    fullName: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    year: '[Add Year]',
  },
];

export const projects = [
  {
    id: 1,
    title: 'Secure Backend Authentication System',
    description:
      'Backend authentication and authorization system built with JWT, role-based access control, and modular API design. Supports user registration, login, and differentiated admin and sales roles.',
    tech: ['Node.js', 'SAP CAP', 'JWT', 'SAP XSUAA', 'REST APIs'],
    highlights: [
      'User registration & login flows',
      'JWT-based session security',
      'Role-based authorization (Admin, Sales)',
      'Modular API architecture',
    ],
    github: null,
    live: null,
    status: 'In Development',
    gradient: 'from-violet-500/20 to-purple-500/10',
    accentColor: '#7C3AED',
  },
  {
    id: 2,
    title: 'Cloud Video Streaming Platform',
    description:
      'Personal project exploring video streaming architecture using Node.js, FFmpeg for video segmentation, and cloud storage integration for scalable backend video delivery.',
    tech: ['Node.js', 'FFmpeg', 'Google Drive API', 'REST APIs'],
    highlights: [
      'Video segmentation pipeline',
      'Streaming delivery architecture',
      'Cloud storage integration',
      'Backend-first design',
    ],
    github: null,
    live: null,
    status: 'In Development',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    accentColor: '#06B6D4',
  },
  {
    id: 3,
    title: 'Portfolio v2',
    description:
      'Modern personal developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion — the site you are currently viewing.',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
    highlights: [
      'Premium UI/UX design',
      'Scroll-triggered animations',
      'Fully responsive layout',
      'Production-ready build',
    ],
    github: 'https://github.com/devmind-shubham/Portfolio-v2',
    live: null,
    status: 'In Development',
    gradient: 'from-emerald-500/20 to-teal-500/10',
    accentColor: '#10B981',
  },
];

export const approach = [
  {
    icon: 'Layers',
    title: 'Clean Architecture',
    description:
      'Building modular, maintainable codebases with clear separation of concerns. Code that scales with the product and teams.',
  },
  {
    icon: 'Shield',
    title: 'Security First',
    description:
      'Implementing JWT, OAuth 2.0, role-based authorization, and secure data handling as fundamental requirements — not afterthoughts.',
  },
  {
    icon: 'Zap',
    title: 'Scalable Solutions',
    description:
      'Designing systems that handle growth — event-driven architectures, containerization, and cloud-native patterns that hold under load.',
  },
  {
    icon: 'TrendingUp',
    title: 'Continuous Improvement',
    description:
      'Staying current with AI tooling, MCP integrations, and emerging cloud technologies to build smarter and faster.',
  },
];
