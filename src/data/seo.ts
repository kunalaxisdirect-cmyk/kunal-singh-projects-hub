import { SITE_CONFIG } from '../config/site';
import { PROJECTS } from './projects';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  breadcrumbs: Array<{ name: string; path: string }>;
  isProject?: boolean;
  projectName?: string;
  projectCategory?: string;
}

const STATIC_ROUTE_META: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: `${SITE_CONFIG.brandName} — AI Systems, Trading & Automation Portfolio`,
    description:
      'Public technology portfolio of Kunal showcasing AI systems, trading automation, JARVIS AI assistant, JSM WhatsApp HR bot, and zero-cost multi-bot architecture.',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about/': {
    path: '/about/',
    title: `About Kunal — ${SITE_CONFIG.brandName}`,
    description:
      'Learn about Kunal, the engineering philosophy behind Kunal Projects Hub, and the zero-cost hybrid architecture uniting Cloudflare Pages and private Tailscale infrastructure.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about/' },
    ],
  },
  '/portal/': {
    path: '/portal/',
    title: `Biodata Portal — ${SITE_CONFIG.brandName}`,
    description:
      'Protected Team & Member Access Portal for Smart Biodata Studio, Core Server Hub, and Bio Collector.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Biodata Portal', path: '/portal/' },
    ],
  },
  '/projects/': {
    path: '/projects/',
    title: `All Projects — ${SITE_CONFIG.brandName}`,
    description:
      'Explore Kunal’s AI trading bots, JARVIS personal AI assistant, JSM WhatsApp HR automation, business automation scripts, and multi-bot server infrastructure.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
    ],
  },
  '/technology/': {
    path: '/technology/',
    title: `Technology Stack & Architecture — ${SITE_CONFIG.brandName}`,
    description:
      'Discover the zero-cost technology stack powering Kunal Projects Hub: React, TypeScript, Vite, Tailwind CSS, Cloudflare Pages, Python, Node.js, Groq API, and Tailscale.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Technology', path: '/technology/' },
    ],
  },
  '/contact/': {
    path: '/contact/',
    title: `Contact — ${SITE_CONFIG.brandName}`,
    description:
      'Get in touch with Kunal regarding AI systems, automation engineering, or project collaborations.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
  },
  '/privacy/': {
    path: '/privacy/',
    title: `Privacy Policy — ${SITE_CONFIG.brandName}`,
    description:
      'Privacy Policy for Kunal Projects Hub detailing zero-tracking static hosting, contact form handling, and private infrastructure isolation.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy/' },
    ],
  },
};

export const ALL_ROUTE_META: RouteSeoMeta[] = [
  ...Object.values(STATIC_ROUTE_META),
  ...PROJECTS.map((project) => ({
    path: project.route,
    title: `${project.name} — ${SITE_CONFIG.brandName}`,
    description: project.shortDescription,
    ogType: 'article' as const,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
      { name: project.shortName, path: project.route },
    ],
    isProject: true,
    projectName: project.name,
    projectCategory: project.category,
  })),
];

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function getSeoMetaForPath(pathname: string): RouteSeoMeta {
  const normalized = normalizeRoutePath(pathname);
  const found = ALL_ROUTE_META.find((m) => m.path === normalized);
  if (found) return found;
  return {
    path: normalized,
    title: `Page Not Found — ${SITE_CONFIG.brandName}`,
    description: 'The requested page could not be found on Kunal Projects Hub.',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  };
}
