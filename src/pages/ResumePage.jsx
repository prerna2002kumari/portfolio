import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Download, GraduationCap, Printer, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  RESPONSIBILITIES,
  SKILL_GROUPS,
} from '../data/profileData';
import { useApp } from '../context/AppContext';
import { pageVariants, sectionVariants } from '../utils/motion';

export default function ResumePage() {
  const { showToast } = useApp();
  const [activeSkillTab, setActiveSkillTab] = useState(SKILL_GROUPS[0].category);
  const [selectedCert, setSelectedCert] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  const activeGroup = SKILL_GROUPS.find((g) => g.category === activeSkillTab) || SKILL_GROUPS[0];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-10"
    >
      <PageHeader
        title="Resume / CV"
        subtitle="Academic qualifications, experience, leadership, honors, and analytical competencies."
        action={
          <div className="no-print flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-jet bg-eerie-1 px-3.5 py-2 text-xs font-medium text-light-gray hover:text-white-2 hover:border-light-gray/40 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <a
              href={PROFILE.cvPdfUrl}
              download="Prerna_Kumari_CV.pdf"
              onClick={() => showToast('Downloading Prerna_Kumari_CV.pdf', 'success')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        }
      />

      {/* Objective */}
      <motion.section
        variants={sectionVariants}
        className="rounded-2xl border border-jet bg-eerie-1 p-5 sm:p-6"
      >
        <h3 className="text-sm font-semibold text-accent mb-2">Objective</h3>
        <p className="text-sm text-light-gray/90 leading-relaxed">
          Analytical professional with over a year of experience in risk assessment, underwriting, and data-driven decision making. Seeking a full-time teaching position and Ph.D. admission to foster academic excellence, build a career in research, and mentor students by linking economic theory with practical, real-world applications.
        </p>
      </motion.section>

      {/* Education Timeline */}
      <motion.section variants={sectionVariants}>
        <div className="flex items-center gap-3 mb-6">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold text-white-2">Education</h3>
        </div>

        <ol className="relative ml-5 border-l border-jet space-y-6 pl-7">
          {EDUCATION.map((edu) => (
            <li key={edu.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-eerie-2"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h4 className="text-base font-semibold text-white-2">{edu.institution}</h4>
                <span className="text-xs font-medium text-accent tabular-nums whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-light-gray">
                {edu.degree}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                <span>{edu.location}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="tabular-nums text-white-2">GPA: {edu.gpa}</span>
              </p>
              <p className="mt-2 text-sm text-light-gray/85 leading-relaxed">
                {edu.details}
              </p>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Experience Timeline */}
      <motion.section variants={sectionVariants}>
        <div className="flex items-center gap-3 mb-6">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold text-white-2">Experience</h3>
        </div>

        <ol className="relative ml-5 border-l border-jet space-y-7 pl-7">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-eerie-2"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h4 className="text-base font-semibold text-white-2">{item.company}</h4>
                <span className="text-xs font-medium text-accent tabular-nums whitespace-nowrap">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted">
                <span className="text-light-gray font-medium">{item.role}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{item.location}</span>
              </p>
              <p className="mt-2.5 text-sm text-light-gray/90 leading-relaxed">
                {item.summary}
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-light-gray/50" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Positions of Responsibility */}
      <motion.section variants={sectionVariants}>
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
            <Users className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold text-white-2">Positions of responsibility</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {RESPONSIBILITIES.map((item) => (
            <div key={item.id} className="rounded-xl border border-jet bg-eerie-1 p-5 space-y-1.5">
              <p className="text-xs font-medium text-accent">{item.organization}</p>
              <h4 className="text-base font-semibold text-white-2">{item.role}</h4>
              <p className="text-sm text-muted leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Skills & Competencies */}
      <motion.section variants={sectionVariants}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h3 className="text-xl font-semibold text-white-2">Core competencies</h3>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-jet bg-eerie-1">
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.category}
                type="button"
                onClick={() => setActiveSkillTab(group.category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeSkillTab === group.category
                    ? 'bg-onyx text-accent'
                    : 'text-muted hover:text-white-2'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-jet bg-eerie-1 p-6 space-y-5">
          {activeGroup.skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium text-white-2">{skill.name}</span>
                <span className="text-xs text-muted tabular-nums">{skill.level}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-onyx overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: skill.level / 100 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full rounded-full bg-accent"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Honors, Prizes & Certifications */}
      <motion.section variants={sectionVariants}>
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
            <Award className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold text-white-2">Honors, prizes &amp; certifications</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {CERTIFICATIONS.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className="text-left rounded-xl border border-jet bg-eerie-1 px-4 py-3.5 hover:border-accent/50 transition-colors cursor-pointer"
            >
              <p className="text-sm font-medium text-white-2 leading-snug">{cert.title}</p>
              <p className="mt-1 text-xs text-muted">
                <span>{cert.issuer}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="tabular-nums">{cert.date}</span>
              </p>
            </button>
          ))}
        </div>
      </motion.section>

      <Modal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title || 'Academic Honor'}
      >
        {selectedCert && (
          <div className="space-y-4 text-sm text-light-gray/90">
            <p className="text-xs text-muted">
              {selectedCert.issuer} · {selectedCert.category} · {selectedCert.date}
            </p>
            <p className="leading-relaxed">{selectedCert.details}</p>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
