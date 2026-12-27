import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://kunal-projects-hub.kunalaxisdirect.workers.dev').replace(/\/+$/, '');
const BRAND = 'Kunal Singh Project Hub';
const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');

const ROUTES = [
  {
    path: '/',
    title: `${BRAND} — AI Systems, Trading & Automation Portfolio`,
    description:
      'Public technology portfolio of Kunal showcasing AI systems, trading automation, JARVIS AI assistant, JSM WhatsApp HR bot, and zero-cost multi-bot architecture.',
    h1: 'Engineering AI Systems, Trading Bots & Business Automation',
    priority: '1.0',
  },
  {
    path: '/about/',
    title: `About Kunal — ${BRAND}`,
    description:
      'Learn about Kunal, the engineering philosophy behind Kunal Projects Hub, and the zero-cost hybrid architecture uniting Cloudflare Pages and private Tailscale infrastructure.',
    h1: 'About Kunal',
    priority: '0.8',
  },
  {
    path: '/portal/',
    title: `Biodata Portal — ${BRAND}`,
    description:
      'Protected Team & Member Access Portal for Smart Biodata Studio, Core Server Hub, and Bio Collector.',
    h1: 'Smart Biodata Studio — Team Portal',
    priority: '0.9',
  },
  {
    path: '/projects/',
    title: `All Projects — ${BRAND}`,
    description:
      'Explore Kunal’s AI trading bots, JARVIS personal AI assistant, JSM WhatsApp HR automation, business automation scripts, and multi-bot server infrastructure.',
    h1: 'Project Dashboard',
    priority: '0.9',
  },
  {
    path: '/projects/ai-trading/',
    title: `AI Trading Platform & NIFTY/BANKNIFTY Research Bot — ${BRAND}`,
    description:
      'Automated market research and trading workflow system covering NIFTY 50 and BANK NIFTY analysis.',
    h1: 'AI Trading Platform & NIFTY/BANKNIFTY Research Bot',
    priority: '0.8',
  },
  {
    path: '/projects/jarvis/',
    title: `JARVIS Personal AI Assistant — ${BRAND}`,
    description:
      'Personal AI assistant integrating LLM reasoning with task orchestration and automation workflows.',
    h1: 'JARVIS Personal AI Assistant',
    priority: '0.8',
  },
  {
    path: '/projects/jsm-hr/',
    title: `WhatsApp HR Recruitment Bot — ${BRAND}`,
    description:
      'Automated WhatsApp recruitment assistant for candidate intake, screening, and HR sheet tracking.',
    h1: 'WhatsApp HR Recruitment Bot',
    priority: '0.8',
  },
  {
    path: '/projects/automation/',
    title: `Business Automation Systems — ${BRAND}`,
    description:
      'Collection of Python and Node.js bots automating Google Drive, Google Sheets, and operational workflows.',
    h1: 'Business Automation Systems',
    priority: '0.8',
  },
  {
    path: '/projects/multi-bot/',
    title: `Multi-Bot Server Infrastructure — ${BRAND}`,
    description:
      'Android smartphone-hosted multi-bot runtime secured behind Tailscale private mesh networking.',
    h1: 'Multi-Bot Server Infrastructure',
    priority: '0.8',
  },
  {
    path: '/projects/biodata-creation/',
    title: `Smart Biodata Studio — ${BRAND}`,
    description:
      'Automated biodata generation, image enhancement, and template formatting studio powered by FastAPI and Python.',
    h1: 'Smart Biodata Studio',
    priority: '0.8',
  },
  {
    path: '/projects/biodata-collector/',
    title: `Smart Biodata Collector — ${BRAND}`,
    description:
      'Automated intake, validation, and organization pipeline collecting biodata records into Google Sheets and Drive.',
    h1: 'Smart Biodata Collector',
    priority: '0.8',
  },
  {
    path: '/projects/matrimonial-team-tracker/',
    title: `Matrimonial Service Team Tracker — ${BRAND}`,
    description:
      'Internal team coordination, task assignment, and follow-up tracking system for matrimonial service operations.',
    h1: 'Matrimonial Service Team Tracker',
    priority: '0.8',
  },
  {
    path: '/projects/auto-sheet-tracker/',
    title: `Auto Google Sheet Tracker Bot — ${BRAND}`,
    description:
      'Automated bot that monitors, formats, deduplicates, and updates Google Sheets records in real time.',
    h1: 'Auto Google Sheet Tracker Bot',
    priority: '0.8',
  },
  {
    path: '/projects/n8n-local/',
    title: `n8n Local Workflow Automation — ${BRAND}`,
    description:
      'Self-hosted n8n workflow automation engine running locally for zero-cost API orchestration and triggers.',
    h1: 'n8n Local Workflow Automation',
    priority: '0.8',
  },
  {
    path: '/projects/local-ai-pc/',
    title: `Local AI Models on Low-End PC — ${BRAND}`,
    description:
      'Running quantized local LLMs and offline AI inference efficiently on low-end PCs without expensive GPUs.',
    h1: 'Local AI Models on Low-End PC',
    priority: '0.8',
  },
  {
    path: '/technology/',
    title: `Technology Stack & Architecture — ${BRAND}`,
    description:
      'Discover the zero-cost technology stack powering Kunal Projects Hub: React, TypeScript, Vite, Tailwind CSS, Cloudflare Pages, Python, Node.js, Groq API, and Tailscale.',
    h1: 'Technology Stack & Architecture',
    priority: '0.8',
  },
  {
    path: '/contact/',
    title: `Contact — ${BRAND}`,
    description:
      'Get in touch with Kunal regarding AI systems, automation engineering, or project collaborations.',
    h1: 'Contact Kunal',
    priority: '0.7',
  },
  {
    path: '/privacy/',
    title: `Privacy Policy — ${BRAND}`,
    description:
      'Privacy Policy for Kunal Projects Hub detailing zero-tracking static hosting, contact form handling, and private infrastructure isolation.',
    h1: 'Privacy Policy',
    priority: '0.4',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml(baseHtml, route) {
  const canonical = `${SITE_URL}${route.path}`;
  const titleEsc = escapeHtml(route.title);
  const descEsc = escapeHtml(route.description);

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: BRAND,
        alternateName: 'Kunal Singh Projects Hub',
        url: `${SITE_URL}/`,
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        name: route.title,
        description: route.description,
        url: canonical,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  });

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${titleEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${canonical}" />`,
  );

  // Inject JSON-LD before </head>
  html = html.replace(
    '</head>',
    `  <script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>\n  </head>`,
  );

  // Inject meaningful prerendered semantic HTML inside <div id="root"> for search crawlers
  const semanticSnapshot = `<div id="root"><main style="max-width:960px;margin:0 auto;padding:2rem;font-family:system-ui,sans-serif"><h1>${escapeHtml(route.h1)}</h1><p>${descEsc}</p><nav aria-label="Site links"><a href="/">Home</a> | <a href="/projects/">Projects</a> | <a href="/technology/">Technology</a> | <a href="/about/">About</a> | <a href="/contact/">Contact</a> | <a href="/privacy/">Privacy</a></nav></main></div>`;
  html = html.replace('<div id="root"></div>', semanticSnapshot);

  return html;
}

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];
  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function main() {
  const baseIndexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseIndexPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');

  for (const route of ROUTES) {
    const outHtml = buildRouteHtml(baseHtml, route);
    const targetDir = route.path === '/' ? DIST_DIR : path.join(DIST_DIR, route.path.replace(/^\/|\/$/g, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), outHtml, 'utf8');
  }

  const sitemapXml = generateSitemap();
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Prerendered ${ROUTES.length} routes, sitemap.xml, and robots.txt for ${SITE_URL}`);
}

main();
