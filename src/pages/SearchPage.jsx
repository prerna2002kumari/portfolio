import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, BookOpen, Briefcase, Clock, Search, Trash2, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { PROJECTS } from '../data/projectsData';
import { BLOG_POSTS } from '../data/blogData';
import { CERTIFICATIONS } from '../data/profileData';
import { useApp } from '../context/AppContext';
import { pageVariants, sectionVariants } from '../utils/motion';

const FILTER_TYPES = ['All', 'Projects', 'Articles', 'Certifications'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [filterType, setFilterType] = useState('All');
  const { searchHistory, addSearchTerm, clearSearchHistory } = useApp();

  useEffect(() => {
    const paramQ = searchParams.get('q') || '';
    setQuery(paramQ);
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
      addSearchTerm(trimmed);
    } else {
      setSearchParams({});
    }
  };

  const applyTerm = (term) => {
    setQuery(term);
    setSearchParams({ q: term });
    addSearchTerm(term);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = [];

    if (filterType === 'All' || filterType === 'Projects') {
      PROJECTS.forEach((p) => {
        const hay = `${p.title} ${p.shortDesc} ${p.category} ${p.tech.join(' ')}`.toLowerCase();
        if (!q || hay.includes(q)) {
          items.push({
            id: `proj-${p.id}`,
            type: 'Project',
            title: p.title,
            description: p.shortDesc,
            meta: `${p.category} · ${p.year}`,
            to: `/portfolio/${p.slug}`,
          });
        }
      });
    }

    if (filterType === 'All' || filterType === 'Articles') {
      BLOG_POSTS.forEach((b) => {
        const hay = `${b.title} ${b.excerpt} ${b.category} ${b.tags.join(' ')}`.toLowerCase();
        if (!q || hay.includes(q)) {
          items.push({
            id: `post-${b.id}`,
            type: 'Article',
            title: b.title,
            description: b.excerpt,
            meta: `${b.category} · ${b.readTime}`,
            to: `/blog/${b.slug}`,
          });
        }
      });
    }

    if (filterType === 'All' || filterType === 'Certifications') {
      CERTIFICATIONS.forEach((c) => {
        const hay = `${c.title} ${c.issuer} ${c.category} ${c.tech.join(' ')}`.toLowerCase();
        if (!q || hay.includes(q)) {
          items.push({
            id: `cert-${c.id}`,
            type: 'Certification',
            title: c.title,
            description: c.details,
            meta: `${c.issuer} · ${c.date.slice(0, 4)}`,
            to: '/resume',
          });
        }
      });
    }

    return items;
  }, [query, filterType]);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-8"
    >
      <PageHeader
        title="Search"
        subtitle="Find projects, technical articles, skills, and certifications across the entire portfolio."
      />

      {/* Search Form */}
      <motion.form variants={sectionVariants} onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search React, Flutter, architecture, analytics..."
              aria-label="Search entire website"
              className="w-full rounded-xl border border-jet bg-eerie-1 pl-11 pr-10 py-3 text-sm text-white-2 placeholder:text-muted/80 focus:border-accent focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-white-2 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Search
          </button>
        </div>

        {/* Type Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-jet bg-eerie-1">
            {FILTER_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  filterType === type ? 'bg-onyx text-accent' : 'text-muted hover:text-white-2'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <span className="text-xs text-muted tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </motion.form>

      {/* Search History */}
      {searchHistory.length > 0 && (
        <motion.section variants={sectionVariants} className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recent searches</span>
            </p>
            <button
              type="button"
              onClick={clearSearchHistory}
              className="inline-flex items-center gap-1 text-xs text-muted hover:text-danger transition-colors cursor-pointer"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => applyTerm(term)}
                className="rounded-lg border border-jet bg-eerie-1 px-3 py-1.5 text-xs text-light-gray hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </motion.section>
      )}

      {/* Results List */}
      <motion.section variants={sectionVariants} className="space-y-3">
        {results.length > 0 ? (
          results.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group block rounded-xl border border-jet bg-eerie-1 p-4 hover:border-accent/50 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-jet bg-eerie-2 text-accent mt-0.5">
                  {item.type === 'Project' ? (
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  ) : item.type === 'Article' ? (
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Award className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">
                    <span>{item.type}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.meta}</span>
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-white-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted group-hover:text-accent transition-colors mt-2" aria-hidden="true" />
              </div>
            </Link>
          ))
        ) : (
          <div className="rounded-2xl border border-jet bg-eerie-1 px-6 py-12 text-center">
            <p className="text-sm font-medium text-white-2">No results found for &ldquo;{query}&rdquo;</p>
            <p className="mt-1 text-xs text-muted">Try searching for React, Flutter, Dashboard, Architecture, or AWS.</p>
          </div>
        )}
      </motion.section>
    </motion.div>
  );
}
