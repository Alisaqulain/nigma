import type { MetadataRoute } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nigamfinancial.com';

const routes = [
  '',
  '/about',
  '/services',
  '/loans',
  '/company-registration',
  '/quote',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === '' ? 'weekly' : 'monthly') as const,
    priority: path === '' ? 1 : 0.8,
  }));
}
