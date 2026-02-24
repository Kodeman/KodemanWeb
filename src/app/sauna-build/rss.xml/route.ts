import { getPayloadClient } from '@/lib/payload'

export async function GET() {
  const baseUrl = 'https://thesaunabuild.com'

  let items = ''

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
      sort: '-publishedDate',
      limit: 100,
      depth: 0,
    })

    items = posts.docs
      .map((post: any) => {
        const pubDate = post.publishedDate
          ? new Date(post.publishedDate).toUTCString()
          : ''

        return `
      <item>
        <title><![CDATA[${post.title}]]></title>
        <link>${baseUrl}/posts/${post.slug}</link>
        <description><![CDATA[${post.excerpt || ''}]]></description>
        ${pubDate ? `<pubDate>${pubDate}</pubDate>` : ''}
        <guid isPermaLink="true">${baseUrl}/posts/${post.slug}</guid>
      </item>`
      })
      .join('')
  } catch {
    // Database might not be connected
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Sauna Build</title>
    <link>${baseUrl}</link>
    <description>A DIY sauna building journey documenting recovery, community, and the power of creating something with purpose.</description>
    <language>en-us</language>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`

  return new Response(xml.trim(), {
    headers: {
      'Content-Type': 'application/rss+xml',
    },
  })
}
