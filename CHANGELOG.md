# Changelog

## [1.0.0] - 2026-12-26
### Added
- Initial production build of **Kunal Projects Hub** using React, TypeScript, Vite, Tailwind CSS, and Lucide icons.
- Implemented all 11 routes (`/`, `/about/`, `/projects/`, `/projects/ai-trading/`, `/projects/jarvis/`, `/projects/jsm-hr/`, `/projects/automation/`, `/projects/multi-bot/`, `/technology/`, `/contact/`, `/privacy/`).
- Added dark/light theme toggle with `localStorage` persistence and responsive mobile navigation.
- Added searchable and category-filterable data-driven Project Dashboard.
- Added post-build SEO prerendering (`scripts/prerender.mjs`), `sitemap.xml`, `robots.txt`, JSON-LD structured data, and Cloudflare Pages `_headers`.
- Added automated verification test suite (`tests/site.test.mjs`) and complete documentation suite.
