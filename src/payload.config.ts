import { postgresAdapter } from '@payloadcms/db-postgres'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Projects } from './collections/Projects'
import { Pages } from './collections/Pages'
import { Authors } from './collections/Authors'
import { Categories } from './collections/Categories'
import { Comments } from './collections/Comments'

import { PortfolioSettings } from './globals/PortfolioSettings'
import { SaunaBuildSettings } from './globals/SaunaBuildSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Posts, Projects, Pages, Authors, Categories, Comments],
  globals: [PortfolioSettings, SaunaBuildSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
    mcpPlugin({
      collections: {
        posts: {
          enabled: { create: true, find: true, update: true, delete: false },
          description:
            'Blog posts and writing for kochaver.com and thesaunabuild.com. New posts always land as drafts (mcpSafetyHook).',
        },
        projects: {
          enabled: { create: true, find: true, update: true, delete: false },
          description: 'Portfolio projects on kochaver.com.',
        },
        categories: {
          enabled: { find: true },
          description: 'Read-only category list (Recovery, Design, Sauna, AI Integration, Building).',
        },
        media: {
          enabled: { create: true, find: true },
          description: 'Image uploads and media library, served via Vercel Blob.',
        },
      },
    }),
  ],
})
