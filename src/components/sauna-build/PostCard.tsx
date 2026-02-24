import Link from 'next/link'
import Image from 'next/image'

const categoryColors: Record<string, string> = {
  recovery: 'bg-sauna-recovery',
  design: 'bg-sauna-design',
  sauna: 'bg-sauna-category-sauna',
}

interface PostCardProps {
  title: string
  slug: string
  excerpt?: string
  categoryName?: string
  categorySlug?: string
  publishedDate?: string
  readingTime?: number
  featuredImageUrl?: string
}

export function PostCard({
  title,
  slug,
  excerpt,
  categoryName,
  categorySlug,
  publishedDate,
  readingTime,
  featuredImageUrl,
}: PostCardProps) {
  const badgeColor = categorySlug
    ? categoryColors[categorySlug.toLowerCase()] || 'bg-sauna-category-sauna'
    : 'bg-sauna-category-sauna'

  return (
    <Link
      href={`/sauna-build/posts/${slug}`}
      className="group block bg-white rounded-lg border border-sauna-border overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
    >
      <div className="aspect-[3/2] bg-sauna-bg relative overflow-hidden">
        {featuredImageUrl ? (
          <Image
            src={featuredImageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-xs text-sauna-text-muted uppercase tracking-wider">
              The Sauna Build
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        {categoryName && (
          <span
            className={`inline-block text-white px-2.5 py-0.5 rounded text-[0.65rem] font-mono uppercase ${badgeColor}`}
          >
            {categoryName}
          </span>
        )}
        <h3 className="font-dm-serif text-xl mt-3 text-sauna-text group-hover:text-sauna-accent transition-colors">
          {title}
        </h3>
        {excerpt && (
          <p className="font-sans text-sm text-sauna-text-secondary mt-2 line-clamp-3">
            {excerpt}
          </p>
        )}
        <div className="font-mono text-[0.7rem] text-sauna-text-muted mt-4 flex gap-3">
          {publishedDate && <span>{publishedDate}</span>}
          {readingTime && <span>{readingTime} min read</span>}
        </div>
      </div>
    </Link>
  )
}
