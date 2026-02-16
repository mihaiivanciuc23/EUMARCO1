import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

// Disable caching for this dynamic route
export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
        const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

        if (!supabaseUrl || !serviceRoleKey) {
            console.error('Missing environment variables for Admin Analytics:', {
                url: !!supabaseUrl,
                key: !!serviceRoleKey
            })
            return NextResponse.json(
                { error: 'Server configuration error: Missing Supabase credentials' },
                { status: 500 }
            )
        }

        const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false
            }
        })

        // 1. Fetch ALL listings first (without join to avoid schema error)
        const { data: listings, error: listingsError } = await supabaseAdmin
            .from('listings')
            .select('id, title, views, inquiries, created_at, user_id')
            .order('views', { ascending: false })

        if (listingsError) {
            console.error('Error fetching admin analytics listings:', listingsError)
            return NextResponse.json({ error: listingsError.message }, { status: 500 })
        }

        if (!listings || listings.length === 0) {
            return NextResponse.json([])
        }

        // 2. Extract unique User IDs
        const userIds = Array.from(new Set(listings.map(l => l.user_id).filter(Boolean)))

        // 3. Fetch Profiles manually
        let profilesMap: Record<string, any> = {}

        if (userIds.length > 0) {
            // Check 'profiles' table (usually public.profiles)
            const { data: profiles, error: profilesError } = await supabaseAdmin
                .from('profiles')
                .select('id, full_name, email')
                .in('id', userIds)

            if (profilesError) {
                console.warn('Error fetching profiles for analytics (ignoring):', profilesError)
                // We continue without profiles if this fails
            } else if (profiles) {
                profiles.forEach(p => {
                    profilesMap[p.id] = p
                })
            }
        }

        // 4. Join data manually
        const joinedData = listings.map(listing => ({
            ...listing,
            profiles: profilesMap[listing.user_id] || { full_name: 'Unknown', email: '-' }
        }))

        return NextResponse.json(joinedData)

    } catch (err: any) {
        console.error('Server error in admin analytics route:', err)
        return NextResponse.json({ error: err.message }, { status: 500 })
    }
}
