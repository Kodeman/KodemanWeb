import { WritingItem } from './WritingItem'

interface Post {
  title: string
  slug: string
  publishedDate: string
  category: string
  excerpt?: string
}

interface WritingListProps {
  posts: Post[]
  variant?: 'compact' | 'full'
}

export function WritingList({ posts, variant = 'compact' }: WritingListProps) {
  return (
    <div>
      {posts.map((post) => (
        <WritingItem
          key={post.slug}
          title={post.title}
          slug={post.slug}
          date={post.publishedDate}
          category={post.category}
          excerpt={post.excerpt}
          variant={variant}
        />
      ))}
    </div>
  )
}
