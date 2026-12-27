const rawStudioUrl = (import.meta.env.VITE_BIODATA_STUDIO_URL as string | undefined)?.trim() || '';
const safeStudioUrl = /aapka|placeholder|example/i.test(rawStudioUrl) ? '' : rawStudioUrl;
const rawBackupUrl = (import.meta.env.VITE_BIODATA_BACKUP_URL as string | undefined)?.trim() || '';
const safeBackupUrl = /aapka|placeholder|example/i.test(rawBackupUrl) ? '' : rawBackupUrl;

export const SITE_CONFIG = {
  brandName: 'Kunal Singh Project Hub',
  shortMark: 'KS',
  ownerName: 'Kunal Singh',
  tagline: 'Zero-Cost Digital Ecosystem for AI Systems, Trading & Business Automation',
  // Update VITE_SITE_URL in Cloudflare or .env if you attach a custom domain later
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || 'https://kunal-projects-hub.kunalaxisdirect.workers.dev',
  // Configure your real public contact email via VITE_CONTACT_EMAIL before production deployment
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
  // Optional free Formspree / Web3Forms endpoint via env var; falls back to mailto when unset
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '',
  // Optional protected Team Portal URLs (e.g. Tailscale or Cloudflare Access URL) via env vars
  biodataStudioUrl: safeStudioUrl,
  biodataBackupUrl: safeBackupUrl,
  suggestedSubdomains: [
    'kunal-projects-hub.pages.dev',
    'kunal-tech-hub.pages.dev',
    'kunal-ai-labs.pages.dev',
    'kunal-automation.pages.dev',
  ],
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Biodata Portal', to: '/portal/' },
    { label: 'Projects', to: '/projects/' },
    { label: 'Technology', to: '/technology/' },
    { label: 'About', to: '/about/' },
    { label: 'Contact', to: '/contact/' },
  ],
} as const;
