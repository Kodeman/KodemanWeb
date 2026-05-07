import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function calculateReadingTime(input: unknown): number {
  const wordsPerMinute = 200
  const text = typeof input === 'string' ? input : extractLexicalText(input)
  if (!text.trim()) return 1
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

/**
 * Walk a Lexical content tree and concatenate text nodes. Falls back to an
 * empty string for unrecognized shapes; the caller decides how to handle that.
 */
function extractLexicalText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  const obj = node as Record<string, unknown>

  if (typeof obj.text === 'string') return obj.text

  const root = obj.root as Record<string, unknown> | undefined
  if (root && Array.isArray(root.children)) {
    return root.children.map(extractLexicalText).join(' ')
  }

  if (Array.isArray(obj.children)) {
    return obj.children.map(extractLexicalText).join(' ')
  }

  return ''
}
