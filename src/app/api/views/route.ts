import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, collection } = body

    if (!id || !collection || !['recipes', 'articles'].includes(collection)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const payload = await getPayloadClient()
    const doc = await payload.findByID({ collection, id, depth: 0 })

    await payload.update({
      collection,
      id,
      data: { viewCount: ((doc as Record<string, unknown>).viewCount as number || 0) + 1 },
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('View count error:', err)
    return NextResponse.json({ error: 'Failed to update views' }, { status: 500 })
  }
}
