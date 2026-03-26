import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { authorName, authorEmail, content, rating, recipeId, articleId } = body

    if (!authorName || !authorEmail || !content) {
      return NextResponse.json(
        { error: 'Name, email, and comment content are required.' },
        { status: 400 }
      )
    }

    if (!recipeId && !articleId) {
      return NextResponse.json(
        { error: 'Comment must be associated with a recipe or article.' },
        { status: 400 }
      )
    }

    const payload = await getPayloadClient()
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0] ||
      req.headers.get('x-real-ip') ||
      ''

    const data: Record<string, unknown> = {
      authorName,
      authorEmail,
      content,
      approved: false,
      ip,
    }
    if (rating) data.rating = rating
    if (recipeId) data.recipe = recipeId
    if (articleId) data.article = articleId

    await payload.create({ collection: 'comments', data })

    return NextResponse.json(
      { message: 'Comment submitted! It will appear after moderation.' },
      { status: 201 }
    )
  } catch (err) {
    console.error('Comment submission error:', err)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const recipeId = searchParams.get('recipeId')
    const articleId = searchParams.get('articleId')

    const payload = await getPayloadClient()
    const where: Record<string, unknown> = { approved: { equals: true } }
    if (recipeId) where.recipe = { equals: recipeId }
    if (articleId) where.article = { equals: articleId }

    const result = await payload.find({
      collection: 'comments',
      where,
      sort: '-createdAt',
      depth: 0,
    })

    return NextResponse.json(result)
  } catch (err) {
    console.error('Comments fetch error:', err)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
