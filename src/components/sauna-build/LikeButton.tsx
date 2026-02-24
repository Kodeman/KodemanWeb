'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface LikeButtonProps {
  slug: string
  initialCount: number
}

export function LikeButton({ slug, initialCount }: LikeButtonProps) {
  const [count, setCount] = useState(initialCount)
  const [liked, setLiked] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const likedPosts = JSON.parse(localStorage.getItem('sauna-liked-posts') || '{}')
    if (likedPosts[slug]) {
      setLiked(true)
    }
  }, [slug])

  async function handleLike() {
    if (liked) return

    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)

    // Optimistic update
    setLiked(true)
    setCount((prev) => prev + 1)

    // Persist to localStorage
    const likedPosts = JSON.parse(localStorage.getItem('sauna-liked-posts') || '{}')
    likedPosts[slug] = true
    localStorage.setItem('sauna-liked-posts', JSON.stringify(likedPosts))

    try {
      const res = await fetch(`/api/posts/${slug}/like`, { method: 'POST' })
      if (res.ok) {
        const data = await res.json()
        setCount(data.likeCount)
      }
    } catch {
      // Keep optimistic state — worst case the count is off by 1
    }
  }

  return (
    <button
      onClick={handleLike}
      disabled={liked}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-all',
        liked
          ? 'border-sauna-teal bg-sauna-teal/5 text-sauna-teal cursor-default'
          : 'border-sauna-light-gray text-sauna-medium-gray hover:border-sauna-teal hover:text-sauna-teal cursor-pointer',
      )}
    >
      <svg
        className={cn(
          'w-5 h-5 transition-transform',
          isAnimating && 'scale-125',
        )}
        fill={liked ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={liked ? 0 : 1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
      <span className="font-sans text-sm">
        {count} {count === 1 ? 'Like' : 'Likes'}
      </span>
    </button>
  )
}
