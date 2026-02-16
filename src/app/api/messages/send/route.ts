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
        const { conversation_id, content } = body

        if (!conversation_id || !content) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // 1. Insert Message
        const { data: message, error: insertError } = await supabase
            .from('messages')
            .insert({
                conversation_id,
                sender_id: user.id,
                content
            })
            .select()
            .single()

        if (insertError) {
            console.error('Error inserting message:', insertError)
            return NextResponse.json({ error: insertError.message }, { status: 500 })
        }

        // 2. Fetch Conversation Details for Email
        const { data: conversation, error: convError } = await supabase
            .from('conversations')
            .select(`
                *,
                listing:listings(title),
                buyer:profiles!buyer_id(email, full_name),
                seller:profiles!seller_id(email, full_name)
            `)
            .eq('id', conversation_id)
            .single()

        if (convError) {
            console.error('Error fetching conversation details:', convError)
        } else {
            // Determine recipient
            const isSenderBuyer = user.id === conversation.buyer_id
            const recipient = isSenderBuyer ? conversation.seller : conversation.buyer
            const senderName = (isSenderBuyer ? conversation.buyer : conversation.seller)?.full_name || 'A user' // Fallback

            // Get listing title (handle different formats if necessary, assuming simple string or object)
            const listingTitle = typeof conversation.listing.title === 'string'
                ? conversation.listing.title
                : (conversation.listing.title as any)?.en || 'Listing'

            if (recipient?.email) {
                await sendMessageReceivedEmail(recipient.email, senderName, listingTitle)
            }
        }

        return NextResponse.json({ success: true, message })

    } catch (error: any) {
        console.error('API Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
