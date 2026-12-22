# Prerna Kumari — Software Developer Portfolio

A responsive, multi-page static portfolio website built with **Vite**, **React (JSX)**, **Tailwind CSS v4**, **React Router (`HashRouter`)**, **Lucide React**, and **Framer Motion**, inspired by the layout, charcoal palette, and navigation structure of [aakashrajbanshi.com.np](https://aakashrajbanshi.com.np/) and fully rebranded for **Prerna Kumari** (`Aman22kr`).

## 1. What This Website Does
This application presents a personal developer portfolio featuring an About overview, interactive Resume, filterable Portfolio with project case-study pages, Technical Blog with full articles, global Search, Contact form with local draft persistence, Saved Bookmarks & Preferences, and a custom 404 page—running completely client-side with zero backend dependencies.

## 2. Reference Website & Brand Identity
- **Reference Website:** `https://aakashrajbanshi.com.np/`
- **New Brand Name:** `Prerna Kumari`
- **GitHub Username:** `Aman22kr` (`https://github.com/Aman22kr`)
- **Primary Contact:** `prernapr2955@gmail.com`

**Inspection Note:** The publicly accessible homepage HTML, stylesheet design tokens, sitemap sections (`#about`, `#resume`, `#portfolio`, `#blog`, `#contact`), and structured metadata were inspected. The visual system uses the deep charcoal palette (`#121212`, `#1e1e1f`, `#202022`, `#2b2b2c`, `#383838`), warm golden accent (`#ffdb70`), and `Manrope` typography. Dynamic sub-views, search, and bookmarking were designed as natural client-side extensions for the static application.

## 3. Main Pages & Features Implemented
- **About (`/`, `/about`):** Developer intro, key highlight metrics, 4 service cards, dual-row scrolling tech stack marquee (pauseable), featured projects preview, filterable certifications with detail modal, workspace showcase, and accessible FAQ accordion.
- **Resume (`/resume`):** Experience & education timelines, interactive skill proficiency tabs, credential modal viewer, printable CV layout (`Print CV`), and local text resume download (`Download`).
- **Portfolio (`/portfolio`):** Category filter tabs, instant search, sort selector (`Featured`, `Newest`, `A–Z`), load-more pagination, bookmarking, and a blank 16:9 YouTube video placeholder.
- **Project Detail (`/portfolio/:slug`):** Full case study overview, role/timeline metadata, challenge/approach/outcomes breakdown, blank 16:9 walkthrough video placeholder where applicable, bookmark toggle, recently viewed tracking, and previous/next project links.
- **Blog (`/blog`):** Category tabs, live search, sorting, load-more pagination, and reading-list bookmarking.
- **Blog Post (`/blog/:slug`):** Long-form article layout with copyable code snippets, reading time, bookmark toggle, recently viewed tracking, and adjacent article navigation.
- **Contact (`/contact`):** Static location/availability panel, copy-email button, validated contact form with auto-saved draft, simulated local submission receipt, and locally saved message history.
- **Search (`/search`):** Cross-site search synced with URL query parameters (`#/search?q=...`), content-type filters, and persistent recent search history.
- **Saved & Preferences (`/saved`):** Bookmarked projects and articles, recently viewed items, marquee pause toggle, manual reduced-motion toggle, and reset-all-data confirmation dialog.
- **Not Found (`*`):** Custom 404 screen with quick recovery links.
- **Shared Elements:** Persistent sticky sidebar (collapsible on mobile), desktop top tab navigation, compact mobile bottom bar, reusable unobtrusive advertisement placeholder near the bottom of every page, and toast notifications.

## 4. Project Structure
```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/          # Generated portrait, workspace, project & blog imagery
│   ├── components/
│   │   ├── AdPlaceholder.jsx
│   │   ├── Modal.jsx
│   │   ├── PageHeader.jsx
│   │   ├── ProjectArtwork.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Toast.jsx
│   │   └── YouTubePlaceholder.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   ├── blogData.js
│   │   ├── profileData.js
│   │   └── projectsData.js
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── BlogPage.jsx
│   │   ├── BlogPostPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── PortfolioPage.jsx
│   │   ├── ProjectDetailPage.jsx
│   │   ├── ResumePage.jsx
│   │   ├── SavedPage.jsx
│   │   └── SearchPage.jsx
│   ├── utils/
│   │   ├── motion.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

> Note: Tailwind CSS v4 uses `@import "tailwindcss";` and `@theme` directly inside `src/index.css` via `@tailwindcss/vite`, so legacy `tailwind.config.js` and `postcss.config.js` files are intentionally omitted.

## 5. Prerequisites
- **Node.js:** `22.x` recommended (matches `.github/workflows/deploy.yml`). Node 20+ also works.
- **npm:** `10.x` or newer.

## 6. Install Dependencies
```bash
npm ci
```
*(Use `npm install` only when intentionally adding or updating dependencies.)*

## 7. Run Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (configured for port `3000`).

## 8. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```
The optimized static output is written to `dist/` with relative asset paths enabled by `base: './'` in `vite.config.js`.

## 9. How `localStorage` Is Used (and Limitations)
Namespaced keys under `prerna_portfolio_v1_*` store:
- Saved project and article bookmarks (`bookmarks`)
- Recently viewed items (`recent`)
- Search history (`search_history`)
- Contact form auto-saved draft (`contact_draft`)
- Demo contact form submissions (`messages`)
- Display preferences such as marquee pause and reduced motion (`preferences`)

**Limitations:** `localStorage` is strictly local to one browser on one device. It does not synchronize across devices, create user accounts, or transmit data to any server. Storage calls are defensively wrapped so private-browsing restrictions or malformed data do not crash the app.

## 10. Configure GitHub Repository & Username
1. Create a repository under GitHub username **`Aman22kr`** (for example, `prerna-portfolio` or `Aman22kr.github.io`).
2. Update any repository URLs in `src/data/projectsData.js` if you want project cards to link to specific project repositories instead of `https://github.com/Aman22kr`.
3. Because `vite.config.js` uses `base: './'` and routing uses `HashRouter`, no repository-name change is required in Vite or React Router.

## 11. Enable GitHub Pages Using GitHub Actions
1. Push this project to the `main` branch on GitHub.
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Confirm workflow permissions allow reading contents and deploying Pages (already declared in `.github/workflows/deploy.yml`).

## 12. Push Changes & Trigger Automatic Deployment
```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/Aman22kr/<YOUR-REPO-NAME>.git
git push -u origin main
```
Every push to `main` automatically runs `.github/workflows/deploy.yml` (`npm ci` with fallback → `npm run build` → `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4`). You can also trigger it manually via **Actions → Deploy to GitHub Pages → Run workflow**.

## 13. Troubleshooting Common Deployment Issues
- **Blank screen or missing CSS/JS:** Ensure `base: './'` remains in `vite.config.js` and `dist/` is uploaded by `actions/upload-pages-artifact`.
- **404 on refresh:** Confirm `HashRouter` is used in `src/App.jsx` (URLs look like `#/portfolio/doohclick`).
- **Workflow permission error:** In GitHub → **Settings → Actions → General**, allow GitHub Actions read/write permissions for Pages.
- **`npm ci` failure:** Verify `package-lock.json` is committed and matches `package.json`.

## 14. Customizing Brand Name, Content & Visual Theme
- **Brand, Bio, Contacts, Experience, Education, Certifications & FAQs:** Edit `src/data/profileData.js`.
- **Portfolio Projects:** Edit `src/data/projectsData.js`.
- **Blog Articles:** Edit `src/data/blogData.js`.
- **Colors & Fonts:** Adjust CSS variables inside `@theme` in `src/index.css`.
- **Page Metadata & Favicon:** Edit `index.html`, `metadata.json`, and `public/favicon.svg`.
- **Ad Placeholder:** Edit `src/components/AdPlaceholder.jsx` globally.

## 15. Reusing This Template for Another Website
Update the profile constants in `src/data/profileData.js`, swap the portrait and showcase images in `src/assets/images/`, replace `src/data/projectsData.js` and `src/data/blogData.js`, update `<title>` / meta tags in `index.html`, commit the updated lockfile, and push to `main`.

## 16. Mock Implementations & Known Limitations
- **Contact Form:** Client-side validation and demo submission receipt only; messages are saved inside browser `localStorage` and are **not** sent over email or a backend server.
- **Sample Content:** Project client names, timelines, credential IDs, and resume entries are structured sample portfolio data.
- **YouTube Areas:** Preserved as blank 16:9 placeholder components without embedding YouTube or linking externally.
- **Advertisements:** Unobtrusive visual placeholders only; no real ads or third-party ad networks are included.
- **Maps:** Static dark grid location panel replaces any external iframe map embed.
- **Verification Scope:** Dependency resolution, lockfile integrity, production build (`npm run build`), static lint check, and preview checks can be verified locally in this workspace; live GitHub Pages deployment requires pushing to the target GitHub repository.
