import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://naradev.web.id';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/demo/kontraktor-interior`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/demo/katering-pernikahan`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/demo/klinik-gigi`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/demo/auto-detailing`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/demo/ikan-bakar-malioboro`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
