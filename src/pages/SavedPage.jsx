import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Clock, RotateCcw, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import { PROJECTS } from '../data/projectsData';
import { BLOG_POSTS, formatReadableDate } from '../data/blogData';
import { useApp } from '../context/AppContext';
import { pageVariants, sectionVariants } from '../utils/motion';

export default function SavedPage() {
  const {
    bookmarks,
    recentlyViewed,
    preferences,
    updatePreference,
    toggleProjectBookmark,
    togglePostBookmark,
    resetAllData,
  } = useApp();

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const savedProjects = PROJECTS.filter((p) => bookmarks.projects.includes(p.slug));
  const savedPosts = BLOG_POSTS.filter((p) => bookmarks.posts.includes(p.slug));

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-9"
    >
      <PageHeader
        title="Saved & preferences"
        subtitle="Bookmarks, recently viewed pages, and display preferences stored only inside your browser localStorage."
        action={
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-jet bg-eerie-1 px-3.5 py-2 text-xs font-medium text-muted hover:text-danger hover:border-danger/50 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset local data</span>
          </button>
        }
      />

      {/* Saved Projects */}
      <motion.section variants={sectionVariants} className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Bookmark className="h-4 w-4 text-accent" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-white-2">
            Saved projects ({savedProjects.length})
          </h3>
        </div>

        {savedProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-3">
            {savedProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-jet bg-eerie-1 p-4 flex items-start justify-between gap-3"
              >
                <Link to={`/portfolio/${project.slug}`} className="min-w-0 flex-1 group">
                  <p className="text-xs text-muted">
                    {project.category} · {project.year}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white-2 group-hover:text-accent transition-colors truncate">
                    {project.title}
                  </p>
                  <p className="mt-1 text-xs text-muted line-clamp-2">{project.shortDesc}</p>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleProjectBookmark(project.slug, project.title)}
                  aria-label={`Remove ${project.title}`}
                  className="p-1.5 rounded-lg text-muted hover:text-danger hover:bg-onyx transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-jet bg-eerie-1 px-5 py-6 text-xs text-muted">
            No saved projects yet. Browse the{' '}
            <Link to="/portfolio" className="text-accent hover:underline">
              Portfolio
            </Link>{' '}
            to bookmark items for quick access.
          </div>
        )}
      </motion.section>

      {/* Saved Articles */}
      <motion.section variants={sectionVariants} className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Bookmark className="h-4 w-4 text-accent" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-white-2">
            Saved articles ({savedPosts.length})
          </h3>
        </div>

        {savedPosts.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-3">
            {savedPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-xl border border-jet bg-eerie-1 p-4 flex items-start justify-between gap-3"
              >
                <Link to={`/blog/${post.slug}`} className="min-w-0 flex-1 group">
                  <p className="text-xs text-muted">
                    {post.category} · {formatReadableDate(post.date)}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white-2 group-hover:text-accent transition-colors leading-snug">
                    {post.title}
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => togglePostBookmark(post.slug, post.title)}
                  aria-label={`Remove ${post.title}`}
                  className="p-1.5 rounded-lg text-muted hover:text-danger hover:bg-onyx transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-jet bg-eerie-1 px-5 py-6 text-xs text-muted">
            No saved articles yet. Explore the{' '}
            <Link to="/blog" className="text-accent hover:underline">
              Blog
            </Link>{' '}
            to build your reading list.
          </div>
        )}
      </motion.section>

      {/* Recently Viewed */}
      <motion.section variants={sectionVariants} className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-white-2">Recently viewed</h3>
        </div>

        {recentlyViewed.length > 0 ? (
          <div className="divide-y divide-jet/70 rounded-xl border border-jet bg-eerie-1 overflow-hidden">
            {recentlyViewed.map((entry) => (
              <Link
                key={`${entry.type}-${entry.slug}`}
                to={entry.type === 'project' ? `/portfolio/${entry.slug}` : `/blog/${entry.slug}`}
                className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-onyx/40 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white-2 truncate">{entry.title}</p>
                  <p className="text-xs text-muted">
                    {entry.type === 'project' ? 'Project' : 'Article'} · {entry.subtitle}
                  </p>
                </div>
                <span className="text-[11px] text-muted tabular-nums shrink-0">
                  {new Date(entry.viewedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-jet bg-eerie-1 px-5 py-6 text-xs text-muted">
            Items you open in Portfolio or Blog will appear here automatically.
          </div>
        )}
      </motion.section>

      {/* Preferences */}
      <motion.section variants={sectionVariants} className="space-y-3 pt-4 border-t border-jet/70">
        <h3 className="text-lg font-semibold text-white-2">Display preferences</h3>
        <div className="rounded-2xl border border-jet bg-eerie-1 divide-y divide-jet/70">
          <div className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-medium text-white-2">Pause marquee ribbon</p>
              <p className="text-xs text-muted">Keep the tech stack marquee stationary on the About page.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.pauseMarquee}
              onClick={() => updatePreference('pauseMarquee', !preferences.pauseMarquee)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                preferences.pauseMarquee ? 'bg-accent' : 'bg-onyx border border-jet'
              }`}
            >
              <span
                className={`block h-4 w-4 rounded-full transition-transform ${
                  preferences.pauseMarquee
                    ? 'translate-x-6 bg-smoky'
                    : 'translate-x-1 bg-light-gray'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-medium text-white-2">Reduce interface motion</p>
              <p className="text-xs text-muted">Overrides expressive page transitions in addition to OS reduced-motion settings.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.reduceMotion}
              onClick={() => updatePreference('reduceMotion', !preferences.reduceMotion)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                preferences.reduceMotion ? 'bg-accent' : 'bg-onyx border border-jet'
              }`}
            >
              <span
                className={`block h-4 w-4 rounded-full transition-transform ${
                  preferences.reduceMotion
                    ? 'translate-x-6 bg-smoky'
                    : 'translate-x-1 bg-light-gray'
                }`}
              />
            </button>
          </div>
        </div>
      </motion.section>

      <Modal
        isOpen={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        title="Reset all local data?"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-muted leading-relaxed">
          This clears your saved bookmarks, recently viewed list, search history, contact form drafts, local messages, and display preferences stored in this browser.
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setConfirmClearOpen(false)}
            className="rounded-xl border border-jet bg-onyx px-4 py-2 text-xs font-medium text-light-gray hover:text-white-2 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              resetAllData();
              setConfirmClearOpen(false);
            }}
            className="rounded-xl bg-danger px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
          >
            Clear everything
          </button>
        </div>
      </Modal>
    </motion.div>
  );
}
