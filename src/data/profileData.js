import prernaPortrait from '../assets/images/prerna_portrait_1797918230647.jpg';
import workspaceSetup from '../assets/images/workspace_setup_1797918230752.jpg';

export const CV_PDF_URL = './assets/aistudio/Prerna_Kumari_CV_8491650f.pdf';

export const PROFILE = {
  name: 'Prerna Kumari',
  shortName: 'PK',
  role: 'Economics & Aspiring Ph.D. Scholar',
  tagline: 'Bridging economic theory, econometrics, and data-driven policy through research and teaching.',
  email: 'prernakumari.300902@gmail.com',
  phone: '8825185168',
  location: 'Ranchi, Jharkhand',
  availability: 'Seeking Ph.D. admission & full-time teaching or research positions',
  linkedinUrl: 'https://www.linkedin.com/in/prerna-kumari3009',
  linkedinHandle: 'in/prerna-kumari3009',
  githubUsername: 'Aman22kr',
  githubUrl: 'https://github.com/Aman22kr',
  cvPdfUrl: CV_PDF_URL,
  avatar: prernaPortrait,
  workspaceImage: workspaceSetup,
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prerna-kumari3009', handle: 'in/prerna-kumari3009', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:prernakumari.300902@gmail.com', handle: 'Email', icon: 'mail' },
    { label: 'Phone', href: 'tel:+918825185168', handle: '8825185168', icon: 'phone' },
    { label: 'GitHub', href: 'https://github.com/Aman22kr', handle: '@Aman22kr', icon: 'github' },
  ],
  bio: [
    "I'm an Economics postgraduate (Master's in Agribusiness Economics, Gokhale Institute of Politics and Economics) and BHU Gold Medalist with over a year of industry experience in risk assessment, underwriting, and data-driven analysis, alongside national field survey experience with the National Sample Survey Office (FOD), MoSPI.",
    "I am at the beginning of my journey in academic research and teaching—currently exploring full-time teaching positions, research assistantships, and Ph.D. admission in Economics and allied disciplines. My goal is to contribute thoughtful empirical research while mentoring students by linking economic theory with real-world data and policy.",
  ],
  metrics: [
    { value: '8.99', label: 'B.A. Hons GPA (Gold Medal)' },
    { value: '8.75', label: "Master's GPA (GIPE)" },
    { value: '3', label: 'GIPE Academic Prizes' },
    { value: '1.5+ yrs', label: 'Analysis & Survey Experience' },
  ],
};

export const SERVICES = [
  {
    id: 'research-economics',
    title: 'Empirical Research',
    description: 'Applying microeconomics, macroeconomics, regression, and time-series econometrics to policy, inflation, and agricultural questions.',
    icon: 'book',
  },
  {
    id: 'teaching-mentoring',
    title: 'Teaching & Mentoring',
    description: 'Preparing to teach foundational and applied economics by connecting core theory with intuitive, real-world datasets and case discussions.',
    icon: 'graduation',
  },
  {
    id: 'data-analysis',
    title: 'Data & Risk Analysis',
    description: 'Translating large survey and insurance datasets into structured pricing patterns, inflation trends, and evidence-based insights using Excel and SQL.',
    icon: 'chart',
  },
  {
    id: 'survey-policy',
    title: 'Field Surveys & Policy',
    description: 'Experience collecting and validating CPI retail price data and observing national surveys (HCES, ASUES) under NSO/MoSPI statistical systems.',
    icon: 'compass',
  },
];

export const TECH_STACK_ROW_1 = [
  'Microeconomics',
  'Macroeconomics',
  'Econometrics',
  'Time-Series Analysis',
  'Agribusiness Economics',
  'Indian Agricultural Economics',
  'Public Finance',
  'Inclusive Policy',
];

export const TECH_STACK_ROW_2 = [
  'MS Excel',
  'SQL',
  'IBM Data Analyst',
  'Regression & ADF Tests',
  'CPI & Field Surveys',
  'HCES & ASUES',
  'Risk Assessment',
  'Rural Development Research',
];

