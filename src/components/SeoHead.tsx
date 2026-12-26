import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { getSeoMetaForPath } from '../data/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getSeoMetaForPath(pathname);
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${meta.path}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', meta.ogType || 'website');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    const jsonLdGraph: Record<string, unknown>[] = [
      {
        '@type': 'Person',
        '@id': `${SITE_CONFIG.siteUrl}/#person`,
        name: SITE_CONFIG.ownerName,
        url: SITE_CONFIG.siteUrl,
        description: 'Software Developer & Automation Engineer building AI systems, trading research bots, and business automation.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.siteUrl}/#website`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.siteUrl,
        publisher: { '@id': `${SITE_CONFIG.siteUrl}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_CONFIG.siteUrl}${crumb.path}`,
        })),
      },
    ];

    if (meta.isProject && meta.projectName) {
      jsonLdGraph.push({
        '@type': 'SoftwareApplication',
        name: meta.projectName,
        applicationCategory: meta.projectCategory || 'DeveloperApplication',
        operatingSystem: 'Cross-platform',
        author: { '@id': `${SITE_CONFIG.siteUrl}/#person` },
        url: canonicalUrl,
        description: meta.description,
      });
    }

    let script = document.getElementById('seo-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'seo-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': jsonLdGraph,
    });
  }, [pathname]);

  return null;
}
