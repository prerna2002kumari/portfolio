import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronDown,
  Code2,
  Palette,
  Pause,
  Play,
  Server,
  Smartphone,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import {
  CERTIFICATIONS,
  FAQS,
  PROFILE,
  SERVICES,
  TECH_STACK_ROW_1,
  TECH_STACK_ROW_2,
} from '../data/profileData';
import { PROJECTS } from '../data/projectsData';
import ProjectArtwork from '../components/ProjectArtwork';
import { useApp } from '../context/AppContext';
import { cardVariants, pageVariants, sectionVariants, staggerGridVariants } from '../utils/motion';

function ServiceIcon({ icon }) {
  switch (icon) {
    case 'smartphone':
      return <Smartphone className="h-5 w-5 text-accent" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-5 w-5 text-accent" aria-hidden="true" />;
    case 'palette':
      return <Palette className="h-5 w-5 text-accent" aria-hidden="true" />;
    default:
      return <Server className="h-5 w-5 text-accent" aria-hidden="true" />;
  }
}

export default function AboutPage() {
  const { preferences, updatePreference } = useApp();
  const [certCategory, setCertCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const [openFaqId, setOpenFaqId] = useState(FAQS[0]?.id || null);

  const certCategories = useMemo(
    () => ['All', ...new Set(CERTIFICATIONS.map((c) => c.category))],
    []
  );

  const visibleCerts = useMemo(() => {
    if (certCategory === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.category === certCategory);
  }, [certCategory]);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured).slice(0, 3),
    []
  );

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-10"
    >
      {/* About Introduction */}
      <section>
        <PageHeader title="About me" />
        <motion.div variants={sectionVariants} className="space-y-4 text-[15px] leading-relaxed text-light-gray/90 max-w-3xl">
          {PROFILE.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </motion.div>

        {/* Key Highlights Row */}
        <motion.div
          variants={staggerGridVariants}
          className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
        >
          {PROFILE.metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={cardVariants}
              className="rounded-xl border border-jet bg-eerie-1 px-4 py-4"
            >
              <p className="text-2xl font-semibold text-white-2 tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-muted">{metric.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* What I'm Doing */}
      <motion.section variants={sectionVariants}>
        <h3 className="text-xl font-semibold text-white-2 mb-5">What I&apos;m doing</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {SERVICES.map((service) => (
            <motion.article
              key={service.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-jet bg-eerie-1 p-5 flex items-start gap-4"
            >
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-jet bg-eerie-2">
                <ServiceIcon icon={service.icon} />
              </div>
              <div className="min-w-0">
                <h4 className="text-base font-semibold text-white-2">{service.title}</h4>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* Tech Stack Marquee */}
      <motion.section variants={sectionVariants}>
        <div className="flex items-center justify-between gap-4 mb-4">
          <h3 className="text-xl font-semibold text-white-2">Tech stack & tools</h3>
          <button
            type="button"
            onClick={() => updatePreference('pauseMarquee', !preferences.pauseMarquee)}
            aria-label={preferences.pauseMarquee ? 'Resume scrolling tech stack' : 'Pause scrolling tech stack'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-jet bg-eerie-1 px-3 py-1.5 text-xs font-medium text-light-gray hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {preferences.pauseMarquee ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <div
          className={`marquee-container relative overflow-hidden rounded-2xl border border-jet bg-eerie-1 py-5 space-y-3 ${
            preferences.pauseMarquee ? 'marquee-paused' : ''
          }`}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 z-10 bg-gradient-to-r from-eerie-1 to-transparent" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-eerie-1 to-transparent" aria-hidden="true" />

          <div className="marquee-track gap-6 px-3">
            {[...TECH_STACK_ROW_1, ...TECH_STACK_ROW_1].map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-light-gray/90 whitespace-nowrap"
              >
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          <div className="marquee-track-reverse gap-6 px-3">
            {[...TECH_STACK_ROW_2, ...TECH_STACK_ROW_2].map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted whitespace-nowrap"
              >
                <span className="h-1 w-1 rounded-full bg-jet" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Selected Projects Preview */}
      <motion.section variants={sectionVariants}>
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-xl font-semibold text-white-2">Selected work</h3>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/portfolio/${project.slug}`}
              className="group block rounded-2xl border border-jet bg-eerie-1 overflow-hidden hover:border-light-gray/35 transition-colors"
            >
              <ProjectArtwork
                image={project.image}
                alt={project.title}
                artworkType={project.artworkType}
                accent={project.accent}
                className="aspect-[4/3] w-full"
              />
              <div className="p-4">
                <p className="text-xs text-muted">
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">{project.year}</span>
                </p>
                <h4 className="mt-1 text-sm font-semibold text-white-2 group-hover:text-accent transition-colors truncate">
                  {project.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* Certifications */}
      <motion.section variants={sectionVariants}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h3 className="text-xl font-semibold text-white-2">Certifications</h3>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-eerie-1 border border-jet/80">
            {certCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCertCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  certCategory === cat
                    ? 'bg-onyx text-accent'
                    : 'text-muted hover:text-white-2'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {visibleCerts.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className="group text-left rounded-xl border border-jet bg-eerie-1 p-4 hover:border-accent/50 transition-colors flex items-start gap-3.5 cursor-pointer"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-eerie-2 border border-jet text-accent">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">
                  <span>{cert.issuer}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">{cert.date.slice(0, 4)}</span>
                </p>
                <h4 className="mt-1 text-sm font-medium text-white-2 group-hover:text-accent transition-colors leading-snug">
                  {cert.title}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* Workspace Visual Feature */}
      <motion.section variants={sectionVariants}>
        <h3 className="text-xl font-semibold text-white-2 mb-4">Workspace & setup</h3>
        <div className="overflow-hidden rounded-2xl border border-jet bg-eerie-1">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={PROFILE.workspaceImage}
              alt="Minimalist dark developer desk setup"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted border-t border-jet/70">
            <span>Minimal desk setup built for focused frontend and mobile engineering.</span>
            <span className="font-mono text-[11px] shrink-0">VS Code · Vite · Figma</span>
          </div>
        </div>
      </motion.section>

      {/* FAQ Accordion */}
      <motion.section variants={sectionVariants}>
        <h3 className="text-xl font-semibold text-white-2 mb-4">Frequently asked questions</h3>
        <div className="divide-y divide-jet/80 rounded-2xl border border-jet bg-eerie-1 overflow-hidden">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-onyx/40 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium text-white-2 leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-accent transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm text-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Certification Detail Modal */}
      <Modal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title || 'Certification'}
      >
        {selectedCert && (
          <div className="space-y-4 text-sm text-light-gray/90">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <span>{selectedCert.issuer}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedCert.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Issued {selectedCert.date}</span>
            </div>
            <p className="leading-relaxed">{selectedCert.details}</p>
            <div className="rounded-xl border border-jet bg-eerie-1 px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
              <span className="text-muted">Sample Credential ID</span>
              <span className="font-mono text-white-2">{selectedCert.credentialId}</span>
            </div>
            <div className="text-xs text-muted">
              Topics: {selectedCert.tech.join(' · ')}
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
