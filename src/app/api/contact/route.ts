import { NextResponse } from 'next/server'
import { resend } from '@/lib/email'

export async function POST(req: Request) {
    try {
        const { name, email, phone, message } = await req.json()

        const data = await resend.emails.send({
            from: 'Eumarco Contact <office@send.eumarco.com>',
            to: 'office@eumarco.com',
            replyTo: email,
            subject: `New Contact Request from ${name}`,
            html: `
                <h2>New Contact Request</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
            `
        })

        return NextResponse.json({ success: true, data })
    } catch (error) {
        console.error('Error sending contact email:', error)
        return NextResponse.json({ success: false, error }, { status: 500 })
    }
}