export const EXPERIENCE = [
  {
    id: 'exp-xceedance',
    role: 'Underwriting Analyst',
    company: 'Xceedance Consulting India Pvt Ltd',
    period: 'Jul 2024 – Nov 2025',
    location: 'Gurgaon, Haryana',
    summary: 'Economic and statistical analysis for risk assessment, underwriting, and data-driven insurance decision-making (MS Excel, SQL).',
    highlights: [
      'Conducted economic and statistical analyses to assess market and underwriting risks, supporting data-driven decision-making and policy evaluation.',
      'Interpreted complex datasets to identify pricing patterns and risk trends, applying micro and macroeconomic principles in insurance contexts.',
      'Collaborated on research-driven projects to optimize risk models and enhance business outcomes through evidence-based insights.',
    ],
  },
  {
    id: 'exp-mospi',
    role: 'Research Intern',
    company: 'National Sample Survey Office (FOD), MoSPI',
    period: 'May 2023 – July 2023',
    location: 'Ranchi, Jharkhand',
    summary: 'Field survey execution and price/consumption data validation under India’s National Statistical Office (MS Excel).',
    highlights: [
      'Conducted extensive field surveys under the National Statistical Office (FOD) for the Consumer Price Index (CPI), collecting and validating retail price data across income segments to study inflation and consumption patterns.',
      'Assisted in the implementation and observation of multiple national surveys, including HCES and ASUES, strengthening practical knowledge of large-scale statistical systems.',
      'Performed data analysis using economic and statistical frameworks to interpret government scheme outcomes, price variations, and sectoral inflation trends for policy-oriented insights.',
    ],
  },
];

export const RESPONSIBILITIES = [
  {
    id: 'resp-gadgil',
    role: 'Research Head',
    organization: 'SIG Gadgil Centre',
    description: 'Led rural development research initiatives and coordinated student-driven inquiry projects.',
  },
  {
    id: 'resp-adore',
    role: 'Volunteer Educator',
    organization: 'Adore India',
    description: 'Conducted online sessions on personal growth, employability, and language enhancement.',
  },
];

