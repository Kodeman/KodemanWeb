export async function GET() {
  const baseUrl = 'https://kochaver.com'

  const staticPages = [
    '/',
    '/writing',
    '/evidence',
    '/evidence/jydo',
    '/evidence/blacktee',
    '/evidence/avidex',
    '/evidence/family-agent',
    '/evidence/patina',
    '/evidence/the-journal',
    '/connect',
  ]

  const urls = staticPages
    .map(
      (path) => `
    <url>
      <loc>${baseUrl}${path}</loc>
    </url>`,
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`

  return new Response(xml.trim(), {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}
