import { getPayload } from 'payload'
import configPromise from '@payload-config'

let cached: Awaited<ReturnType<typeof getPayload>> | null = null

export async function getPayloadClient() {
  if (cached) return cached
  try {
    cached = await getPayload({ config: configPromise })
    return cached
  } catch (err) {
    cached = null
    throw err
  }
}
