import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    const requestUrl = new URL(request.url)
    const code = requestUrl.searchParams.get('code')
    const next = requestUrl.searchParams.get('next') ?? '/dashboard'

    if (code) {
        const supabase = await createClient()
        const { data, error } = await supabase.auth.exchangeCodeForSession(code)

        if (!error && data.user) {
            console.log('Auth Callback - Success for:', data.user.email)

            const userEmail = data.user.email?.toLowerCase() || ''

            // Only send welcome email for NEW users (profile not created yet)
            // We check if the profile was created very recently (within 30 seconds) to detect signup vs login
            try {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('created_at')
                    .eq('id', data.user.id)
                    .single()

                const isNewUser = profile?.created_at
                    ? (Date.now() - new Date(profile.created_at).getTime()) < 30_000
                    : true // No profile = definitely new

                if (isNewUser) {
                    const { sendWelcomeEmail } = await import('@/lib/email')
                    await sendWelcomeEmail(userEmail)
                    console.log('Welcome email sent to new user:', userEmail)
                } else {
                    console.log('Returning user, skipping welcome email:', userEmail)
                }
            } catch (e) {
                console.error('Failed to send welcome email in callback:', e)
            }

            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', data.user.id)
                .single()

            const userRole = profile?.role || 'user'

            let finalNext = next
            // If going to dashboard but NOT an admin, redirect to packages
            if (next === '/dashboard' && userRole !== 'admin') {
                console.log('Auth Callback - Non-admin user, redirecting to /packages')
                finalNext = '/packages'
            }

            return NextResponse.redirect(new URL(finalNext, request.url))
        } else if (error) {
            console.error('Auth Callback - Error exchanging code:', error.message)
        }
    }

    // Fallback: Redirect to login with error instead of a 404 page
    return NextResponse.redirect(new URL('/login?error=auth-failure', request.url))
}
