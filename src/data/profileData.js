import prernaPortrait from '../assets/images/prerna_portrait_1797918230647.jpg';
import workspaceSetup from '../assets/images/workspace_setup_1797918230752.jpg';

export const PROFILE = {
  name: 'Prerna Kumari',
  shortName: 'PK',
  role: 'Software Developer',
  tagline: 'Crafting resilient web and mobile software from interface to API.',
  email: 'prernapr2955@gmail.com',
  location: 'Bengaluru, India',
  availability: 'Available for freelance & full-time roles',
  githubUsername: 'Aman22kr',
  githubUrl: 'https://github.com/Aman22kr',
  avatar: prernaPortrait,
  workspaceImage: workspaceSetup,
  socials: [
    { label: 'GitHub', href: 'https://github.com/Aman22kr', handle: '@Aman22kr', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/prernakumari', handle: 'in/prernakumari', icon: 'linkedin' },
    { label: 'X / Twitter', href: 'https://x.com/prerna_codes', handle: '@prerna_codes', icon: 'twitter' },
    { label: 'CodePen', href: 'https://codepen.io', handle: 'prerna-ui', icon: 'codepen' },
    { label: 'Mail', href: 'mailto:prernapr2955@gmail.com', handle: 'Email', icon: 'mail' },
  ],
  bio: [
    "I'm a Software Developer with 4+ years of experience building cross-platform mobile applications and fast, accessible web products. I enjoy turning complex product specs into crisp, maintainable interfaces that feel effortless to use.",
    'My core focus spans React, JavaScript, TypeScript, and Flutter on the frontend, paired with Node.js, REST APIs, and cloud platforms for reliable delivery from prototype to production.',
  ],
  metrics: [
    { value: '4+', label: 'Years Experience' },
    { value: '18+', label: 'Projects Delivered' },
    { value: '12', label: 'Certifications' },
    { value: '6', label: 'Technical Articles' },
  ],
};

export const SERVICES = [
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'Cross-platform mobile development for Android and iOS with smooth animations and offline-first resilience.',
    icon: 'smartphone',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'High-quality, responsive single-page and multi-page web applications built with modern React and Vite tooling.',
    icon: 'code',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Clean design systems, accessible component hierarchies, and focused interaction prototypes for product teams.',
    icon: 'palette',
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description: 'Structured REST APIs, authentication workflows, and scalable cloud-backed services engineered for maintainability.',
    icon: 'server',
  },
];

export const TECH_STACK_ROW_1 = [
  'React',
  'JavaScript (ES2024)',
  'TypeScript',
  'Flutter',
  'Dart',
  'Tailwind CSS',
  'Next.js',
  'Angular',
  'Vite',
  'Framer Motion',
];

export const TECH_STACK_ROW_2 = [
  'Node.js',
  'Express',
  'Firebase',
  'PostgreSQL',
  'REST APIs',
  'Git & GitHub Actions',
  'AWS Cloud',
  'Azure',
  'Figma',
  'Docker',
];

