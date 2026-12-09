
import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://torrigate.id';

  const pages = [
    '',
    '/tentang',
    '/fokus-informasi',
    '/artikel',
    '/kontak',
  ];

  const staticPages: MetadataRoute.Sitemap = pages.map((path) => ({
    url: `${base}${path}`,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${base}/artikel/${article.slug}`,
  }));

  return [...staticPages, ...articlePages];
}
