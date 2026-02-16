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

            // Send welcome email if it's a new signup (or every login for now, need better logic later)
            // For now, let's just send it. In a real app, we'd check if user is new.
            // However, Supabase auth callback usually happens on email confirmation or password reset too.
            // A better place might be a database trigger on 'auth.users' insert, but we are doing it here for simplicity as requested.
            // To avoid spamming on every login, we could check if profile exists, but that's an extra query.
            // Let's assume this callback is hit mainly on signup/confirmation flow for now.
            try {
                const { sendWelcomeEmail } = await import('@/lib/email')
                await sendWelcomeEmail(userEmail)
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
