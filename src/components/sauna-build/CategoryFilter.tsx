'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const categories = [
  { label: 'All', slug: '', borderColor: 'border-sauna-accent' },
  { label: 'Recovery', slug: 'recovery', borderColor: 'border-sauna-recovery' },
  { label: 'Design', slug: 'design', borderColor: 'border-sauna-design' },
  { label: 'Sauna', slug: 'sauna', borderColor: 'border-sauna-category-sauna' },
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
            className={`font-mono text-sm uppercase tracking-wider cursor-pointer py-2 border-b-2 transition-colors ${
              isActive
                ? `text-sauna-text ${cat.borderColor}`
                : 'text-sauna-text-muted border-transparent hover:text-sauna-text'
            }`}
          >
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}
