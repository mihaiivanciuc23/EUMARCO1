import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { sendMessageReceivedEmail } from '@/lib/email'

export async function POST(req: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await req.json()
        const { listing_id, seller_id } = body

        if (!listing_id || !seller_id) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // 1. Check if conversation exists
        const { data: existing, error: fetchError } = await supabase
            .from('conversations')
            .select('id')
            .eq('listing_id', listing_id)
            .eq('buyer_id', user.id)
            .single()

        if (existing) {
            return NextResponse.json({ success: true, conversation: existing })
        }

        // 2. Create new conversation
        const { data: newConv, error: createError } = await supabase
            .from('conversations')
            .insert({
                listing_id: listing_id,
                buyer_id: user.id,
                seller_id: seller_id
            })
            .select()
            .single()

        if (createError) throw createError

        // 2.5 Increment inquiry count on listing (atomic)
        try {
            await supabase.rpc('increment_listing_inquiries', {
                listing_id: listing_id
            })
            console.log('[Analytics] Inquiry incremented for listing:', listing_id)
        } catch (analyticsError) {
            console.error('[Analytics] Failed to increment inquiry:', analyticsError)
            // We don't throw here to avoid failing the conversation creation if analytics fails
        }

        // 3. Send Notification Email to Seller
        // Fetch seller details and listing title
        const { data: details, error: detailsError } = await supabase
            .from('listings')
            .select('title, profiles!listings_user_id_fkey(email, full_name)')
            .eq('id', listing_id)
            .single()

        if (details && details.profiles) {
            const sellerEmail = (details.profiles as any)?.email
            const listingTitle = typeof details.title === 'string' ? details.title : (details.title as any)?.en || 'Listing'
            // We use the same message template or a specific "Inquiry" one.
            // For now, re-using sendMessageReceivedEmail with a generic "New Inquiry" sender name or similar context
            if (sellerEmail) {
                // "User X has started a conversation..."
                // We can just reuse the generic message email but maybe slightly better context?
                // Actually the user will likely send a message immediately.
                // But let's send one just in case.

                await sendMessageReceivedEmail(
                    sellerEmail,
                    user.email || 'A potential buyer',
                    listingTitle
                )
            }
        }

        return NextResponse.json({ success: true, conversation: newConv })

    } catch (error: any) {
        console.error('API Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
