import { SITE_CONFIG } from '../config/site';

export function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6">
      <header>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-xs text-[var(--text-muted)]">Last updated: December 2026</p>
      </header>

      <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4 text-sm text-[var(--text-muted)] leading-relaxed">
        <h2 className="text-lg font-bold text-[var(--text-main)]">1. Static Public Website</h2>
        <p>
          <strong>{SITE_CONFIG.brandName}</strong> is a static public portfolio hosted on Cloudflare Pages. We do not
          require user accounts, logins, or tracking cookies to browse project documentation.
        </p>

        <h2 className="text-lg font-bold text-[var(--text-main)]">2. Local Theme Preference</h2>
        <p>
          Your light/dark theme selection is stored locally in your browser via <code>localStorage</code> and is never
          transmitted to any server.
        </p>

        <h2 className="text-lg font-bold text-[var(--text-main)]">3. Contact Form Submissions</h2>
        <p>
          Information submitted through the contact page (name, email, subject, message) is used solely to respond to
          your inquiry. When no third-party form endpoint is configured, submissions use your local email client.
        </p>

        <h2 className="text-lg font-bold text-[var(--text-main)]">4. Private Infrastructure Isolation</h2>
        <p>
          Private automation bots and personal server infrastructure operate behind private networking and are not
          connected to public visitor traffic on this website.
        </p>
      </section>
    </div>
  );
}
