'use client'

import { useState, useEffect, type FormEvent } from 'react'
import { cn } from '@/lib/utils'

interface Comment {
  id: string
  authorName: string
  content: string
  createdAt: string
}

interface CommentSectionProps {
  postSlug: string
}

export function CommentSection({ postSlug }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    async function fetchComments() {
      try {
        const res = await fetch(`/api/posts/${postSlug}/comments`)
        if (res.ok) {
          const data = await res.json()
          setComments(data.comments)
        }
      } catch {
        // Silently fail
      } finally {
        setIsLoading(false)
      }
    }
    fetchComments()
  }, [postSlug])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitStatus('loading')

    const formData = new FormData(e.currentTarget)
    const data = {
      authorName: formData.get('authorName') as string,
      authorEmail: formData.get('authorEmail') as string,
      content: formData.get('content') as string,
    }

    try {
      const res = await fetch(`/api/posts/${postSlug}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        const { comment } = await res.json()
        setComments((prev) => [comment, ...prev])
        setSubmitStatus('success')
        ;(e.target as HTMLFormElement).reset()
        setTimeout(() => setSubmitStatus('idle'), 3000)
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    }
  }

  function formatCommentDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div>
      <h3 className="font-sauna-display text-2xl font-light mb-8 text-sauna-charcoal">
        Comments {comments.length > 0 && `(${comments.length})`}
      </h3>

      {/* Comment list */}
      {isLoading ? (
        <p className="font-sans text-sm text-sauna-medium-gray">Loading comments...</p>
      ) : comments.length > 0 ? (
        <div className="space-y-6 mb-12">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="border-b border-sauna-light-gray pb-6 last:border-0"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-sauna-teal/10 flex items-center justify-center">
                  <span className="font-sans text-xs font-medium text-sauna-teal uppercase">
                    {comment.authorName.charAt(0)}
                  </span>
                </div>
                <div>
                  <span className="font-sans text-sm font-medium text-sauna-charcoal">
                    {comment.authorName}
                  </span>
                  <span className="font-sans text-xs text-sauna-medium-gray ml-2">
                    {formatCommentDate(comment.createdAt)}
                  </span>
                </div>
              </div>
              <p className="font-sans text-sm text-sauna-dark leading-relaxed pl-11">
                {comment.content}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="font-sans text-sm text-sauna-medium-gray mb-12">
          No comments yet. Be the first to share your thoughts.
        </p>
      )}

      {/* Add a comment form */}
      <div className="bg-sauna-off-white rounded-lg p-6">
        <h4 className="font-sauna-display text-lg font-light mb-4 text-sauna-charcoal">
          Add a Comment
        </h4>
        {submitStatus === 'success' && (
          <p className="font-sans text-sm text-green-600 mb-4">
            Comment posted successfully!
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comment-name" className="mb-1 block font-sans text-xs text-sauna-medium-gray">
                Name *
              </label>
              <input
                id="comment-name"
                name="authorName"
                type="text"
                required
                className="w-full rounded-md border border-sauna-light-gray px-3 py-2 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-sauna-teal/30"
              />
            </div>
            <div>
              <label htmlFor="comment-email" className="mb-1 block font-sans text-xs text-sauna-medium-gray">
                Email (optional)
              </label>
              <input
                id="comment-email"
                name="authorEmail"
                type="email"
                className="w-full rounded-md border border-sauna-light-gray px-3 py-2 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-sauna-teal/30"
              />
            </div>
          </div>
          <div>
            <label htmlFor="comment-content" className="mb-1 block font-sans text-xs text-sauna-medium-gray">
              Comment *
            </label>
            <textarea
              id="comment-content"
              name="content"
              rows={4}
              required
              className="w-full rounded-md border border-sauna-light-gray px-3 py-2 font-sans text-sm resize-y focus:outline-none focus:ring-2 focus:ring-sauna-teal/30"
            />
          </div>
          {submitStatus === 'error' && (
            <p className="font-sans text-sm text-red-600">
              Failed to post comment. Please try again.
            </p>
          )}
          <button
            type="submit"
            disabled={submitStatus === 'loading'}
            className={cn(
              'rounded-full px-5 py-2 font-sans text-sm text-white transition-colors disabled:opacity-50',
              'bg-sauna-teal hover:bg-sauna-teal-bright',
            )}
          >
            {submitStatus === 'loading' ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      </div>
    </div>
  )
}
