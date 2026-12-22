import blogArchImg from '../assets/images/blog_architecture_1797918232404.jpg';

export const BLOG_CATEGORIES = ['All', 'Econometrics', 'Policy & Surveys', 'Agribusiness', 'Academic Path'];

export const BLOG_POSTS = [
  {
    id: 'post-phd-journey',
    slug: 'transitioning-from-risk-analytics-to-research-and-teaching',
    title: 'Transitioning from Industry Analytics Toward Research and Teaching',
    category: 'Academic Path',
    date: '2026-11-12',
    readTime: '4 min read',
    readMinutes: 4,
    image: blogArchImg,
    artworkType: 'photo',
    excerpt: 'Reflections on moving from underwriting analysis back toward academic economics, doctoral admission preparation, and mentoring students.',
    tags: ['Ph.D. Prep', 'Teaching', 'Career Transition'],
    sections: [
      {
        heading: 'Starting intentionally in academia',
        paragraphs: [
          'After spending over a year analyzing market and underwriting risk using MS Excel and SQL, I realized that the parts of my work I valued most were asking why patterns emerged, testing hypotheses carefully, and explaining findings clearly to others.',
          'Entering research and teaching is a new starting point—one that calls for patience, strong methodological foundations, and consistent reading.',
        ],
      },
      {
        heading: 'What industry work brings to the classroom',
        paragraphs: [
          'Working with real datasets helps translate abstract microeconomic and statistical concepts—like pricing risk, variance, and sampling bias—into concrete examples that students can immediately grasp.',
        ],
      },
    ],
  },
  {
    id: 'post-econometric-checks',
    slug: 'why-diagnostic-tests-matter-in-time-series-economics',
    title: 'Why Diagnostic Tests Matter in Time-Series Economics',
    category: 'Econometrics',
    date: '2026-08-24',
    readTime: '5 min read',
    readMinutes: 5,
    image: null,
    artworkType: 'svg-analytics',
    accent: '#ffdb70',
    excerpt: 'Study notes from my undergraduate project on public expenditure and growth: checking ADF, VIF, autocorrelation, normality, and heteroskedasticity.',
    tags: ['Econometrics', 'Time-Series', 'ADF'],
    sections: [
      {
        heading: 'Avoiding spurious regression',
        paragraphs: [
          'When analyzing macroeconomic series such as public expenditure and GDP growth, two variables can appear strongly correlated simply because both drift upward over time. Stationarity testing via the Augmented Dickey-Fuller (ADF) test is an essential first guard.',
        ],
      },
      {
        heading: 'Checklist before interpreting coefficients',
        paragraphs: [
          'Checking multicollinearity (VIF), residual autocorrelation, heteroskedasticity, and normality ensures that standard errors and policy takeaways remain defensible.',
        ],
        code: `1. Stationarity check      -> Augmented Dickey-Fuller (ADF)
2. Multicollinearity       -> Variance Inflation Factor (VIF)
3. Error variance          -> Heteroskedasticity test
4. Serial dependence       -> Autocorrelation diagnostics
5. Distribution check      -> Residual normality test`,
      },
    ],
  },
  {
    id: 'post-cpi-surveys',
    slug: 'field-lessons-from-cpi-and-national-sample-surveys',
    title: 'Field Lessons from CPI Collection and National Sample Surveys',
    category: 'Policy & Surveys',
    date: '2026-05-19',
    readTime: '5 min read',
    readMinutes: 5,
    image: null,
    artworkType: 'svg-mobile',
    accent: '#7dd3fc',
    excerpt: 'What interning with the National Sample Survey Office (FOD), MoSPI taught me about primary price validation and large-scale data quality.',
    tags: ['CPI', 'MoSPI', 'HCES', 'ASUES'],
    sections: [
      {
        heading: 'Data quality begins in the field',
        paragraphs: [
          'Macroeconomic dashboards often look effortless once published, yet every inflation number depends on careful retail price collection, unit verification, and cross-checking across local markets and income segments.',
        ],
      },
      {
        heading: 'Connecting statistics to household reality',
        paragraphs: [
          'Observing national surveys such as HCES and ASUES highlights how consumption patterns shift across regions and why grounded survey design is indispensable for evaluating public schemes.',
        ],
      },
    ],
  },
  {
    id: 'post-agro-inclusive',
    slug: 'linking-agribusiness-markets-with-inclusive-policy',
    title: 'Linking Agribusiness Markets with Inclusive Policy',
    category: 'Agribusiness',
    date: '2026-02-08',
    readTime: '4 min read',
    readMinutes: 4,
    image: null,
    artworkType: 'svg-editorial',
    accent: '#98c9a3',
    excerpt: 'Exploring how strategic agro-food marketing and social inclusion perspectives complement each other in Indian agricultural research.',
    tags: ['Agribusiness', 'Agricultural Economics', 'Policy'],
    sections: [
      {
        heading: 'Beyond production volumes',
        paragraphs: [
          'Coursework in Indian Agricultural Economics and Strategic Agro-Food Marketing reinforces that farm incomes depend not only on yields, but also on market access, price discovery, storage, and equitable value-chain participation.',
        ],
      },
      {
        heading: 'Where efficiency meets equity',
        paragraphs: [
          'Combining agribusiness market analysis with a Social Exclusion and Inclusive Policy lens creates fertile ground for impactful doctoral research.',
        ],
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}

export function formatReadableDate(isoDate) {
  try {
    const d = new Date(isoDate + 'T00:00:00');
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return isoDate;
  }
}
