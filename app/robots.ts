import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gotscammed.org';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'], // Disallow API and admin routes if they exist
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
