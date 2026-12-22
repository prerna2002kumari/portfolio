import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, BookmarkCheck, Search, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProjectArtwork from '../components/ProjectArtwork';
import { BLOG_CATEGORIES, BLOG_POSTS, formatReadableDate } from '../data/blogData';
import { useApp } from '../context/AppContext';
import { cardVariants, pageVariants, sectionVariants } from '../utils/motion';

const POSTS_PER_PAGE = 4;

export default function BlogPage() {
  const { bookmarks, togglePostBookmark } = useApp();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = BLOG_POSTS.filter((post) => {
      const matchesCat = category === 'All' || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'oldest') {
      list = [...list].sort((a, b) => a.date.localeCompare(b.date));
    } else if (sortBy === 'shortest') {
      list = [...list].sort((a, b) => a.readMinutes - b.readMinutes);
    } else {
      list = [...list].sort((a, b) => b.date.localeCompare(a.date));
    }
    return list;
  }, [category, query, sortBy]);

  const displayed = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-8"
    >
      <PageHeader
        title="Notes & writing"
        subtitle="Study notes and reflections on econometrics, CPI field surveys, agricultural markets, and preparing for Ph.D. research and teaching."
      />

      {/* Filters */}
      <motion.div variants={sectionVariants} className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5 border-b border-jet/80 pb-3">
          {BLOG_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setVisibleCount(POSTS_PER_PAGE);
                }}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'text-accent' : 'text-muted hover:text-white-2'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blogCategoryBg"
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
                setVisibleCount(POSTS_PER_PAGE);
              }}
              placeholder="Search articles by topic or keyword..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-jet bg-eerie-1 pl-10 pr-9 py-2.5 text-sm text-white-2 placeholder:text-muted/80 focus:border-accent focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-white-2 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-muted tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort articles"
              className="rounded-xl border border-jet bg-eerie-1 px-3 py-2.5 text-xs font-medium text-white-2 focus:border-accent focus:outline-none cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="shortest">Sort: Quickest read</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Posts Grid */}
      {displayed.length > 0 ? (
        <div className="grid sm:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {displayed.map((post) => {
              const saved = bookmarks.posts.includes(post.slug);
              return (
                <motion.article
                  key={post.id}
                  layout
                  variants={cardVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="group flex flex-col rounded-2xl border border-jet bg-eerie-1 overflow-hidden hover:border-light-gray/35 transition-colors"
                >
                  <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                    <ProjectArtwork
                      image={post.image}
                      alt={post.title}
                      artworkType={post.artworkType}
                      accent={post.accent}
                      className="aspect-[16/9] w-full"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs text-muted">
                        <span>{post.category}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="tabular-nums">{formatReadableDate(post.date)}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{post.readTime}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => togglePostBookmark(post.slug, post.title)}
                        aria-label={saved ? `Remove ${post.title} from reading list` : `Save ${post.title}`}
                        className={`p-1 rounded-md transition-colors cursor-pointer shrink-0 ${
                          saved ? 'text-accent' : 'text-muted hover:text-white-2'
                        }`}
                      >
                        {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>

                    <Link to={`/blog/${post.slug}`} className="mt-2">
                      <h3 className="text-lg font-semibold text-white-2 group-hover:text-accent transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
                      {post.excerpt}
                    </p>

                    <p className="mt-4 pt-3 border-t border-jet/60 text-xs text-light-gray/70">
                      {post.tags.join(' · ')}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="rounded-2xl border border-jet bg-eerie-1 px-6 py-12 text-center">
          <p className="text-sm font-medium text-white-2">No articles matched your search.</p>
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

      {canLoadMore && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + POSTS_PER_PAGE)}
            className="inline-flex items-center rounded-xl border border-jet bg-eerie-1 px-6 py-2.5 text-xs font-semibold text-white-2 hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            Load more articles ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </motion.div>
  );
}
