import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ExternalLink, Github } from 'lucide-react';
import ProjectArtwork from '../components/ProjectArtwork';
import YouTubePlaceholder from '../components/YouTubePlaceholder';
import { PROJECTS, getProjectBySlug } from '../data/projectsData';
import { useApp } from '../context/AppContext';
import { pageVariants, sectionVariants } from '../utils/motion';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const { bookmarks, toggleProjectBookmark, recordRecentItem } = useApp();

  useEffect(() => {
    if (project) {
      recordRecentItem({
        type: 'project',
        slug: project.slug,
        title: project.title,
        subtitle: `${project.category} · ${project.year}`,
      });
    }
  }, [project, recordRecentItem]);

  if (!project) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-2xl font-semibold text-white-2">Project not found</h2>
        <p className="text-sm text-muted max-w-md mx-auto">
          The requested project identifier does not match any item in the portfolio.
        </p>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  const saved = bookmarks.projects.includes(project.slug);
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  return (
    <motion.article
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-8"
    >
      {/* Breadcrumb & Save Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Research</span>
        </Link>

        <button
          type="button"
          onClick={() => toggleProjectBookmark(project.slug, project.title)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
            saved
              ? 'border-accent bg-accent-soft text-accent'
              : 'border-jet bg-eerie-1 text-light-gray hover:text-white-2'
          }`}
        >
          {saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
          <span>{saved ? 'Saved' : 'Save project'}</span>
        </button>
      </div>

      {/* Heading */}
      <motion.header variants={sectionVariants}>
        <p className="text-xs text-muted">
          <span>{project.category}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span className="tabular-nums">{project.year}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span>{project.timeline}</span>
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white-2">
          {project.title}
        </h2>
        <div className="mt-3 h-[3px] w-10 rounded-full bg-accent" aria-hidden="true" />
        <p className="mt-4 text-[15px] text-light-gray/90 leading-relaxed max-w-3xl">
          {project.overview}
        </p>
      </motion.header>

      {/* Main Artwork */}
      <motion.div variants={sectionVariants} className="overflow-hidden rounded-2xl border border-jet bg-eerie-1">
        <ProjectArtwork
          image={project.image}
          alt={project.title}
          artworkType={project.artworkType}
          accent={project.accent}
          className="aspect-[16/10] w-full"
        />
      </motion.div>

      {/* Metadata Strip */}
      <motion.div
        variants={sectionVariants}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl border border-jet bg-eerie-1 p-5 text-xs"
      >
        <div>
          <p className="text-muted">Role</p>
          <p className="mt-1 font-medium text-white-2">{project.role}</p>
        </div>
        <div>
          <p className="text-muted">Context</p>
          <p className="mt-1 font-medium text-white-2">{project.client}</p>
        </div>
        <div>
          <p className="text-muted">Timeline</p>
          <p className="mt-1 font-medium text-white-2 tabular-nums">{project.timeline}</p>
        </div>
        <div>
          <p className="text-muted">Stack</p>
          <p className="mt-1 font-medium text-white-2">{project.tech.slice(0, 3).join(', ')}</p>
        </div>
      </motion.div>

      {/* Case Study Breakdown */}
      <motion.div variants={sectionVariants} className="grid sm:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-jet bg-eerie-1 p-5 space-y-2">
          <h3 className="text-sm font-semibold text-white-2">Challenge</h3>
          <p className="text-sm text-muted leading-relaxed">{project.challenge}</p>
        </div>
        <div className="rounded-2xl border border-jet bg-eerie-1 p-5 space-y-2">
          <h3 className="text-sm font-semibold text-white-2">Approach</h3>
          <p className="text-sm text-muted leading-relaxed">{project.solution}</p>
        </div>
      </motion.div>

      {/* Outcomes */}
      <motion.section variants={sectionVariants} className="space-y-3">
        <h3 className="text-lg font-semibold text-white-2">Key highlights</h3>
        <ul className="space-y-2 text-sm text-light-gray/90">
          {project.outcomes.map((outcome, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Optional Video Walkthrough Slot (Blank Placeholder) */}
      {project.hasVideoPlaceholder && (
        <motion.section variants={sectionVariants} className="space-y-3">
          <h3 className="text-lg font-semibold text-white-2">Demo walkthrough</h3>
          <YouTubePlaceholder label={project.videoLabel || `${project.title} demo video placeholder`} />
        </motion.section>
      )}

      {/* Tech & External Links */}
      <motion.div
        variants={sectionVariants}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-jet/70"
      >
        <p className="text-xs text-muted">
          Technologies: <span className="text-light-gray">{project.tech.join(' · ')}</span>
        </p>
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-jet bg-eerie-1 px-4 py-2 text-xs font-medium text-white-2 hover:border-accent hover:text-accent transition-colors"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Repository</span>
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Previous / Next Navigation */}
      <nav aria-label="Adjacent projects" className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-jet/70">
        {prevProject ? (
          <Link
            to={`/portfolio/${prevProject.slug}`}
            className="rounded-xl border border-jet bg-eerie-1 p-4 hover:border-accent/50 transition-colors"
          >
            <span className="inline-flex items-center gap-1 text-[11px] text-muted">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              Previous project
            </span>
            <p className="mt-1 text-sm font-semibold text-white-2 truncate">{prevProject.title}</p>
          </Link>
        ) : <div />}

        {nextProject && (
          <Link
            to={`/portfolio/${nextProject.slug}`}
            className="rounded-xl border border-jet bg-eerie-1 p-4 hover:border-accent/50 transition-colors sm:text-right"
          >
            <span className="inline-flex items-center gap-1 text-[11px] text-muted">
              Next project
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
            <p className="mt-1 text-sm font-semibold text-white-2 truncate">{nextProject.title}</p>
          </Link>
        )}
      </nav>
    </motion.article>
  );
}
