import { getPayload } from 'payload'
import config from '@payload-config'
import { seedAuthors } from './authors'
import { seedCategories } from './categories'
import { seedProjects } from './projects'
import { seedPosts } from './posts'
import { seedGlobals } from './globals'
import { seedPortfolioPosts } from './portfolio-posts'
import { seedPortfolioProjects } from './portfolio-projects'

async function seed() {
  const payload = await getPayload({ config: await config })

  console.log('Seeding Kochaver Platform...')
  console.log('')

  const author = await seedAuthors(payload)
  console.log('Authors seeded')

  const categories = await seedCategories(payload)
  console.log('Categories seeded')

  await seedProjects(payload)
  console.log('Projects seeded')

  await seedPosts(payload, author, categories)
  console.log('Posts seeded')

  await seedGlobals(payload)
  console.log('Globals seeded')

  // Portfolio-specific seed data
  await seedPortfolioProjects(payload)
  console.log('Portfolio projects seeded')

  await seedPortfolioPosts(payload)
  console.log('Portfolio posts seeded')

  console.log('')
  console.log('Seed complete!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
