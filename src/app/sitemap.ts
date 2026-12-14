import type { MetadataRoute } from 'next';
import { SERVICES } from '@/lib/services';
import { ARTICLES, KNOWLEDGE_ENTRIES, PROJECTS } from '@/packages/content/server';
import { PROTOCOL_LESSONS, PROTOCOL_SLUGS } from '@/lib/protocol-course';

const siteUrl = 'https://alhajikallon.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/services',
    '/about',
    '/work',
    '/writing',
    '/learn',
    '/learn/courses/software-protocols',
    '/library',
    '/faq',
    '/contact',
    '/privacy',
  ];
  const staticPages = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route === '/faq' ? 0.8 : 0.7,
  }));
  const servicePages = SERVICES.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  const projectPages = PROJECTS.map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));
  const writingPages = ARTICLES.filter((entry) => entry.kind === 'journal').map((entry) => ({
    url: `${siteUrl}/writing/${entry.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));
  const learningPages = KNOWLEDGE_ENTRIES.filter((entry) => !PROTOCOL_SLUGS.has(entry.slug)).map((entry) => ({
    url: `${siteUrl}/learn/${entry.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));
  const protocolPages = PROTOCOL_LESSONS.map((lesson) => ({
    url: `${siteUrl}/learn/courses/software-protocols/${lesson.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));
  return [...staticPages, ...projectPages, ...writingPages, ...learningPages, ...protocolPages];
}
