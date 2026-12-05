export const profile = {
  name: 'Himanshu Singh',
  shortName: 'Himanshu',
  role: 'Full Stack Developer',
  tagline: 'Building Scalable Backend Systems & Modern Web Experiences.',
  email: 'himanshusingh200320@gmail.com',
  github: 'https://github.com/1himanshusingh',
  githubHandle: '1himanshusingh',
  linkedin: 'https://linkedin.com/in/himanshu-singh-7740963b6',
  
  resume: '/Himanshu-Singh-Resume.pdf',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const skillGroups = [
  {
    category: 'Backend',
    accent: true,
    skills: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST APIs'],
  },
  {
    category: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    category: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Maven'],
  },
  {
    category: 'DevOps',
    skills: ['Docker', 'AWS', 'CI/CD'],
  },
  {
    category: 'AI',
    skills: ['Python', 'LLM APIs', 'RAG'],
  },
]

export const projects = [
  {
    title: 'E-Commerce Backend System',
    description:
      'A production-grade commerce backend with secure authentication, product catalog, cart and order management exposed through clean REST APIs.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'Redis', 'Docker'],
    features: [
      'User authentication',
      'Product management',
      'Shopping cart',
      'Order management',
      'REST APIs',
      'Role-based authorization',
    ],
    github: 'https://github.com/1HimanshuSingh/E-Commerce-with-AI-Integration',
    demo: '#',
    thumbnail: '🛒',
    accent: 'from-red-600/20 to-transparent',
  },
  {
    title: 'Payment & Ledger Simulator',
    description:
      'A double-entry payment and ledger engine that handles transaction processing, idempotency and concurrency with an auditable history.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka'],
    features: [
      'Payment processing',
      'Transaction management',
      'Ledger entries',
      'Idempotency',
      'Concurrency handling',
      'Transaction history',
    ],
    github: 'https://github.com/1HimanshuSingh/Payment-Ledger-Simulator',
    demo: '#',
    thumbnail: '💳',
    accent: 'from-red-600/20 to-transparent',
  },
  {
    title: 'AI-Powered Application',
    description:
      'An intelligent application that blends a Java backend with LLM APIs and a modern React frontend for smart, context-aware search.',
    tech: ['Java', 'Python', 'React', 'LLM APIs'],
    features: [
      'AI integration',
      'REST API integration',
      'Intelligent search',
      'Modern frontend',
    ],
    github: 'https://github.com/1HimanshuSingh/AI-Powered-Application',
    demo: '#',
    thumbnail: '🤖',
    accent: 'from-red-600/20 to-transparent',
  },
]

export const education = {
  degree: 'Bachelor of Engineering / Technology',
  field: 'Computer Science and Engineering',
  school: 'Chandigarh University',
  period: 'Graduation: [2027]',
  details: [
    'Coursework in Data Structures, Algorithms, Database Management, Operating Systems and Distributed Systems.',
    'Focused on backend engineering, API design and building production-ready applications.',
  ],
}