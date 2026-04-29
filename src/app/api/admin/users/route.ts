import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Initialize Admin Client (Service Role) - only for server-side use
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: NextRequest) {
    try {
        // 1. Verify User is Admin
        const authHeader = request.headers.get('Authorization')
        if (!authHeader) {
            return NextResponse.json({ error: 'Missing Authorization header' }, { status: 401 })
        }

        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                global: { headers: { Authorization: authHeader } }
            }
        )

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized', details: authError }, { status: 401 })
        }

        // Check if user is admin
        const { data: adminProfile } = await supabaseAdmin
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single()

        if (adminProfile?.role !== 'admin' && user.email !== 'office@eumarco.com') {
            console.error(`[Admin API] Forbidden: User ${user.email} (ID: ${user.id}) has role '${adminProfile?.role}'`)
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        // 2. Fetch Data using Service Role (Bypass RLS)
        const { data: profiles, error: profilesError } = await supabaseAdmin
            .from('profiles')
            .select('*')
            .order('created_at', { ascending: false })

        if (profilesError) {
            console.error('[Admin API] Profiles fetch error:', profilesError)
            return NextResponse.json({ error: 'Profiles fetch error', details: profilesError }, { status: 500 })
        }

        if (!profiles || profiles.length === 0) {
            return NextResponse.json({ users: [] })
        }

        const userIds = profiles.map(p => p.id)

        // Fetch ALL active subscriptions for these users
        const { data: subscriptions, error: subsError } = await supabaseAdmin
            .from('subscriptions')
            .select('*')
            .in('user_id', userIds)
            .eq('status', 'active')
            .gt('end_date', new Date().toISOString())

        if (subsError) {
            console.error('[Admin API] Subs fetch error:', subsError)
        }

        // 3. Merge Data
        const users = profiles.map(profile => {
            // Find active subscription for this user
            const sub = subscriptions?.find(s => s.user_id === profile.id)
            return {
                ...profile,
                subscription: sub || null
            }
        })

        return NextResponse.json({ users })

    } catch (error: any) {
        console.error('[Admin API] Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
