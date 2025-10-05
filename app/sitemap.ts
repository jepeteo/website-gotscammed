import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gotscammed.org';
  
  // Static pages
  const staticPages = [
    '',
    '/about',
    '/scams',
    '/guides',
    '/recovery',
    '/alerts',
    '/resources',
    '/report',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' as const : 
                     route === '/alerts' ? 'daily' as const :
                     route === '/scams' || route === '/guides' ? 'weekly' as const :
                     'monthly' as const,
    priority: route === '' ? 1 : 
              route === '/scams' || route === '/report' ? 0.9 :
              route === '/guides' || route === '/recovery' ? 0.8 :
              0.7,
  }));

  // TODO: Add dynamic pages when content is created
  // const scamTypes = ['phishing', 'romance', 'investment', 'shopping', 'phone', 'job', 'crypto', 'tech-support'];
  // const scamPages = scamTypes.map((type) => ({
  //   url: `${baseUrl}/scams/${type}`,
  //   lastModified: new Date(),
  //   changeFrequency: 'weekly' as const,
  //   priority: 0.8,
  // }));

  return [...staticPages];
}
