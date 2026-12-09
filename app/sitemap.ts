import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';
export default function sitemap(): MetadataRoute.Sitemap {
 const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://torrigate.id';
 const pages = ['', '/tentang', '/fokus-informasi', '/artikel', '/kontak'];
 return [...pages.map(path => ({ url: `${base}${path}`, lastModified: new Date() })), ...articles.map(a => ({ url: `${base}/artikel/${a.slug}`, lastModified: new Date(a.date) }))];
}
