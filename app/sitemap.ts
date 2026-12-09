import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://torrigate.id';
  const pages = ['', '/tentang', '/fokus-informasi', '/artikel', '/kontak'];

  const staticPages: MetadataRoute.Sitemap = pages.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => {
    // `article.date` is currently formatted for display (e.g. "9 Desember 2026"),
    // which JavaScript Date cannot reliably parse. Only emit lastModified when valid.
    const parsedDate = new Date(article.date);
    const isValidDate = !Number.isNaN(parsedDate.getTime());

    return {
      url: `${base}/artikel/${article.slug}`,
      ...(isValidDate ? { lastModified: parsedDate } : {}),
    };
  });

  return [...staticPages, ...articlePages];
}
