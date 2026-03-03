import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { sendListingPublishedEmail, sendNewListingAlertEmail } from '@/lib/email'

export async function POST(req: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await req.json()
        const {
            title, description, price, location, industry, category, visibility,
            company_name, cui, years_in_business, revenue_annual, ebitda, employees,
            image, gallery_urls, verification_document_urls
        } = body


        // 0. Enforce Listing Limit (1 per role)
        // We check limits based on the category. Sellers can have 1 'companies', Investors can have 1 'investors'.
        const isInvestorCategory = category === 'investors'

        const { count, error: countError } = await supabase
            .from('listings')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id)
            .eq('category', isInvestorCategory ? 'investors' : 'companies')

        console.log(`[API] Checking limit for user ${user.id} in category ${category}. Count: ${count}`)

        if (countError) {
            console.error('Error checking listing count:', countError)
            return NextResponse.json({ error: 'Failed to verify listing limits' }, { status: 500 })
        }

        if (count !== null && count >= 1) {
            console.log(`[API] Limit reached for user ${user.id} in category ${category}`)
            return NextResponse.json({ error: `Listing limit reached for ${isInvestorCategory ? 'investors' : 'companies'}. You can only have 1 active listing per role.` }, { status: 403 })
        }

        // 1. Insert Listing
        const { data: listing, error: insertError } = await supabase
            .from('listings')
            .insert({
                user_id: user.id,
                title: { en: title },
                description: { en: description },
                price,
                location,
                industry,
                category,
                visibility: visibility || 'public',
                status: 'pending', // Default to pending until approved? Or active? The UI set it to pending.
                is_verified: false,
                company_name,
                cui,
                years_in_business: years_in_business ? parseInt(years_in_business.toString().replace('range', ''), 10) : null,
                revenue_annual,
                ebitda,
                employees: employees ? parseInt(employees.toString().replace('range', ''), 10) : null,
                image_url: image,
                gallery_urls: gallery_urls || [],
                verification_document_urls: verification_document_urls || []
            })
            .select()
            .single()

        if (insertError) {
            console.error('Error inserting listing:', insertError)
            return NextResponse.json({ error: insertError.message }, { status: 500 })
        }

        // 2. Send Confirmation Email to Seller
        if (user.email) {
            await sendListingPublishedEmail(user.email, title) // Or use a translation of "Your listing"
        }

        // 3. Send Alerts to Buyers
        // Find all users with active 'buyer' subscription
        const { data: buyers, error: buyersError } = await supabase
            .from('subscriptions')
            .select('user_id, profiles!inner(email)') // Assuming profiles is related
            .eq('status', 'active')
            .ilike('package_id', '%buyer%')

        if (buyersError) {
            console.error('Error fetching buyers for notification:', buyersError)
        } else if (buyers && buyers.length > 0) {
            console.log(`Sending new listing alert to ${buyers.length} buyers`)

            // In a real app, use a queue (e.g. BullMQ, QStash). For MVP, Promise.allSettled is okay for small numbers.
            const emailPromises = buyers.map(buyer => {
                const buyerEmail = (buyer.profiles as any)?.email
                if (buyerEmail) {
                    return sendNewListingAlertEmail(buyerEmail, title, listing.id)
                }
                return Promise.resolve()
            })

            await Promise.allSettled(emailPromises)
        }

        return NextResponse.json({ success: true, listing })

    } catch (error: any) {
        console.error('API Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
