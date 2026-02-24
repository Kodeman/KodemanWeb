import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params

  try {
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { slug: { equals: slug } },
          { site: { equals: 'sauna-build' } },
        ],
      },
      limit: 1,
      depth: 0,
    })

    const post = result.docs[0]
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    const currentCount = (post.likeCount as number) || 0

    await payload.update({
      collection: 'posts',
      id: post.id,
      data: {
        likeCount: currentCount + 1,
      },
    })

    return NextResponse.json({ likeCount: currentCount + 1 })
  } catch {
    return NextResponse.json({ error: 'Failed to like post' }, { status: 500 })
  }
}
