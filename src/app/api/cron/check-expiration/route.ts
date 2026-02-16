import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { sendSubscriptionExpiringEmail } from '@/lib/email'

export async function GET(request: Request) {
    // Basic security check (in production use a secret header)
    const authHeader = request.headers.get('authorization')
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const today = new Date()
        const targetDate = new Date(today)
        targetDate.setDate(today.getDate() + 3) // Check for expiration in 3 days

        // Format dates to match Supabase timestamptz (YYYY-MM-DD or ISO start/end of day)
        // We want subscriptions where end_date is on the target day.
        const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0)).toISOString()
        const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999)).toISOString()

        const { data: subscriptions, error } = await supabase
            .from('subscriptions')
            .select('*, profiles(email)')
            .gte('end_date', startOfDay)
            .lte('end_date', endOfDay)
            .eq('status', 'active')

        if (error) throw error

        console.log(`Checking expiration for ${targetDate.toISOString().split('T')[0]}. Found ${subscriptions?.length || 0} expiring subscriptions.`)

        const results = []
        for (const sub of subscriptions || []) {
            const userEmail = sub.profiles?.email
            if (userEmail) {
                await sendSubscriptionExpiringEmail(userEmail, 3)
                results.push({ email: userEmail, status: 'sent' })
            }
        }

        return NextResponse.json({ success: true, processed: results.length, details: results })
    } catch (error) {
        console.error('Cron job error:', error)
        return NextResponse.json({ success: false, error }, { status: 500 })
    }
}
