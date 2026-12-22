import React, { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Bookmark, Briefcase, FileText, Mail, Search, User } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import AdPlaceholder from '../components/AdPlaceholder';
import Toast from '../components/Toast';
import { PROFILE } from '../data/profileData';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'About', icon: User, match: (p) => p === '/' || p === '/about' },
  { to: '/resume', label: 'Resume', icon: FileText, match: (p) => p.startsWith('/resume') },
  { to: '/portfolio', label: 'Portfolio', icon: Briefcase, match: (p) => p.startsWith('/portfolio') },
  { to: '/blog', label: 'Blog', icon: BookOpen, match: (p) => p.startsWith('/blog') },
  { to: '/contact', label: 'Contact', icon: Mail, match: (p) => p.startsWith('/contact') },
];

export default function MainLayout() {
  const location = useLocation();
  const { totalSavedCount } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const currentSlotName =
    location.pathname === '/' || location.pathname === '/about'
      ? 'About Page'
      : location.pathname.startsWith('/portfolio')
      ? 'Portfolio'
      : location.pathname.startsWith('/blog')
      ? 'Blog'
      : location.pathname.startsWith('/resume')
      ? 'Resume'
      : location.pathname.startsWith('/contact')
      ? 'Contact'
      : 'Directory';

  return (
    <div className="min-h-screen bg-smoky text-light-gray pb-20 lg:pb-12">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-7 items-stretch lg:items-start">
          <Sidebar />

          <main className="relative min-w-0 flex-1 rounded-[20px] border border-jet bg-eerie-2 overflow-hidden">
            {/* Desktop Top Navigation inside the main vCard panel */}
            <header className="no-print hidden lg:flex items-center justify-between gap-8 px-8 h-[64px] border-b border-jet/80 bg-eerie-1/60">
              <nav aria-label="Primary navigation" className="flex items-center gap-7">
                {NAV_ITEMS.map((item) => {
                  const active = item.match(location.pathname);
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active ? 'text-accent' : 'text-light-gray/80 hover:text-white-2'
                      }`}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="desktopNavIndicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-accent rounded-full"
                        />
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to="/search"
                  aria-label="Search site"
                  title="Search"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                    location.pathname.startsWith('/search')
                      ? 'bg-accent text-smoky'
                      : 'text-light-gray/80 hover:text-white-2 hover:bg-onyx'
                  }`}
                >
                  <Search className="h-4 w-4" />
                </Link>
                <Link
                  to="/saved"
                  aria-label={`Saved items (${totalSavedCount})`}
                  title="Saved items"
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    location.pathname.startsWith('/saved')
                      ? 'bg-accent text-smoky'
                      : 'text-light-gray/80 hover:text-white-2 hover:bg-onyx'
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                  <span className="tabular-nums">{totalSavedCount}</span>
                </Link>
              </div>
            </header>

            {/* Mobile/Tablet compact top utility bar */}
            <header className="no-print flex lg:hidden items-center justify-between gap-4 px-5 py-3.5 border-b border-jet/80 bg-eerie-1/60">
              <span className="text-xs font-medium text-muted whitespace-nowrap">
                {NAV_ITEMS.find((i) => i.match(location.pathname))?.label || 'Explore'}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  to="/search"
                  aria-label="Search site"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-onyx text-light-gray hover:text-accent transition-colors"
                >
                  <Search className="h-4 w-4" />
                </Link>
                <Link
                  to="/saved"
                  aria-label="Saved items"
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-onyx px-2.5 text-xs font-medium text-light-gray hover:text-accent transition-colors tabular-nums"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>{totalSavedCount}</span>
                </Link>
              </div>
            </header>

            {/* Page Content */}
            <div className="p-5 sm:p-7 lg:p-9">
              <AnimatePresence mode="wait">
                <div key={location.pathname}>
                  <Outlet />
                </div>
              </AnimatePresence>

              {/* Compact Advertisement Placeholder above Footer */}
              <div className="mt-10 pt-6 border-t border-jet/60">
                <AdPlaceholder slot={currentSlotName} />
              </div>

              {/* Subtle Footer */}
              <footer className="no-print mt-6 pt-5 border-t border-jet/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted">
                <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite & Tailwind CSS.</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Link to="/" className="hover:text-accent transition-colors whitespace-nowrap">About</Link>
                  <Link to="/portfolio" className="hover:text-accent transition-colors whitespace-nowrap">Portfolio</Link>
                  <Link to="/blog" className="hover:text-accent transition-colors whitespace-nowrap">Blog</Link>
                  <Link to="/search" className="hover:text-accent transition-colors whitespace-nowrap">Search</Link>
                  <Link to="/contact" className="hover:text-accent transition-colors whitespace-nowrap">Contact</Link>
                </div>
              </footer>
            </div>
          </main>
        </div>
      </div>

      {/* Compact Mobile Bottom Navigation Bar (≤ 60px high, well under 15% cap) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-40 h-[58px] border-t border-jet bg-eerie-2/95 backdrop-blur-md flex items-center justify-around px-2"
      >
        {NAV_ITEMS.map((item) => {
          const active = item.match(location.pathname);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-lg text-[11px] font-medium min-w-[56px] transition-colors ${
                active ? 'text-accent' : 'text-muted hover:text-white-2'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="whitespace-nowrap">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <Toast />
    </div>
  );
}
