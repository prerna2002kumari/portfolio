import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Copy } from 'lucide-react';
import ProjectArtwork from '../components/ProjectArtwork';
import { BLOG_POSTS, formatReadableDate, getPostBySlug } from '../data/blogData';
import { useApp } from '../context/AppContext';
import { pageVariants, sectionVariants } from '../utils/motion';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const { bookmarks, togglePostBookmark, recordRecentItem, showToast } = useApp();

  useEffect(() => {
    if (post) {
      recordRecentItem({
        type: 'post',
        slug: post.slug,
        title: post.title,
        subtitle: `${post.category} · ${post.readTime}`,
      });
    }
  }, [post, recordRecentItem]);

  if (!post) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-2xl font-semibold text-white-2">Article not found</h2>
        <p className="text-sm text-muted max-w-md mx-auto">
          The requested article link does not match any published post.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Blog</span>
        </Link>
      </div>
    );
  }

  const saved = bookmarks.posts.includes(post.slug);
  const currentIdx = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? BLOG_POSTS[currentIdx - 1] : null;
  const nextPost = currentIdx >= 0 && currentIdx < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIdx + 1] : null;

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast('Code snippet copied', 'success');
    } catch {
      showToast('Copy unavailable in this browser');
    }
  };

  return (
    <motion.article
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Notes</span>
        </Link>

        <button
          type="button"
          onClick={() => togglePostBookmark(post.slug, post.title)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
            saved
              ? 'border-accent bg-accent-soft text-accent'
              : 'border-jet bg-eerie-1 text-light-gray hover:text-white-2'
          }`}
        >
          {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
          <span>{saved ? 'Saved to list' : 'Save article'}</span>
        </button>
      </div>

      <motion.header variants={sectionVariants} className="max-w-3xl">
        <p className="text-xs text-muted">
          <span>{post.category}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span className="tabular-nums">{formatReadableDate(post.date)}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span>{post.readTime}</span>
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white-2 leading-tight">
          {post.title}
        </h2>
        <div className="mt-3 h-[3px] w-10 rounded-full bg-accent" aria-hidden="true" />
        <p className="mt-4 text-[15px] text-light-gray/85 leading-relaxed">
          {post.excerpt}
        </p>
      </motion.header>

      <motion.div variants={sectionVariants} className="overflow-hidden rounded-2xl border border-jet bg-eerie-1">
        <ProjectArtwork
          image={post.image}
          alt={post.title}
          artworkType={post.artworkType}
          accent={post.accent}
          className="aspect-[16/9] w-full"
        />
      </motion.div>

      <motion.div variants={sectionVariants} className="space-y-8 max-w-[68ch]">
        {post.sections.map((section, idx) => (
          <section key={idx} className="space-y-3.5">
            <h3 className="text-xl font-semibold text-white-2 leading-snug">
              {section.heading}
            </h3>
            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-[15px] leading-[1.75] text-light-gray/90">
                {p}
              </p>
            ))}
            {section.code && (
              <div className="rounded-xl border border-jet bg-[#141416] overflow-hidden mt-4">
                <div className="flex items-center justify-between px-4 py-2 border-b border-jet/70 text-[11px] text-muted">
                  <span className="font-mono">Example snippet</span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(section.code)}
                    className="inline-flex items-center gap-1 hover:text-accent transition-colors cursor-pointer"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-light-gray">
                  <code>{section.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}

        <div className="pt-4 border-t border-jet/70 text-xs text-muted">
          Topics: <span className="text-light-gray">{post.tags.join(' · ')}</span>
        </div>
      </motion.div>

      <nav aria-label="Adjacent articles" className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-jet/70">
        {prevPost ? (
          <Link
            to={`/blog/${prevPost.slug}`}
            className="rounded-xl border border-jet bg-eerie-1 p-4 hover:border-accent/50 transition-colors"
          >
            <span className="inline-flex items-center gap-1 text-[11px] text-muted">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              Previous article
            </span>
            <p className="mt-1 text-sm font-semibold text-white-2 truncate">{prevPost.title}</p>
          </Link>
        ) : <div />}

        {nextPost && (
          <Link
            to={`/blog/${nextPost.slug}`}
            className="rounded-xl border border-jet bg-eerie-1 p-4 hover:border-accent/50 transition-colors sm:text-right"
          >
            <span className="inline-flex items-center gap-1 text-[11px] text-muted">
              Next article
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
            <p className="mt-1 text-sm font-semibold text-white-2 truncate">{nextPost.title}</p>
          </Link>
        )}
      </nav>
    </motion.article>
  );
}
