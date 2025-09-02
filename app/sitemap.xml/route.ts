
import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export async function GET(): Promise<Response> {
  const baseUrl = 'https://365bodrum.com'
  
  const staticRoutes = [
    '',
    '/restaurants',
    '/hotels',
    '/activities',
    '/attractions',
    '/associations',
    '/government',
    '/real-estate',
    '/services',
    '/healthcare',
    '/news',
    '/blog',
    '/explore',
    '/map',
    '/business-portal',
    '/auth/login',
    '/auth/register'
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticRoutes.map(route => `
    <url>
      <loc>${baseUrl}${route}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
      <priority>${route === '' ? '1.0' : '0.8'}</priority>
    </url>
  `).join('')}
</urlset>`

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}
