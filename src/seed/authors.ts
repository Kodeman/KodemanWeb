import type { Payload } from 'payload'

export async function seedAuthors(payload: Payload) {
  const existing = await payload.find({
    collection: 'authors',
    where: { name: { equals: 'Kody Kochaver' } },
  })

  if (existing.totalDocs > 0) {
    console.log('  Authors already seeded, skipping.')
    return existing.docs[0]
  }

  return payload.create({
    collection: 'authors',
    data: {
      name: 'Kody Kochaver',
      bio: 'Builder, systems integrator, and recovery advocate documenting the intersection of technology, craftsmanship, and intentional living.',
      socialLinks: [
        { platform: 'linkedin', url: 'https://linkedin.com/in/kodykochaver' },
        { platform: 'instagram', url: 'https://www.instagram.com/thesaunabuild/' },
        { platform: 'website', url: 'https://kochaver.com' },
      ],
    },
  })
}
