# Kunal Projects Hub

A zero-cost, Google-searchable public technology portfolio showcasing Kunal's AI systems, trading automation, personal AI assistant, WhatsApp HR bot, and business automation infrastructure.

## Key Features
- **Zero-Cost Hosting**: Designed for Cloudflare Pages (`*.pages.dev` free tier, HTTPS, global CDN).
- **SEO & Prerendering**: Post-build prerendering generates static HTML for every route with unique `<title>`, meta descriptions, canonical URLs, Open Graph tags, JSON-LD structured data, `sitemap.xml`, and `robots.txt`.
- **Data-Driven Projects**: Add or update projects in `src/data/projects.ts` without redesigning the UI.
- **Public / Private Isolation**: Public portfolio runs independently of the private Android phone server and Tailscale mesh.
- **Dark & Light Themes**: Glassmorphic dark futuristic default with persistent light/dark mode toggle.

## Quick Start
```bash
npm install
npm run dev
```

## Build & Verify
```bash
npm run build
npm test
npm run lint
```

## Environment Variables (Optional)
- `VITE_SITE_URL`: Canonical base URL (defaults to `https://kunal-projects-hub.pages.dev`).
- `VITE_CONTACT_EMAIL`: Public email for `mailto:` fallback on `/contact/`.
- `VITE_CONTACT_ENDPOINT`: Optional free-tier form endpoint (e.g., Formspree/Web3Forms).