export const EXPERIENCE = [
  {
    id: 'exp-1',
    role: 'Senior Frontend Engineer',
    company: 'BrainBloom Digital',
    period: '2024 — Present',
    location: 'Remote',
    summary: 'Leading UI architecture and design-system delivery for multi-tenant analytics and creator productivity products.',
    highlights: [
      'Architected a reusable React + Tailwind component library that reduced UI implementation time by 35%.',
      'Migrated legacy dashboards to Vite-based modular bundles, improving initial load performance under slow connections.',
      'Mentored junior developers on accessibility, semantic HTML, and client-side state patterns.',
    ],
  },
  {
    id: 'exp-2',
    role: 'Software Developer',
    company: 'Adzen Tech Pvt. Ltd',
    period: '2023 — 2024',
    location: 'Bengaluru',
    summary: 'Built campaign analytics dashboards and real-time screen scheduling interfaces for digital out-of-home advertising.',
    highlights: [
      'Delivered responsive reporting workflows with live client-side filtering, CSV export, and chart previews.',
      'Integrated REST APIs with optimistic UI updates and comprehensive validation error handling.',
    ],
  },
  {
    id: 'exp-3',
    role: 'Mobile & Web Developer',
    company: 'Tokma Technologies',
    period: '2022 — 2023',
    location: 'Bengaluru',
    summary: 'Engineered cross-platform booking, route tracking, and customer companion applications across iOS, Android, and Web.',
    highlights: [
      'Shipped three production mobile releases using Flutter with offline caching and smooth gesture navigation.',
      'Collaborated closely with designers to standardize dark-mode surfaces and touch-target ergonomics.',
    ],
  },
  {
    id: 'exp-4',
    role: 'Frontend Developer',
    company: 'Inflancer Technology',
    period: '2021 — 2022',
    location: 'Hybrid',
    summary: 'Developed responsive e-commerce storefronts, marketing sites, and internal operational dashboards.',
    highlights: [
      'Implemented reusable filter drawers, cart state persistence, and responsive card layouts.',
      'Partnered with backend engineers to tighten API response payloads and form validation.',
    ],
  },
  {
    id: 'exp-5',
    role: 'Junior Software Developer',
    company: 'YAJ Tech Pvt. Ltd',
    period: '2020 — 2021',
    location: 'On-site',
    summary: 'Contributed to mobile app interfaces, payment gateway testing, and Play Store release preparation.',
    highlights: [
      'Resolved cross-device layout bugs across Android and iOS screen sizes.',
      'Wrote unit tests and maintained technical documentation for internal UI widgets.',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'edu-1',
    degree: 'B.Sc. in Computer Science & Information Technology',
    institution: 'National Institute of Science & Technology',
    period: '2016 — 2020',
    location: 'India',
    details: 'Focused on software engineering, data structures, human-computer interaction, database systems, and distributed web computing.',
  },
  {
    id: 'edu-2',
    degree: 'Higher Secondary Education (Computer Science)',
    institution: 'Greenland International College',
    period: '2014 — 2016',
    location: 'India',
    details: 'Graduated with distinction in Mathematics, Physics, and Programming Fundamentals.',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Frontend & Web',
    skills: [
      { name: 'React & Hooks', level: 92 },
      { name: 'JavaScript (ES6+) / JSX', level: 94 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'TypeScript', level: 84 },
      { name: 'Angular', level: 76 },
    ],
  },
  {
    category: 'Mobile & Cross-Platform',
    skills: [
      { name: 'Flutter & Dart', level: 88 },
      { name: 'Responsive Mobile UI', level: 92 },
      { name: 'State Management', level: 86 },
      { name: 'App Store Deployment', level: 78 },
    ],
  },
  {
    category: 'Backend & Cloud',
    skills: [
      { name: 'Node.js & Express', level: 80 },
      { name: 'Firebase & Auth', level: 82 },
      { name: 'REST API Integration', level: 90 },
      { name: 'Git, CI/CD & GitHub Actions', level: 88 },
      { name: 'AWS & Cloud Fundamentals', level: 72 },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-angular',
    slug: 'angular-complete-guide',
    title: 'Learn Angular Course for Beginners to Advanced',
    issuer: 'Udemy',
    date: '2025-03-19',
    category: 'Frontend',
    credentialId: 'SAMPLE-ANG-2025',
    details: 'Covers Angular fundamentals, modular architecture, RxJS services, routing guards, and production single-page application optimization.',
    tech: ['Angular', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'cert-flutter',
    slug: 'complete-flutter-development',
    title: 'Dart & Flutter: The Complete Development Course',
    issuer: 'Udemy',
    date: '2024-11-12',
    category: 'Mobile',
    credentialId: 'SAMPLE-FLT-2024',
    details: 'Hands-on training in cross-platform mobile UI composition, responsive layouts, local persistence, animation controllers, and REST integration.',
    tech: ['Flutter', 'Dart', 'Mobile UI'],
  },
  {
    id: 'cert-aws',
    slug: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner Foundational',
    issuer: 'Cloud Academy',
    date: '2024-08-04',
    category: 'Cloud',
    credentialId: 'SAMPLE-AWS-2024',
    details: 'Foundational cloud architecture, compute, object storage, IAM security principles, and deployment best practices.',
    tech: ['AWS', 'Cloud', 'IAM'],
  },
  {
    id: 'cert-node',
    slug: 'nodejs-certification-course',
    title: 'The Node.js Certification Course',
    issuer: 'OpenJS Partner',
    date: '2024-05-21',
    category: 'Backend',
    credentialId: 'SAMPLE-NOD-2024',
    details: 'Event-driven JavaScript runtime fundamentals, Express API design, middleware pipelines, and error handling strategies.',
    tech: ['Node.js', 'Express', 'APIs'],
  },
  {
    id: 'cert-gcp',
    slug: 'google-cloud-digital-leader',
    title: 'Google Cloud Digital Leader Preparation',
    issuer: 'Coursera',
    date: '2024-02-10',
    category: 'Cloud',
    credentialId: 'SAMPLE-GCP-2024',
    details: 'Modernizing applications with managed cloud services, infrastructure reliability, and digital product delivery workflows.',
    tech: ['Google Cloud', 'Architecture'],
  },
  {
    id: 'cert-android',
    slug: 'android-play-store-publishing',
    title: 'Android Development & Google Play Publishing',
    issuer: 'Udemy',
    date: '2023-09-18',
    category: 'Mobile',
    credentialId: 'SAMPLE-AND-2023',
    details: 'End-to-end Android application building, signed release bundles, store listing assets, and staged rollout strategies.',
    tech: ['Android', 'Release Ops'],
  },
  {
    id: 'cert-oop',
    slug: 'object-oriented-programming',
    title: 'Object-Oriented Programming & Clean Design',
    issuer: 'Udemy',
    date: '2023-06-03',
    category: 'Foundations',
    credentialId: 'SAMPLE-OOP-2023',
    details: 'Encapsulation, composition over inheritance, SOLID principles, and practical refactoring techniques.',
    tech: ['OOP', 'Architecture'],
  },
  {
    id: 'cert-git',
    slug: 'git-and-github-workflows',
    title: 'Git for Beginners & Collaborative Workflows',
    issuer: 'GitHub Learning',
    date: '2023-01-25',
    category: 'Foundations',
    credentialId: 'SAMPLE-GIT-2023',
    details: 'Branching strategies, pull request reviews, rebasing, conflict resolution, and GitHub Actions automation basics.',
    tech: ['Git', 'GitHub Actions'],
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'What does Prerna Kumari specialize in?',
    answer: 'I specialize in responsive web applications (React, JavaScript, TypeScript, Tailwind CSS) and cross-platform mobile apps (Flutter & Dart), alongside clean UI/UX architecture and REST API integration.',
  },
  {
    id: 'faq-2',
    question: 'Are you available for freelance or full-time opportunities?',
    answer: 'Yes, I am open to selective freelance projects, product consulting, and full-time frontend or full-stack software developer roles. You can leave a note on the Contact page or send an email directly.',
  },
  {
    id: 'faq-3',
    question: 'How is data stored on this portfolio website?',
    answer: 'This website runs entirely as a static frontend hosted with HashRouter. Saved bookmarks, recently viewed items, search history, contact form drafts, and preferences are stored only in your browser localStorage and never leave your device.',
  },
  {
    id: 'faq-4',
    question: 'Can I download a copy of your resume?',
    answer: 'Yes. Visit the Resume page (or click the Download Resume button in the sidebar) to download a clean formatted resume summary or print the styled CV view directly from your browser.',
  },
  {
    id: 'faq-5',
    question: 'Does the contact form send emails to a live server?',
    answer: 'In this static version there is no backend server connected. Submitting the form validates your message and saves a local demo receipt in your browser localStorage so you can test the full workflow.',
  },
];

export function generateResumeText() {
  const lines = [
    `${PROFILE.name.toUpperCase()} — ${PROFILE.role}`,
    `Email: ${PROFILE.email} | GitHub: ${PROFILE.githubUrl}`,
    `Location: ${PROFILE.location}`,
    '',
    'SUMMARY',
    ...PROFILE.bio,
    '',
    'EXPERIENCE',
    ...EXPERIENCE.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period})`,
      exp.summary,
      ...exp.highlights.map((h) => `  - ${h}`),
      '',
    ]),
    'EDUCATION',
    ...EDUCATION.map((edu) => `${edu.degree} — ${edu.institution} (${edu.period})`),
    '',
    'CORE SKILLS',
    ...SKILL_GROUPS.map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(', ')}`),
    '',
    'NOTE: Portfolio resume generated locally from sample static data.',
  ];
  return lines.join('\n');
}
