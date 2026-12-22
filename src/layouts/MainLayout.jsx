import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Bookmark, Briefcase, FileText, Mail, Menu, Search, User, X } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import AdPlaceholder from '../components/AdPlaceholder';
import Toast from '../components/Toast';
import { PROFILE } from '../data/profileData';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'About', icon: User, match: (p) => p === '/' || p === '/about' },
  { to: '/resume', label: 'Resume', icon: FileText, match: (p) => p.startsWith('/resume') },
  { to: '/portfolio', label: 'Research', icon: Briefcase, match: (p) => p.startsWith('/portfolio') },
  { to: '/blog', label: 'Notes', icon: BookOpen, match: (p) => p.startsWith('/blog') },
  { to: '/contact', label: 'Contact', icon: Mail, match: (p) => p.startsWith('/contact') },
];

export default function MainLayout() {
  const location = useLocation();
  const { totalSavedCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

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
    <div className="min-h-screen bg-smoky text-light-gray pb-10 lg:pb-12">
      {/* Sticky Top Menu Bar for Mobile & Tablet */}
      <header className="no-print lg:hidden sticky top-0 z-40 border-b border-jet bg-eerie-2/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 h-[56px] flex items-center justify-between gap-4">
          <Link
            to="/"
            className="text-sm sm:text-base font-semibold tracking-tight text-white-2 whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </Link>

          {/* Tablet inline top menu (md to lg) */}
          <nav aria-label="Tablet navigation" className="hidden md:flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const active = item.match(location.pathname);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-accent' : 'text-light-gray/80 hover:text-white-2'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="tabletNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[15px] h-[2px] bg-accent rounded-full"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Utility links + Mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/search"
              aria-label="Search site"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                location.pathname.startsWith('/search')
                  ? 'bg-accent text-smoky'
                  : 'bg-onyx text-light-gray hover:text-accent'
              }`}
            >
              <Search className="h-4 w-4" />
            </Link>
            <Link
              to="/saved"
              aria-label={`Saved items (${totalSavedCount})`}
              className={`inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors tabular-nums ${
                location.pathname.startsWith('/saved')
                  ? 'bg-accent text-smoky'
                  : 'bg-onyx text-light-gray hover:text-accent'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>{totalSavedCount}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-top-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg bg-onyx text-light-gray hover:text-accent transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Panel */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-top-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-jet bg-eerie-2"
            >
              <div className="px-4 py-3 grid gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = item.match(location.pathname);
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-accent-soft text-accent'
                          : 'text-light-gray hover:bg-onyx hover:text-white-2'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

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
                  <Link to="/resume" className="hover:text-accent transition-colors whitespace-nowrap">Resume</Link>
                  <Link to="/portfolio" className="hover:text-accent transition-colors whitespace-nowrap">Research</Link>
                  <Link to="/blog" className="hover:text-accent transition-colors whitespace-nowrap">Notes</Link>
                  <Link to="/search" className="hover:text-accent transition-colors whitespace-nowrap">Search</Link>
                  <Link to="/contact" className="hover:text-accent transition-colors whitespace-nowrap">Contact</Link>
                </div>
              </footer>
            </div>
          </main>
        </div>
      </div>

      <Toast />
    </div>
  );
}
