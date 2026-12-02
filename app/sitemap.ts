import type { MetadataRoute } from 'next';
import { sortedPosts } from '@/lib/blog';
import { company, services } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => company.url + path;
  const built = new Date(); // pages change when the site is rebuilt
  const posts = sortedPosts();
  return [
    { url: u('/'), lastModified: built, changeFrequency: 'monthly', priority: 1 },
    ...services.map((s) => ({
      url: u(`/services/${s.slug}`),
      lastModified: built,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      images: [u(`/img/${s.img}`)],
    })),
    { url: u('/blog'), lastModified: posts[0]?.date ?? built, changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((p) => ({
      url: u(`/blog/${p.slug}`),
      lastModified: p.date,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
      images: [u(`/img/${p.img}`)],
    })),
  ];
}
