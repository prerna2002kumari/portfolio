import blogArchImg from '../assets/images/blog_architecture_1797918232404.jpg';

export const BLOG_CATEGORIES = ['All', 'Architecture', 'Frontend', 'Mobile', 'Open Source'];

export const BLOG_POSTS = [
  {
    id: 'post-1',
    slug: 'frontend-architecture-patterns-mvc-to-micro-frontends',
    title: 'Frontend Architecture Patterns: From MVC to Modular Apps',
    category: 'Architecture',
    date: '2026-08-18',
    readTime: '6 min read',
    readMinutes: 6,
    image: blogArchImg,
    artworkType: 'photo',
    excerpt: 'A practical breakdown of how modern frontend codebases evolve from simple templates into composable, maintainable modules.',
    tags: ['Architecture', 'React', 'Maintainability'],
    sections: [
      {
        heading: 'Why architecture matters even in small apps',
        paragraphs: [
          'Most frontend projects do not become difficult to work on overnight. They accumulate friction gradually when state management, data fetching, presentation markup, and persistence helpers are placed inside the same component file.',
          'Separating UI primitives, domain data, and state utilities early makes refactoring painless—whether the app stays a static GitHub Pages portfolio or grows into a multi-team SaaS product.',
        ],
      },
      {
        heading: 'Feature boundaries and predictable imports',
        paragraphs: [
          'Rather than grouping everything strictly by file type once a codebase grows past a dozen screens, prefer keeping shared layout shells small and isolating domain logic in focused data and context modules.',
        ],
        code: `src/
  components/   // Reusable visual & interactive controls
  context/      // Cross-route state & localStorage persistence
  data/         // Structured content & domain metadata
  layouts/      // Shared navigation & page frame
  pages/        // Route-level compositions`,
      },
      {
        heading: 'Key takeaways for everyday shipping',
        paragraphs: [
          'Choose the simplest pattern your team can explain in two minutes. In React applications using HashRouter, clean route modules paired with defensive localStorage wrappers offer extraordinary reliability with zero backend overhead.',
        ],
      },
    ],
  },
  {
    id: 'post-2',
    slug: 'publishing-your-first-npm-package',
    title: 'From Local Code to NPM: Publishing Your First Package',
    category: 'Open Source',
    date: '2026-06-09',
    readTime: '5 min read',
    readMinutes: 5,
    image: null,
    artworkType: 'svg-code',
    accent: '#ffdb70',
    excerpt: 'Practical checklist for packaging reusable JavaScript utilities with clean exports, semantic versioning, and zero bloat.',
    tags: ['NPM', 'Open Source', 'JavaScript'],
    sections: [
      {
        heading: 'Start with a real repeated problem',
        paragraphs: [
          'The best open-source packages start inside real projects. When you copy the same formatting utility or toggle component across three repositories, it is usually ready to be extracted into a focused package.',
        ],
      },
      {
        heading: 'Keep package.json minimal and explicit',
        paragraphs: [
          'Define clear entry points, specify files to include so tests and scratch scripts stay out of the tarball, and avoid unnecessary runtime dependencies that inflate consumer bundles.',
        ],
        code: `{
  "name": "safe-storage-kit",
  "version": "1.0.0",
  "type": "module",
  "exports": {
    ".": "./src/index.js"
  },
  "files": ["src", "README.md"]
}`,
      },
      {
        heading: 'Document limitations openly',
        paragraphs: [
          'Clear README examples, browser support notes, and a changelog save future maintainers far more time than clever abstractions.',
        ],
      },
    ],
  },
  {
    id: 'post-3',
    slug: 'cross-platform-mobile-evaluation-2026',
    title: 'Evaluating Cross-Platform Mobile Toolkits in Practice',
    category: 'Mobile',
    date: '2026-03-22',
    readTime: '7 min read',
    readMinutes: 7,
    image: null,
    artworkType: 'svg-mobile',
    accent: '#7dd3fc',
    excerpt: 'Comparing rendering consistency, team velocity, offline resilience, and animation ergonomics across modern mobile stacks.',
    tags: ['Flutter', 'Mobile', 'Performance'],
    sections: [
      {
        heading: 'Look beyond raw benchmark charts',
        paragraphs: [
          'Choosing a mobile toolkit comes down to product constraints: how custom is your visual system, how heavily do you rely on native hardware APIs, and how quickly can your team ship bug fixes?',
        ],
      },
      {
        heading: 'Animation smoothness and accessibility',
        paragraphs: [
          'Regardless of framework, compositor-friendly animations, crisp touch targets (at least 44px on mobile), and honoring system reduced-motion settings make the biggest difference in perceived polish.',
        ],
      },
    ],
  },
  {
    id: 'post-4',
    slug: 'designing-calm-dark-mode-interfaces',
    title: 'Designing Calm Dark-Mode Interfaces Without Visual Fatigue',
    category: 'Frontend',
    date: '2026-01-14',
    readTime: '4 min read',
    readMinutes: 4,
    image: null,
    artworkType: 'svg-ui',
    accent: '#e9c46a',
    excerpt: 'Why charcoal surface steps, subtle hairline borders, and disciplined accent budgets beat neon glow on dark themes.',
    tags: ['Design Systems', 'CSS', 'Contrast'],
    sections: [
      {
        heading: 'Avoid pure black and blinding white',
        paragraphs: [
          'Deep charcoal (#121212 to #202022) paired with soft off-white text (#fafafa and #d6d6d6) maintains strong legibility while avoiding harsh halation during evening reading sessions.',
        ],
      },
      {
        heading: 'Save your accent color for intent',
        paragraphs: [
          'Reserving a single warm golden accent (#ffdb70) strictly for active links, focused controls, and primary buttons makes every screen immediately scannable without clutter.',
        ],
      },
    ],
  },
  {
    id: 'post-5',
    slug: 'reliable-static-hosting-with-hashrouter-and-github-actions',
    title: 'Zero-Backend Hosting with Vite, HashRouter & GitHub Actions',
    category: 'Architecture',
    date: '2025-11-04',
    readTime: '5 min read',
    readMinutes: 5,
    image: null,
    artworkType: 'svg-analytics',
    accent: '#98c9a3',
    excerpt: 'Avoiding 404 refresh bugs and broken asset paths when deploying single-page React applications to GitHub Pages.',
    tags: ['Vite', 'GitHub Pages', 'CI/CD'],
    sections: [
      {
        heading: 'Why relative base paths matter',
        paragraphs: [
          'GitHub Pages often serves project sites from a repository subpath like /portfolio/. Setting base: "./" in vite.config.js ensures CSS, scripts, and bundled images resolve reliably regardless of repository name.',
        ],
        code: `export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});`,
      },
      {
        heading: 'Automate cleanly with npm ci',
        paragraphs: [
          'Committing a verified package-lock.json lets GitHub Actions reproduce your exact dependency tree on every push to main using actions/deploy-pages.',
        ],
      },
    ],
  },
  {
    id: 'post-6',
    slug: 'defensive-localstorage-state-patterns',
    title: 'Defensive localStorage Patterns for Static Web Apps',
    category: 'Frontend',
    date: '2025-09-12',
    readTime: '4 min read',
    readMinutes: 4,
    image: null,
    artworkType: 'svg-editorial',
    accent: '#f4a261',
    excerpt: 'How to persist bookmarks, drafts, and UI preferences safely without crashing on private browsers or malformed JSON.',
    tags: ['JavaScript', 'State', 'Resilience'],
    sections: [
      {
        heading: 'Always wrap storage calls in try/catch',
        paragraphs: [
          'Storage quotas can fill up, privacy settings can disable access, and users can clear or modify stored strings manually. Centralizing reads and writes inside a tiny safe wrapper keeps components clean and crash-proof.',
        ],
        code: `export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}`,
      },
      {
        heading: 'Namespace your keys',
        paragraphs: [
          'Prefixing keys with an app name and version prevents collisions when multiple local projects share localhost during development.',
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
