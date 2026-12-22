import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, BookmarkCheck, Search, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProjectArtwork from '../components/ProjectArtwork';
import YouTubePlaceholder from '../components/YouTubePlaceholder';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projectsData';
import { useApp } from '../context/AppContext';
import { cardVariants, pageVariants, sectionVariants } from '../utils/motion';

const PAGE_SIZE = 6;

export default function PortfolioPage() {
  const { bookmarks, toggleProjectBookmark } = useApp();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PROJECTS.filter((project) => {
      const matchesCat = category === 'All' || project.category === category;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDesc.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => Number(b.year) - Number(a.year));
    } else if (sortBy === 'alpha') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.year) - Number(a.year));
    }
    return list;
  }, [category, query, sortBy]);

  const displayed = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-8"
    >
      <PageHeader
        title="Portfolio"
        subtitle="Selected web applications, mobile products, UI systems, and open-source tools. Sample case studies are labeled on detail pages."
      />

      {/* Filter & Search Toolbar */}
      <motion.div variants={sectionVariants} className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5 border-b border-jet/80 pb-3">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'text-accent' : 'text-muted hover:text-white-2'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolioCategoryBg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-onyx border border-jet"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Filter projects by title or tech..."
              aria-label="Filter projects"
              className="w-full rounded-xl border border-jet bg-eerie-1 pl-10 pr-9 py-2.5 text-sm text-white-2 placeholder:text-muted/80 focus:border-accent focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-white-2 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-muted tabular-nums whitespace-nowrap">
              {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort projects"
              className="rounded-xl border border-jet bg-eerie-1 px-3 py-2.5 text-xs font-medium text-white-2 focus:border-accent focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="alpha">Sort: A–Z</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Projects Grid */}
      {displayed.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {displayed.map((project) => {
              const saved = bookmarks.projects.includes(project.slug);
              return (
                <motion.article
                  key={project.id}
                  layout
                  variants={cardVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="group flex flex-col rounded-2xl border border-jet bg-eerie-1 overflow-hidden hover:border-light-gray/35 transition-colors"
                >
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="relative block overflow-hidden"
                  >
                    <ProjectArtwork
                      image={project.image}
                      alt={project.title}
                      artworkType={project.artworkType}
                      accent={project.accent}
                      className="aspect-[4/3] w-full"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-smoky/80 border border-jet/80 text-accent opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs text-muted">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleProjectBookmark(project.slug, project.title)}
                        aria-label={saved ? `Remove ${project.title} from saved` : `Save ${project.title}`}
                        className={`p-1 rounded-md transition-colors cursor-pointer ${
                          saved ? 'text-accent' : 'text-muted hover:text-white-2'
                        }`}
                      >
                        {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>

                    <Link to={`/portfolio/${project.slug}`} className="mt-1.5">
                      <h3 className="text-base font-semibold text-white-2 group-hover:text-accent transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-2 flex-1">
                      {project.shortDesc}
                    </p>

                    <p className="mt-3 pt-3 border-t border-jet/60 text-[11px] text-light-gray/70 truncate">
                      {project.tech.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="rounded-2xl border border-jet bg-eerie-1 px-6 py-12 text-center">
          <p className="text-sm font-medium text-white-2">No projects match your current filters.</p>
          <p className="mt-1 text-xs text-muted">Try adjusting the category tab or search keyword.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-4 inline-flex items-center rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Load More Control */}
      {canLoadMore && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center rounded-xl border border-jet bg-eerie-1 px-6 py-2.5 text-xs font-semibold text-white-2 hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            Load more projects ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Featured Walkthrough Video Area (Blank Placeholder) */}
      <motion.section variants={sectionVariants} className="pt-4 border-t border-jet/70">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white-2">Product walkthrough reel</h3>
          <p className="mt-1 text-xs text-muted">
            Layout slot preserved in 16:9 ratio as a blank placeholder instead of embedding YouTube.
          </p>
        </div>
        <YouTubePlaceholder label="Portfolio demo reel (placeholder frame — external video embed disabled)" />
      </motion.section>
    </motion.div>
  );
}
