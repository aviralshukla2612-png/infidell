import { MetadataRoute } from 'next';
import { INSIGHTS_DATA } from '@/data/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://infidelltechnology.com';
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9
    }
  ];

  INSIGHTS_DATA.forEach((article) => {
    entries.push({
      url: `${baseUrl}/insights/${article.id}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8
    });
  });

  return entries;
}
