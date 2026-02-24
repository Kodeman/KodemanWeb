import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params

  try {
    const payload = await getPayloadClient()

    // Find the post by slug
    const postResult = await payload.find({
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

    const post = postResult.docs[0]
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    // Fetch approved comments for this post
    const commentsResult = await payload.find({
      collection: 'comments',
      where: {
        and: [
          { post: { equals: post.id } },
          { status: { equals: 'approved' } },
        ],
      },
      sort: '-createdAt',
      depth: 0,
    })

    return NextResponse.json({ comments: commentsResult.docs })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 })
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params

  try {
    const payload = await getPayloadClient()
    const body = await request.json()

    const { authorName, authorEmail, content } = body

    if (!authorName || !content) {
      return NextResponse.json(
        { error: 'Name and message are required' },
        { status: 400 },
      )
    }

    // Find the post by slug
    const postResult = await payload.find({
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

    const post = postResult.docs[0]
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    const comment = await payload.create({
      collection: 'comments',
      data: {
        post: post.id,
        authorName,
        authorEmail: authorEmail || undefined,
        content,
        status: 'approved',
      },
    })

    return NextResponse.json({ comment }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 })
  }
}
