import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Recipes } from './collections/Recipes'
import { Articles } from './collections/Articles'
import { Categories } from './collections/Categories'
import { Tags } from './collections/Tags'
import { Authors } from './collections/Authors'
import { Comments } from './collections/Comments'
import { Newsletter } from './collections/Newsletter'

import { SiteSettings } from './globals/SiteSettings'
import { Navigation } from './globals/Navigation'
import { Homepage } from './globals/Homepage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const DATABASE_URI =
  process.env.DATABASE_URI ||
  'postgresql://postgres.tdsqtmuqjxyehzyowjyx:pzUFbJthn5MC2PpF@aws-1-us-west-1.pooler.supabase.com:5432/postgres'

const PAYLOAD_SECRET =
  process.env.PAYLOAD_SECRET || 'gfl-s3cr3t-k3y-change-in-production-2025'

const S3_BUCKET = process.env.S3_BUCKET || 'glutenfreeliving-media'
const S3_REGION = process.env.S3_REGION || 'us-west-1'
const S3_ENDPOINT =
  process.env.S3_ENDPOINT ||
  'https://tdsqtmuqjxyehzyowjyx.storage.supabase.co/storage/v1/s3'
const S3_ACCESS_KEY_ID =
  process.env.S3_ACCESS_KEY_ID || 'aba4803ed664fc895b359c38b87b5f08'
const S3_SECRET_ACCESS_KEY =
  process.env.S3_SECRET_ACCESS_KEY ||
  '98764bd19722ca02ebc677682a73d61754d393db2ce1676faabb7700efd90b9a'

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— GlutenFreeLiving Admin',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Recipes, Articles, Categories, Tags, Authors, Comments, Newsletter],
  globals: [SiteSettings, Navigation, Homepage],
  editor: lexicalEditor({}),
  secret: PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: DATABASE_URI,
    },
  }),
  plugins: [
    s3Storage({
      collections: {
        media: {
          prefix: 'media',
          generateFileURL: ({ filename: fname, prefix }) =>
            `https://tdsqtmuqjxyehzyowjyx.supabase.co/storage/v1/object/public/glutenfreeliving-media/${prefix}/${fname}`,
        },
      },
      bucket: S3_BUCKET,
      config: {
        credentials: {
          accessKeyId: S3_ACCESS_KEY_ID,
          secretAccessKey: S3_SECRET_ACCESS_KEY,
        },
        region: S3_REGION,
        endpoint: S3_ENDPOINT,
        forcePathStyle: true,
      },
    }),
  ],
  cors: ['http://localhost:3000', 'https://glutenfreeliving.com'],
  csrf: ['http://localhost:3000', 'https://glutenfreeliving.com'],
  upload: {
    limits: {
      fileSize: 10 * 1024 * 1024,
    },
  },
})
