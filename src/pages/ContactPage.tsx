import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  // Honeypot field for basic spam bot filtering
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please enter a subject (at least 3 characters).';
    if (message.trim().length < 10) next.message = 'Please enter a message (at least 10 characters).';
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (companyWebsite.trim() !== '') {
      // Silently ignore automated spam submissions
      setStatus('success');
      setFeedback('Thank you. Your message has been received.');
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (SITE_CONFIG.contactEndpoint) {
      try {
        setStatus('submitting');
        const res = await fetch(SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim() }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setFeedback('Message sent successfully! Thank you for reaching out.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedback('Could not send via the form endpoint right now. Please try the email option below if configured.');
      }
      return;
    }

    // Mailto fallback when no external form endpoint is configured
    if (SITE_CONFIG.contactEmail) {
      const mailto = `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${encodeURIComponent(
        `[Kunal Projects Hub] ${subject.trim()}`,
      )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;
      window.location.href = mailto;
      setStatus('fallback');
      setFeedback('Validation passed! Opening your default email client to complete sending.');
    } else {
      setStatus('fallback');
      setFeedback(
        'Form validation passed! Configure VITE_CONTACT_ENDPOINT or VITE_CONTACT_EMAIL in Cloudflare Pages environment variables to enable live delivery.',
      );
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Contact Kunal</h1>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
          Have a question about an AI system, automation workflow, or collaboration? Send a message below.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-5"
      >
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company-website">Leave this blank</label>
          <input
            id="company-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold mb-1.5">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-sky-400"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold mb-1.5">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-sky-400"
            />
            {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold mb-1.5">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Project inquiry / Collaboration"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-sky-400"
          />
          {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-sky-400"
          />
          {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
        >
          <Send className="w-4 h-4" />
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </button>

        {feedback && (
          <div
            role="status"
            className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
              status === 'error'
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-500'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {status === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{feedback}</span>
          </div>
        )}
      </form>

      <div className="mt-6 p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center gap-3 text-xs text-[var(--text-muted)]">
        <Mail className="w-4 h-4 text-sky-400 shrink-0" />
        <span>
          {SITE_CONFIG.contactEmail
            ? `Direct email configured: ${SITE_CONFIG.contactEmail}`
            : 'Public email address is configured via environment variable (VITE_CONTACT_EMAIL) before deployment.'}
        </span>
      </div>
    </div>
  );
}
