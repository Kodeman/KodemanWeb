'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'

const categories = [
  { label: 'All', slug: '' },
  { label: 'Recovery', slug: 'recovery' },
  { label: 'Design', slug: 'design' },
  { label: 'Sauna', slug: 'sauna' },
]

interface CategoryFilterProps {
  activeCategory?: string
}

export function CategoryFilter({ activeCategory }: CategoryFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const current = activeCategory || searchParams.get('category') || ''

  function handleCategoryClick(slug: string) {
    if (slug) {
      router.push(`/sauna-build/posts?category=${slug}`)
    } else {
      router.push('/sauna-build/posts')
    }
  }

  return (
    <div className="flex gap-6 mb-8">
      {categories.map((cat) => {
        const isActive = current === cat.slug
        return (
          <button
            key={cat.slug}
            onClick={() => handleCategoryClick(cat.slug)}
            className={cn(
              'font-sans text-sm uppercase tracking-wider cursor-pointer py-2 transition-colors',
              isActive
                ? 'text-sauna-teal-bright font-medium'
                : 'text-sauna-medium-gray hover:text-sauna-charcoal',
            )}
          >
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}
