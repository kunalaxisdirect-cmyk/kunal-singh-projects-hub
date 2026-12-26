import { ArchitectureDiagram } from '../components/ArchitectureDiagram';

const STACK_GROUPS = [
  {
    title: 'Public Frontend & Motion UI Skills',
    cost: '₹0 (Open Source)',
    items: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'Lenis',
      'motion.div',
      'React Bits',
      'Anime.js',
      'React Spring',
      'AutoAnimate',
      'Rive',
      'Magic UI',
      'Motion Primitives',
    ],
    notes: 'Prerendered static HTML per route paired with modern motion and animation engineering.',
  },
  {
    title: 'Hosting, CDN & Source Control',
    cost: '₹0 (Free Tier)',
    items: ['Cloudflare Pages (*.pages.dev)', 'GitHub', 'HTTPS / TLS', 'Security Headers (_headers)'],
    notes: 'Zero server maintenance for the public portfolio; independent of phone uptime.',
  },
  {
    title: 'Private Bot & Automation Stack',
    cost: '₹0 / Existing Hardware',
    items: ['Python', 'Node.js', 'JavaScript', 'Groq API', 'Google Drive & Sheets APIs'],
    notes: 'Runs on private Android phone server infrastructure without exposing public endpoints.',
  },
  {
    title: 'Private Networking & SEO',
    cost: '₹0 (Free Tier)',
    items: ['Tailscale Mesh VPN', 'Google Search Console', 'XML Sitemap', 'robots.txt', 'JSON-LD Schema'],
    notes: 'Tailscale protects private administration; Search Console monitors public indexing.',
  },
];

export function TechnologyPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      <header className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Technology Stack &amp; Architecture</h1>
        <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed">
          Designed around verified free-tier cloud services for the public web layer and isolated private hardware for
          automation workloads.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STACK_GROUPS.map((group) => (
          <div key={group.title} className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-bold">{group.title}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                {group.cost}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] text-xs font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{group.notes}</p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Public vs. Private Network Isolation</h2>
        <ArchitectureDiagram />
      </section>
    </div>
  );
}
