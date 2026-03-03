import { NextRequest, NextResponse } from 'next/server'
import { sendWelcomeEmail } from '@/lib/email'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: NextRequest) {
    try {
        const { email, password, language } = await request.json()

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            )
        }

        // Initialize Supabase Admin
        const supabaseAdmin = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!,
            {
                auth: {
                    autoRefreshToken: false,
                    persistSession: false
                }
            }
        )

        const { origin } = new URL(request.url)

        // Generate confirmation link
        // @ts-ignore - password is required for 'signup' in this version of supabase-js
        const { data, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
            type: 'signup',
            email: email,
            password: password,
            options: {
                redirectTo: `${origin}/auth/callback?next=/packages`
            }
        })

        if (linkError) {
            console.error('Error generating link:', linkError)
            // Fallback to normal welcome email if link generation fails
            await sendWelcomeEmail(email, undefined, language)
        } else {
            const confirmationLink = data.properties.action_link
            await sendWelcomeEmail(email, confirmationLink, language)
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Failed to send welcome email:', error)
        return NextResponse.json(
            { error: 'Failed to send email' },
            { status: 500 }
        )
    }
}
