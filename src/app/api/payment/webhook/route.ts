import { NextRequest, NextResponse } from 'next/server'
import { mollieClient, PACKAGE_DURATIONS } from '@/lib/mollie'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { sendPaymentConfirmationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
    try {
        const body = await request.text()
        const searchParams = new URLSearchParams(body)
        const paymentId = searchParams.get('id')

        if (!paymentId) {
            return NextResponse.json({ error: 'No payment ID' }, { status: 400 })
        }

        // Get payment details from Mollie
        const payment = await mollieClient.payments.get(paymentId)

        // Log payment status for debugging
        console.log('Webhook received for payment:', paymentId, 'Status:', payment.status)

        // Handle payment based on status
        if (payment.status === 'paid') {
            const metadata = payment.metadata as {
                packageId: string
                userId: string
                userEmail: string
                includeSellerAddon?: boolean
            }

            console.log('Payment successful:', {
                paymentId,
                packageId: metadata.packageId,
                userId: metadata.userId,
                userEmail: metadata.userEmail,
                amount: payment.amount.value,
            })

            // Send payment confirmation email
            try {
                await sendPaymentConfirmationEmail(
                    metadata.userEmail,
                    metadata.packageId,
                    payment.amount.value
                )
            } catch (emailError) {
                console.error('Failed to send payment confirmation email:', emailError)
            }

            // Calculate end date based on package duration
            const durationMonths = PACKAGE_DURATIONS[metadata.packageId] || 1 // Default to 1 month if not found
            const startDate = new Date()
            const endDate = new Date(startDate)
            endDate.setMonth(endDate.getMonth() + durationMonths)

            // Save to database
            const { error: dbError } = await supabaseAdmin.from('subscriptions').insert({
                payment_id: paymentId,
                user_id: metadata.userId,
                package_id: metadata.packageId,
                amount: payment.amount.value,
                status: 'active',
                start_date: startDate.toISOString(),
                end_date: endDate.toISOString(),
                has_seller_addon: !!metadata.includeSellerAddon
            })

            if (dbError) {
                console.error('Failed to save subscription:', dbError)
            } else {
                console.log('Subscription saved successfully')

                // Automatically update user role in profiles table

                const newRole = metadata.packageId.toLowerCase().includes('seller') ? 'seller' :
                    metadata.packageId.toLowerCase().includes('buyer') ? 'buyer' :
                        metadata.packageId.toLowerCase().includes('franchise') ? 'franchise' : 'user'

                const { error: roleError } = await supabaseAdmin
                    .from('profiles')
                    .update({ role: newRole })
                    .eq('id', metadata.userId)

                if (roleError) {
                    console.error('Failed to update user role:', roleError)
                } else {
                    console.log('User role updated to:', newRole)
                }
            }
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Webhook error:', error)
        return NextResponse.json(
            { error: 'Webhook processing failed' },
            { status: 500 }
        )
    }
}
