import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Mail, MapPin, Send, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { PROFILE } from '../data/profileData';
import { useApp } from '../context/AppContext';
import { pageVariants, sectionVariants } from '../utils/motion';

export default function ContactPage() {
  const {
    contactDraft,
    setContactDraft,
    contactMessages,
    addContactMessage,
    removeContactMessage,
    showToast,
  } = useApp();

  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState(null);

  const handleChange = (field, value) => {
    setContactDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!contactDraft.name.trim() || contactDraft.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactDraft.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!contactDraft.subject.trim() || contactDraft.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!contactDraft.message.trim() || contactDraft.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters so I have helpful context.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNotice(null);
      return;
    }

    const saved = addContactMessage({
      name: contactDraft.name.trim(),
      email: contactDraft.email.trim(),
      subject: contactDraft.subject.trim(),
      message: contactDraft.message.trim(),
    });
    setErrors({});
    setSubmittedNotice(saved);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email copied to clipboard', 'success');
    } catch {
      showToast(PROFILE.email);
    }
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
        title="Contact"
        subtitle="Reach out regarding Ph.D. admission opportunities, research collaborations, or full-time teaching positions. Form drafts auto-save locally."
      />

      {/* Styled Static Location & Direct Contact Card */}
      <motion.section
        variants={sectionVariants}
        className="relative overflow-hidden rounded-2xl border border-jet bg-[#171719] p-6 sm:p-8"
      >
        <div className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-70" aria-hidden="true" />
        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-jet bg-eerie-2 text-accent">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-muted">Base location</p>
              <h3 className="mt-0.5 text-lg font-semibold text-white-2">{PROFILE.location}</h3>
              <p className="mt-1 text-xs text-light-gray/75">{PROFILE.availability}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-jet bg-eerie-2 px-4 py-2.5 text-xs font-medium text-white-2 hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{PROFILE.email}</span>
              <Copy className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </button>
            <a
              href={`tel:+91${PROFILE.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-jet bg-eerie-2 px-4 py-2.5 text-xs font-medium text-white-2 hover:border-accent hover:text-accent transition-colors tabular-nums"
            >
              <span>Phone: {PROFILE.phone}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-jet bg-eerie-2 px-4 py-2.5 text-xs font-medium text-white-2 hover:border-accent hover:text-accent transition-colors"
            >
              <span>LinkedIn: {PROFILE.linkedinHandle}</span>
            </a>
          </div>
        </div>
      </motion.section>

      {/* Contact Form */}
      <motion.section variants={sectionVariants}>
        <h3 className="text-xl font-semibold text-white-2 mb-4">Contact form</h3>

        {submittedNotice && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3.5 flex items-start gap-3 text-sm"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-accent mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-medium text-white-2">Message saved locally (demo confirmation)</p>
              <p className="mt-0.5 text-xs text-light-gray/85">
                No backend server is attached in this static version, so &ldquo;{submittedNotice.subject}&rdquo; was recorded only in your browser&apos;s localStorage.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-light-gray mb-1.5">
                Full name
              </label>
              <input
                id="contact-name"
                type="text"
                value={contactDraft.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Jane Doe"
                className={`w-full rounded-xl border bg-eerie-1 px-4 py-3 text-sm text-white-2 placeholder:text-muted/70 focus:outline-none transition-colors ${
                  errors.name ? 'border-danger focus:border-danger' : 'border-jet focus:border-accent'
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-danger">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-light-gray mb-1.5">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                value={contactDraft.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="jane@example.com"
                className={`w-full rounded-xl border bg-eerie-1 px-4 py-3 text-sm text-white-2 placeholder:text-muted/70 focus:outline-none transition-colors ${
                  errors.email ? 'border-danger focus:border-danger' : 'border-jet focus:border-accent'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-danger">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-light-gray mb-1.5">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={contactDraft.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Frontend collaboration inquiry"
              className={`w-full rounded-xl border bg-eerie-1 px-4 py-3 text-sm text-white-2 placeholder:text-muted/70 focus:outline-none transition-colors ${
                errors.subject ? 'border-danger focus:border-danger' : 'border-jet focus:border-accent'
              }`}
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs text-danger">{errors.subject}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-light-gray mb-1.5">
              Your message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={contactDraft.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Share a brief overview of your project, timeline, or role..."
              className={`w-full rounded-xl border bg-eerie-1 px-4 py-3 text-sm text-white-2 placeholder:text-muted/70 focus:outline-none transition-colors resize-y ${
                errors.message ? 'border-danger focus:border-danger' : 'border-jet focus:border-accent'
              }`}
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-danger">{errors.message}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <p className="text-xs text-muted">
              Demo static form: submissions persist locally in this browser only.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </motion.section>

      {/* Local Message Log */}
      {contactMessages.length > 0 && (
        <motion.section variants={sectionVariants} className="pt-6 border-t border-jet/70">
          <h3 className="text-base font-semibold text-white-2 mb-4">
            Recent messages saved locally ({contactMessages.length})
          </h3>
          <div className="space-y-3">
            {contactMessages.map((msg) => (
              <article
                key={msg.id}
                className="rounded-xl border border-jet bg-eerie-1 p-4 flex items-start justify-between gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-medium text-white-2">{msg.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{msg.email}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {new Date(msg.submittedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-accent">{msg.subject}</p>
                  <p className="text-xs text-light-gray/80 leading-relaxed">{msg.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeContactMessage(msg.id)}
                  aria-label="Delete local message"
                  className="p-2 rounded-lg text-muted hover:text-danger hover:bg-onyx transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </motion.section>
      )}
    </motion.div>
  );
}
