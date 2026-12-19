import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = String(body?.name ?? '').trim()
    const phone = String(body?.phone ?? '').trim()
    const email = String(body?.email ?? '').trim()
    const city = String(body?.city ?? '').trim()
    const services = String(body?.services ?? '').trim()
    const property = String(body?.property ?? '').trim()
    const message = String(body?.message ?? '').trim()

    const phoneDigits = phone.replace(/\D/g, '')
    if (name.length < 2 || phoneDigits.length < 7) {
      return NextResponse.json(
        { error: 'Please provide your Name and a valid Phone / WhatsApp number.' },
        { status: 400 }
      )
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        {
          configured: false,
          error: 'Email API key not configured in this environment.',
        },
        { status: 503 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const scopeTitle =
      services && property
        ? `${services} (${property})`
        : services || 'General MEPF Inquiry'

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0f1c30;">
        <h2 style="color: #05699F; border-bottom: 3px solid #05699F; padding-bottom: 10px;">
          New Project Inquiry — ${escapeHtml(scopeTitle)}
        </h2>
        <div style="background-color: #f7f9fc; padding: 20px; border-radius: 10px; border: 1px solid #d4dfec; margin: 18px 0;">
          ${name ? `<p style="margin: 8px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>` : ''}
          ${phone ? `<p style="margin: 8px 0;"><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>` : ''}
          ${email ? `<p style="margin: 8px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>` : ''}
          ${city ? `<p style="margin: 8px 0;"><strong>Project Location:</strong> ${escapeHtml(city)}</p>` : ''}
          ${services ? `<p style="margin: 8px 0;"><strong>Selected Services:</strong> ${escapeHtml(services)}</p>` : ''}
          ${property ? `<p style="margin: 8px 0;"><strong>Property Category:</strong> ${escapeHtml(property)}</p>` : ''}
          <div style="margin-top: 14px;">
            <strong>Selected Scope &amp; Requirements:</strong>
            <pre style="white-space: pre-wrap; font-family: Arial, sans-serif; background: #ffffff; padding: 12px; border-radius: 6px; border: 1px solid #d4dfec; margin-top: 6px;">${escapeHtml(message || 'No additional notes provided.')}</pre>
          </div>
        </div>
        <p style="color: #64748b; font-size: 13px;">Sent from www.trimity.co.in/contact</p>
      </div>
    `

    const { data, error } = await resend.emails.send({
      from: 'Trimity Website <onboarding@resend.dev>',
      to: ['trimitybackoffice@gmail.com'],
      replyTo: email || undefined,
      subject: `Project Inquiry: ${scopeTitle}${name ? ` — ${name}` : ''}`,
      html: emailHtml,
    })

    if (error) {
      return NextResponse.json(
        { error: error.message || 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (err) {
    console.error('Error in /api/contact:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
