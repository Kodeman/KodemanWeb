import { getPayloadClient } from '@/lib/payload'

export async function GET() {
  const baseUrl = 'https://thesaunabuild.com'

  const staticPages = ['/', '/posts', '/community', '/contact']

  let postUrls: string[] = []
  let categoryUrls: string[] = []

  try {
    const payload = await getPayloadClient()

    const posts = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'sauna-build' } },
          { status: { equals: 'published' } },
        ],
      },
      limit: 1000,
      depth: 0,
    })

    postUrls = posts.docs.map(
      (post: any) => `
    <url>
      <loc>${baseUrl}/posts/${post.slug}</loc>
    </url>`,
    )

    const categories = await payload.find({
      collection: 'categories',
      limit: 100,
      depth: 0,
    })

    categoryUrls = categories.docs.map(
      (cat: any) => `
    <url>
      <loc>${baseUrl}/categories/${cat.slug}</loc>
    </url>`,
    )
  } catch {
    // Database might not be connected
  }

  const staticUrls = staticPages
    .map(
      (path) => `
    <url>
      <loc>${baseUrl}${path}</loc>
    </url>`,
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${staticUrls}${postUrls.join('')}${categoryUrls.join('')}
</urlset>`

  return new Response(xml.trim(), {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}
