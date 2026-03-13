import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'

export async function POST(request: Request) {
    try {
        const { userId } = await request.json()

        if (!userId) {
            return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
        }

        // 1. Verify that the requester is an admin
        const cookieStore = await cookies()
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    getAll() { return cookieStore.getAll() },
                    setAll(cookiesToSet) {
                        try {
                            cookiesToSet.forEach(({ name, value, options }) =>
                                cookieStore.set(name, value, options)
                            )
                        } catch { }
                    },
                },
            }
        )

        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Fetch user role from profiles
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single()

        const userRole = profile?.role || 'user'
        const admins = (process.env.ADMIN_EMAILS || 'office@eumarco.com')
            .split(',')
            .map(e => e.trim().toLowerCase())

        if (userRole !== 'admin' && !admins.includes(user.email?.toLowerCase() || '')) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        // 2. Initialize Supabase Admin Client
        if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
            console.error('SUPABASE_SERVICE_ROLE_KEY is missing')
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
        }

        const supabaseAdmin = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY,
            {
                auth: {
                    autoRefreshToken: false,
                    persistSession: false
                }
            }
        )

        // 3. Delete the user from Auth (this should cascade-delete profiles/listings via DB rules)
        const { error } = await supabaseAdmin.auth.admin.deleteUser(userId)

        if (error) {
            console.error('Error deleting user from Auth:', error)
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        // 4. Manual cleanup as failsafe (in case DB cascade is not configured)
        await supabaseAdmin.from('subscriptions').delete().eq('user_id', userId)
        await supabaseAdmin.from('listings').delete().eq('user_id', userId)
        await supabaseAdmin.from('profiles').delete().eq('id', userId)

        console.log(`User ${userId} fully deleted from auth + DB`)
        return NextResponse.json({ success: true })

    } catch (err: any) {
        console.error('Delete user API error:', err)
        return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 })
    }
}
