import Image from 'next/image'
import type { Media } from '@/payload-types'

type MediaField = Media | number | null | undefined

interface ImageWithBlurProps {
  media: MediaField
  alt?: string
  sizes?: string
  className?: string
  priority?: boolean
  fill?: boolean
}

const PLACEHOLDER_BLUR =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxIDEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNFOEREQzkiLz48L3N2Zz4='

export function ImageWithBlur({
  media,
  alt,
  sizes,
  className,
  priority,
  fill,
}: ImageWithBlurProps) {
  if (!media || typeof media === 'number') return null

  const url = media.url
  if (!url) return null

  const altText = alt ?? media.altText ?? ''
  const width = media.width ?? undefined
  const height = media.height ?? undefined

  if (fill) {
    return (
      <Image
        src={url}
        alt={altText}
        fill
        sizes={sizes ?? '100vw'}
        className={className}
        priority={priority}
        placeholder="blur"
        blurDataURL={PLACEHOLDER_BLUR}
      />
    )
  }

  if (!width || !height) return null

  return (
    <Image
      src={url}
      alt={altText}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      priority={priority}
      placeholder="blur"
      blurDataURL={PLACEHOLDER_BLUR}
    />
  )
}
