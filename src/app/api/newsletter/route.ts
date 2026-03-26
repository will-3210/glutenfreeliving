import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, name, source } = body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email required' }, { status: 400 })
    }

    const payload = await getPayloadClient()

    // Check if already subscribed
    const existing = await payload.find({
      collection: 'newsletter',
      where: { email: { equals: email } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      const subscriber = existing.docs[0]
      if (subscriber.unsubscribed) {
        // Re-subscribe
        await payload.update({
          collection: 'newsletter',
          id: subscriber.id,
          data: { unsubscribed: false, unsubscribedAt: null },
        })
        return NextResponse.json({ message: 'Welcome back! You have been re-subscribed.' })
      }
      return NextResponse.json({ message: 'You are already subscribed!' })
    }

    await payload.create({
      collection: 'newsletter',
      data: {
        email,
        name: name || '',
        source: source || 'other',
        confirmed: false,
      },
    })

    return NextResponse.json({ message: 'Thank you for subscribing!' }, { status: 201 })
  } catch (err) {
    console.error('Newsletter signup error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
