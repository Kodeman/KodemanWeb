import type { Payload } from 'payload'

const CATEGORIES = [
  { name: 'Recovery', slug: 'recovery', site: 'sauna-build' as const },
  { name: 'Design', slug: 'design', site: 'sauna-build' as const },
  { name: 'Sauna', slug: 'sauna', site: 'sauna-build' as const },
  { name: 'AI Integration', slug: 'ai-integration', site: 'portfolio' as const },
  { name: 'Building', slug: 'building', site: 'portfolio' as const },
]

export async function seedCategories(payload: Payload) {
  const categoryMap: Record<string, any> = {}

  for (const cat of CATEGORIES) {
    const existing = await payload.find({
      collection: 'categories',
      where: { slug: { equals: cat.slug } },
    })

    if (existing.totalDocs > 0) {
      categoryMap[cat.slug] = existing.docs[0]
      console.log(`  Category "${cat.name}" already exists, skipping.`)
    } else {
      const created = await payload.create({
        collection: 'categories',
        data: {
          name: cat.name,
          slug: cat.slug,
          site: cat.site,
        },
      })
      categoryMap[cat.slug] = created
    }
  }

  return categoryMap
}
