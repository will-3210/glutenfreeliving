import { NextRequest, NextResponse } from 'next/server'
import { searchContent } from '@/lib/queries'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get('q')?.trim()

    if (!query || query.length < 2) {
      return NextResponse.json({ recipes: [], articles: [] })
    }

    const results = await searchContent(query)
    return NextResponse.json(results)
  } catch (err) {
    console.error('Search error:', err)
    return NextResponse.json({ error: 'Search failed.' }, { status: 500 })
  }
}
