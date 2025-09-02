
export const dynamic = 'force-static'

export async function GET(): Promise<Response> {
  const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /
Crawl-delay: 1

User-agent: Bingbot
Allow: /
Crawl-delay: 1

Sitemap: https://365bodrum.com/sitemap.xml

# Block admin areas
Disallow: /admin/
Disallow: /api/
Disallow: /auth/
Disallow: /_next/
Disallow: /static/

# Allow important pages for SEO
Allow: /
Allow: /restaurants
Allow: /hotels
Allow: /activities
Allow: /attractions
Allow: /news
Allow: /blog
Allow: /explore
Allow: /map`

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  })
}
