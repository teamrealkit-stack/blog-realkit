import type { APIRoute } from 'astro'
import { getAllPostSlugs } from '../lib/queries'

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.href ?? 'https://blog.realkit.ca').replace(/\/$/, '')
  const slugs = await getAllPostSlugs()

  const urls = [
    { loc: `${baseUrl}/`, lastmod: new Date().toISOString() },
    ...slugs.map((slug) => ({
      loc: `${baseUrl}/${slug}`,
      lastmod: new Date().toISOString(),
    })),
  ]

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
