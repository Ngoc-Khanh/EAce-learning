import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://eace-learning.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}`, lastModified: new Date(), priority: 1.0 },
    { url: `${BASE_URL}/vi`, lastModified: new Date(), priority: 1.0 },
    { url: `${BASE_URL}/en`, lastModified: new Date(), priority: 0.9 },
    {
      url: `${BASE_URL}/vi/apps/courses`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/en/apps/courses`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/vi/login`,
      lastModified: new Date(),
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/vi/register`,
      lastModified: new Date(),
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/vi/apps/certificates/verify`,
      lastModified: new Date(),
      priority: 0.4,
    },
  ]
}
