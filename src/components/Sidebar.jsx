import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { useApp } from '../context/AppContext';
import Modal from './Modal';

function SocialIcon({ name }) {
  switch (name) {
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case 'phone':
      return <Phone className="h-4 w-4" aria-hidden="true" />;
    case 'github':
      return <Github className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const { showToast, totalSavedCount } = useApp();

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard`, 'success');
    } catch {
      showToast(value);
    }
  };

  return (
    <>
      <aside className="no-print lg:sticky lg:top-8 lg:self-start w-full lg:w-[292px] xl:w-[304px] shrink-0 rounded-[20px] border border-jet bg-eerie-2 p-5 sm:p-6 transition-all">
        {/* Top identity header */}
        <div className="flex lg:flex-col items-center lg:text-center gap-4">
          <button
            type="button"
            onClick={() => setPhotoOpen(true)}
            aria-label="View profile photo"
            className="group relative h-[76px] w-[76px] sm:h-[92px] sm:w-[92px] lg:h-[144px] lg:w-[144px] shrink-0 rounded-[18px] lg:rounded-[24px] overflow-hidden border border-jet bg-onyx cursor-pointer"
          >
            {!avatarError ? (
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-2xl font-bold text-accent">
                {PROFILE.shortName}
              </span>
            )}
            <span className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
          </button>

          <div className="min-w-0 flex-1 lg:flex-none lg:w-full">
            <Link to="/" className="inline-block">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white-2 whitespace-nowrap">
                {PROFILE.name}
              </h1>
            </Link>
            <p className="mt-1 text-xs sm:text-sm font-medium text-accent/90">
              {PROFILE.role}
            </p>
            <p className="hidden lg:block mt-3 text-xs text-light-gray/75 leading-relaxed">
              {PROFILE.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Hide contact details' : 'Show contact details'}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-jet bg-onyx px-3 py-2 text-xs font-medium text-accent hover:bg-jet transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Contacts</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Desktop details */}
        <div className="hidden lg:block mt-6 pt-6 border-t border-jet/80 space-y-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-muted">Email</p>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'Email')}
                title="Click to copy email"
                className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-white-2 hover:text-accent transition-colors max-w-full cursor-pointer"
              >
                <span className="truncate">{PROFILE.email}</span>
                <Copy className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-muted">Phone</p>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'Phone number')}
                title="Click to copy phone number"
                className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-white-2 hover:text-accent transition-colors tabular-nums cursor-pointer"
              >
                <span>{PROFILE.phone}</span>
                <Copy className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-muted">Location</p>
              <p className="mt-0.5 text-xs font-medium text-white-2">{PROFILE.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jet bg-eerie-1 text-accent">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-muted">LinkedIn</p>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-white-2 hover:text-accent transition-colors"
              >
                <span className="truncate">{PROFILE.linkedinHandle}</span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <a
              href={PROFILE.cvPdfUrl}
              download="Prerna_Kumari_CV.pdf"
              onClick={() => showToast('Downloading Prerna_Kumari_CV.pdf', 'success')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
            <Link
              to="/saved"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-jet bg-eerie-1 px-4 py-2 text-xs font-medium text-light-gray hover:text-white-2 hover:border-light-gray/40 transition-colors whitespace-nowrap"
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Saved Items</span>
              <span className="tabular-nums text-accent">({totalSavedCount})</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-jet/80 flex items-center justify-center gap-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:text-accent hover:bg-onyx transition-colors"
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile expandable section */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-jet/80 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-jet bg-eerie-1 text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-muted">Email</p>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.email, 'Email')}
                        className="text-xs font-medium text-white-2 hover:text-accent truncate max-w-full block cursor-pointer"
                      >
                        {PROFILE.email}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-jet bg-eerie-1 text-accent">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] text-muted">Phone</p>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.phone, 'Phone number')}
                        className="text-xs font-medium text-white-2 hover:text-accent tabular-nums cursor-pointer"
                      >
                        {PROFILE.phone}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-jet bg-eerie-1 text-accent">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] text-muted">Location</p>
                      <p className="text-xs font-medium text-white-2">{PROFILE.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-jet bg-eerie-1 text-accent">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-muted">LinkedIn</p>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-white-2 hover:text-accent truncate block"
                      >
                        {PROFILE.linkedinHandle}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={PROFILE.cvPdfUrl}
                    download="Prerna_Kumari_CV.pdf"
                    onClick={() => showToast('Downloading Prerna_Kumari_CV.pdf', 'success')}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                  <Link
                    to="/saved"
                    onClick={() => setExpanded(false)}
                    className="inline-flex items-center gap-2 rounded-lg border border-jet bg-eerie-1 px-3.5 py-2 text-xs font-medium text-light-gray hover:text-white-2 transition-colors whitespace-nowrap"
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Saved ({totalSavedCount})</span>
                  </Link>
                </div>

                <div className="flex items-center gap-1 pt-2 border-t border-jet/70">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:text-accent hover:bg-onyx transition-colors"
                    >
                      <SocialIcon name={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      <Modal isOpen={photoOpen} onClose={() => setPhotoOpen(false)} title={PROFILE.name} maxWidth="max-w-md">
        <div className="overflow-hidden rounded-2xl border border-jet bg-smoky aspect-square">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="mt-4 text-xs text-muted text-center">
          {PROFILE.role} · {PROFILE.location}
        </p>
      </Modal>
    </>
  );
}
