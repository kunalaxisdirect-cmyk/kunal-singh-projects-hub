import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const DIST_DIR = path.resolve('dist');
const EXPECTED_ROUTES = [
  '/',
  '/about/',
  '/portal/',
  '/projects/',
  '/projects/ai-trading/',
  '/projects/jarvis/',
  '/projects/jsm-hr/',
  '/projects/automation/',
  '/projects/multi-bot/',
  '/projects/biodata-creation/',
  '/projects/biodata-collector/',
  '/projects/matrimonial-team-tracker/',
  '/projects/auto-sheet-tracker/',
  '/projects/n8n-local/',
  '/projects/local-ai-pc/',
  '/technology/',
  '/contact/',
  '/privacy/',
];

test('all prerendered routes exist with unique SEO metadata', () => {
  const seenTitles = new Set();
  const seenCanonicals = new Set();

  for (const route of EXPECTED_ROUTES) {
    const filePath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\/|\/$/g, ''), 'index.html');

    assert.equal(fs.existsSync(filePath), true, `Missing prerendered HTML for ${route}`);
    const html = fs.readFileSync(filePath, 'utf8');

    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    assert.ok(titleMatch && titleMatch[1].length > 5, `Missing title on ${route}`);
    assert.equal(seenTitles.has(titleMatch[1]), false, `Duplicate title on ${route}`);
    seenTitles.add(titleMatch[1]);

    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
    assert.ok(canonicalMatch, `Missing canonical link on ${route}`);
    assert.equal(seenCanonicals.has(canonicalMatch[1]), false, `Duplicate canonical on ${route}`);
    seenCanonicals.add(canonicalMatch[1]);

    assert.ok(html.includes('application/ld+json'), `Missing JSON-LD on ${route}`);
    assert.ok(html.includes('<h1>'), `Missing prerendered H1 on ${route}`);
  }
});

test('sitemap.xml, robots.txt, and _headers exist in dist', () => {
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  const headersPath = path.join(DIST_DIR, '_headers');

  assert.equal(fs.existsSync(sitemapPath), true, 'dist/sitemap.xml missing');
  assert.equal(fs.existsSync(robotsPath), true, 'dist/robots.txt missing');
  assert.equal(fs.existsSync(headersPath), true, 'dist/_headers missing');

  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  for (const route of EXPECTED_ROUTES) {
    assert.ok(sitemap.includes(`${route}</loc>`), `Route ${route} missing from sitemap.xml`);
  }

  const headers = fs.readFileSync(headersPath, 'utf8');
  assert.ok(headers.includes('X-Frame-Options: DENY'));
  assert.ok(headers.includes('X-Content-Type-Options: nosniff'));
});

test('no private Tailscale hostnames or secrets are exposed in public build or docs', () => {
  const forbiddenPatterns = ['tail747473', 'jsm-phone-server'];
  const dirsToScan = [path.resolve('src'), path.resolve('public'), DIST_DIR];

  function scanDir(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(full);
      } else if (/\.(ts|tsx|js|mjs|html|css|txt|xml|md)$/i.test(entry.name)) {
        const content = fs.readFileSync(full, 'utf8');
        for (const pattern of forbiddenPatterns) {
          assert.equal(
            content.toLowerCase().includes(pattern),
            false,
            `Forbidden private pattern "${pattern}" found in ${full}`,
          );
        }
      }
    }
  }

  for (const dir of dirsToScan) {
    if (fs.existsSync(dir)) scanDir(dir);
  }
});
