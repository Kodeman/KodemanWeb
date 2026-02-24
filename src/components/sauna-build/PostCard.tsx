import Link from 'next/link'
import Image from 'next/image'

interface PostCardProps {
  title: string
  slug: string
  excerpt?: string
  categoryName?: string
  categorySlug?: string
  publishedDate?: string
  readingTime?: number
  featuredImageUrl?: string
  authorName?: string
  authorAvatarUrl?: string
  likeCount?: number
  commentCount?: number
  variant?: 'vertical' | 'horizontal'
}

export function PostCard({
  title,
  slug,
  excerpt,
  categoryName,
  publishedDate,
  readingTime,
  featuredImageUrl,
  authorName,
  authorAvatarUrl,
  likeCount,
  commentCount,
  variant = 'vertical',
}: PostCardProps) {
  if (variant === 'horizontal') {
    return (
      <Link
        href={`/sauna-build/posts/${slug}`}
        className="group flex flex-col sm:flex-row bg-white rounded-lg border border-sauna-light-gray overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
      >
        {/* Thumbnail — 45% width on desktop */}
        <div className="sm:w-[45%] aspect-[3/2] sm:aspect-auto bg-sauna-off-white relative overflow-hidden flex-shrink-0">
          {featuredImageUrl ? (
            <Image
              src={featuredImageUrl}
              alt={title}
              fill
              className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, 45vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center min-h-[200px]">
              <span className="font-sans text-xs text-sauna-medium-gray uppercase tracking-wider">
                The Sauna Build
              </span>
            </div>
          )}
        </div>
        {/* Content — 55% */}
        <div className="sm:w-[55%] p-5 flex flex-col justify-center">
          {categoryName && (
            <span className="inline-block self-start text-white px-2.5 py-0.5 rounded text-[0.65rem] font-sans uppercase bg-sauna-teal">
              {categoryName}
            </span>
          )}
          <h3 className="font-sauna-display text-xl font-light mt-2 text-sauna-charcoal group-hover:text-sauna-teal transition-colors">
            {title}
          </h3>
          {excerpt && (
            <p className="font-sans text-sm text-sauna-dark mt-2 line-clamp-2">
              {excerpt}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            {authorAvatarUrl && (
              <Image
                src={authorAvatarUrl}
                alt={authorName || ''}
                width={24}
                height={24}
                className="rounded-full"
              />
            )}
            {authorName && (
              <span className="font-sans text-xs text-sauna-medium-gray">{authorName}</span>
            )}
            {publishedDate && (
              <span className="font-sans text-xs text-sauna-medium-gray">{publishedDate}</span>
            )}
            {readingTime && (
              <span className="font-sans text-xs text-sauna-medium-gray">{readingTime} min read</span>
            )}
          </div>
          {(typeof likeCount === 'number' || typeof commentCount === 'number') && (
            <div className="flex items-center gap-4 mt-3 font-sans text-xs text-sauna-medium-gray">
              {typeof likeCount === 'number' && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                  {likeCount}
                </span>
              )}
              {typeof commentCount === 'number' && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-4 0H9v2h2V9z" clipRule="evenodd" />
                  </svg>
                  {commentCount}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    )
  }

  // Vertical (default) variant
  return (
    <Link
      href={`/sauna-build/posts/${slug}`}
      className="group block bg-white rounded-lg border border-sauna-light-gray overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
    >
      <div className="aspect-[3/2] bg-sauna-off-white relative overflow-hidden">
        {featuredImageUrl ? (
          <Image
            src={featuredImageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-sans text-xs text-sauna-medium-gray uppercase tracking-wider">
              The Sauna Build
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        {categoryName && (
          <span className="inline-block text-white px-2.5 py-0.5 rounded text-[0.65rem] font-sans uppercase bg-sauna-teal">
            {categoryName}
          </span>
        )}
        <h3 className="font-sauna-display text-xl font-light mt-3 text-sauna-charcoal group-hover:text-sauna-teal transition-colors">
          {title}
        </h3>
        {excerpt && (
          <p className="font-sans text-sm text-sauna-dark mt-2 line-clamp-3">
            {excerpt}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3 mt-4">
          {authorAvatarUrl && (
            <Image
              src={authorAvatarUrl}
              alt={authorName || ''}
              width={24}
              height={24}
              className="rounded-full"
            />
          )}
          {authorName && (
            <span className="font-sans text-xs text-sauna-medium-gray">{authorName}</span>
          )}
          {publishedDate && (
            <span className="font-sans text-xs text-sauna-medium-gray">{publishedDate}</span>
          )}
          {readingTime && (
            <span className="font-sans text-xs text-sauna-medium-gray">{readingTime} min read</span>
          )}
        </div>
        {(typeof likeCount === 'number' || typeof commentCount === 'number') && (
          <div className="flex items-center gap-4 mt-3 font-sans text-xs text-sauna-medium-gray">
            {typeof likeCount === 'number' && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
                {likeCount}
              </span>
            )}
            {typeof commentCount === 'number' && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-4 0H9v2h2V9z" clipRule="evenodd" />
                </svg>
                {commentCount}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
