import { NextResponse } from 'next/server'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, message, site } = body as {
      firstName?: string
      lastName?: string
      email?: string
      message?: string
      site?: 'portfolio' | 'sauna-build'
    }

    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }
    if (message.length > 5000) {
      return NextResponse.json({ error: 'Message too long' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      // No key configured — accept the submission but log it. Form still
      // shows success to avoid leaking config state.
      console.warn('[contact] RESEND_API_KEY not set; submission dropped', {
        email,
        site,
      })
      return NextResponse.json({ success: true })
    }

    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL || 'Contact Form <noreply@kochaver.com>'
    const toAddress = process.env.CONTACT_TO_EMAIL || 'kody@kochaver.com'
    const sitePrefix = site === 'sauna-build' ? '[The Sauna Build]' : '[kochaver.com]'

    await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject: `${sitePrefix} New message from ${firstName} ${lastName}`,
      text: [
        `Site: ${site || 'unknown'}`,
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[contact] failed to send', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
