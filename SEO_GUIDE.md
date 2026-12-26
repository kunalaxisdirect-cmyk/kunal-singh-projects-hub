# SEO & Google Search Console Guide

## Built-In SEO Features
- **Prerendered Static HTML**: `scripts/prerender.mjs` generates route-specific HTML files in `dist/` with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter metadata, JSON-LD structured data, and semantic `<h1>` + navigation links.
- **XML Sitemap**: Automatically generated at `/sitemap.xml`.
- **Robots Directive**: Configured at `/robots.txt`.

## Google Search Console Setup (After Cloudflare Pages Deploy)
1. Open [Google Search Console](https://search.google.com/search-console) and add a **URL prefix** property using your exact Cloudflare Pages URL (e.g., `https://kunal-projects-hub.pages.dev`).
2. **Ownership Verification**: Use the **HTML tag** method (add the verification meta tag to `index.html`, rebuild, and deploy) or HTML file upload in `public/`.
3. **Submit Sitemap**: In Search Console → **Sitemaps**, submit `sitemap.xml`.
4. **URL Inspection & Indexing**: Use **URL Inspection** on `/` and `/projects/` and click **Request Indexing**.
5. **Monitor Performance**: Check the **Performance** and **Pages** reports over time. Note that Google indexing timelines vary and are not guaranteed immediately.
