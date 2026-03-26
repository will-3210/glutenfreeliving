// This file is used by Payload's external loader (outside webpack)
// It ensures env vars are available before the config is loaded
process.env.PAYLOAD_SECRET = process.env.PAYLOAD_SECRET || 'gfl-s3cr3t-k3y-change-in-production-2025'
process.env.DATABASE_URI = process.env.DATABASE_URI || 'postgresql://postgres:pzUFbJthn5MC2PpF@db.tdsqtmuqjxyehzyowjyx.supabase.co:5432/postgres'
process.env.S3_BUCKET = process.env.S3_BUCKET || 'glutenfreeliving-media'
process.env.S3_REGION = process.env.S3_REGION || 'us-west-1'
process.env.S3_ENDPOINT = process.env.S3_ENDPOINT || 'https://tdsqtmuqjxyehzyowjyx.storage.supabase.co/storage/v1/s3'
process.env.S3_ACCESS_KEY_ID = process.env.S3_ACCESS_KEY_ID || 'aba4803ed664fc895b359c38b87b5f08'
process.env.S3_SECRET_ACCESS_KEY = process.env.S3_SECRET_ACCESS_KEY || '98764bd19722ca02ebc677682a73d61754d393db2ce1676faabb7700efd90b9a'

module.exports = require('./payload.config.ts')