export const EDUCATION = [
  {
    id: 'edu-gipe',
    degree: "Master's in Agribusiness Economics",
    institution: 'Gokhale Institute of Politics and Economics',
    period: 'Aug 2022 – May 2024',
    location: 'Pune, Maharashtra',
    gpa: '8.75',
    details: 'Graduate training in agribusiness economics, agricultural markets, quantitative methods, and inclusive policy. Awarded three subject prizes in 2024.',
  },
  {
    id: 'edu-bhu',
    degree: 'Bachelor of Arts in Economics (Hons)',
    institution: 'Banaras Hindu University',
    period: 'Aug 2019 – May 2022',
    location: 'Varanasi, Uttar Pradesh',
    gpa: '8.99',
    details: 'First Position in B.A. (Hons) Economics — awarded the BHU Gold Medal (2023). Completed econometric research project on public expenditure and economic growth.',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Economics & Policy',
    skills: [
      { name: 'Micro & Macroeconomic Theory', level: 92 },
      { name: 'Indian Agricultural Economics', level: 94 },
      { name: 'Strategic Agro-Food Marketing', level: 92 },
      { name: 'Social Exclusion & Inclusive Policy', level: 90 },
      { name: 'Fiscal Policy & Public Expenditure', level: 88 },
    ],
  },
  {
    category: 'Research & Econometrics',
    skills: [
      { name: 'Regression & Time-Series Analysis', level: 86 },
      { name: 'Diagnostic Tests (ADF, VIF, Normality)', level: 84 },
      { name: 'CPI Field Surveys & Validation', level: 88 },
      { name: 'Large-Scale Surveys (HCES, ASUES)', level: 82 },
      { name: 'Policy-Oriented Interpretation', level: 88 },
    ],
  },
  {
    category: 'Data Tools & Teaching',
    skills: [
      { name: 'MS Excel (Analysis & Modeling)', level: 92 },
      { name: 'SQL', level: 80 },
      { name: 'Data Cleaning & Reporting', level: 88 },
      { name: 'Risk & Underwriting Analytics', level: 85 },
      { name: 'Academic Mentoring & Communication', level: 90 },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-bhu-gold',
    slug: 'bhu-gold-medal-economics',
    title: 'BHU Gold Medal — First Position in B.A. (Hons) Economics',
    issuer: 'Banaras Hindu University',
    date: '2023',
    category: 'Academic Honor',
    details: 'Awarded the university Gold Medal for securing the First Position in the Bachelor of Arts (Hons) Economics examination.',
    tech: ['Economics', 'Academic Excellence'],
  },
  {
    id: 'cert-ibm-da',
    slug: 'ibm-certified-data-analyst',
    title: 'IBM Certified Data Analyst',
    issuer: 'Coursera',
    date: '2024',
    category: 'Certification',
    details: 'Completed professional training covering data preparation, SQL querying, spreadsheet analysis, visualization, and evidence-based reporting.',
    tech: ['SQL', 'MS Excel', 'Data Analysis'],
  },
  {
    id: 'award-sukhatme',
    slug: 'prof-sukhatme-prize',
    title: 'Prof. Sukhatme Prize — Strategic Agro-Food Marketing',
    issuer: 'Gokhale Institute of Politics and Economics',
    date: '2024',
    category: 'Academic Prize',
    details: 'Awarded for achieving the highest marks in Strategic Agro-Food Marketing during the Master’s program.',
    tech: ['Agribusiness', 'Marketing'],
  },
  {
    id: 'award-brahme',
    slug: 'dr-sulabha-brahme-prize',
    title: 'Dr. Sulabha Brahme Prize — Social Exclusion & Inclusive Policy',
    issuer: 'Gokhale Institute of Politics and Economics',
    date: '2024',
    category: 'Academic Prize',
    details: 'Awarded for academic excellence in Social Exclusion and Inclusive Policy.',
    tech: ['Inclusive Policy', 'Development'],
  },
  {
    id: 'award-deshpande',
    slug: 'dr-rs-deshpande-prize',
    title: 'Dr. R.S. Deshpande Prize — Indian Agricultural Economics',
    issuer: 'Gokhale Institute of Politics and Economics',
    date: '2024',
    category: 'Academic Prize',
    details: 'Honored for top academic performance in Indian Agricultural Economics.',
    tech: ['Agricultural Economics', 'Policy'],
  },
];

export const RESEARCH_INTERESTS = [
  'Indian Agricultural Economics & Rural Development',
  'Public Expenditure, Fiscal Policy & Growth',
  'Inflation Measurement, CPI & Consumption Patterns',
  'Social Exclusion, Equity & Inclusive Policy',
  'Agribusiness Value Chains & Risk Analysis',
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'What opportunities is Prerna Kumari currently looking for?',
    answer: 'I am currently between roles and actively seeking Ph.D. admission in Economics or allied policy fields, alongside full-time teaching positions (such as Assistant Professor / Lecturer) and research roles where I can grow in academia.',
  },
  {
    id: 'faq-2',
    question: 'What are your primary areas of academic and research interest?',
    answer: 'My interests span agricultural and agribusiness economics, public expenditure and economic growth, consumer price inflation and national survey systems, inclusive development policy, and applied risk modeling.',
  },
  {
    id: 'faq-3',
    question: 'Can I download your official CV?',
    answer: 'Yes. Click the "Download CV (PDF)" button in the sidebar or on the Resume page to view and download the uploaded PDF version of my CV directly.',
  },
  {
    id: 'faq-4',
    question: 'How does the contact form work on this static site?',
    answer: 'The contact form validates your message and saves a local demo receipt inside your browser localStorage because no backend server is connected. For direct academic or hiring correspondence, please email prernakumari.300902@gmail.com or reach out via LinkedIn.',
  },
  {
    id: 'faq-5',
    question: 'Are you open to remote teaching, tutoring, or research collaboration?',
    answer: 'Yes—I have prior volunteer experience leading online learning sessions with Adore India and am open to both on-site and collaborative academic research or teaching opportunities.',
  },
];
