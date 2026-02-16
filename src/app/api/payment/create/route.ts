import { NextRequest, NextResponse } from 'next/server'
import { mollieClient, PACKAGE_PRICES, SELLER_ADDON_PRICES } from '@/lib/mollie'
import { createClient } from '@/utils/supabase/server'

export async function POST(request: NextRequest) {
    try {
        const { packageId, userId, userEmail, includeSellerAddon, voucherCode } = await request.json()
        const supabase = await createClient()

        if (!packageId || !userId || !userEmail) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        let price = PACKAGE_PRICES[packageId]

        if (price === undefined) {
            return NextResponse.json(
                { error: 'Invalid package' },
                { status: 400 }
            )
        }

        // Apply seller addon if selected
        if (includeSellerAddon && SELLER_ADDON_PRICES[packageId]) {
            price += SELLER_ADDON_PRICES[packageId]
        }

        // Apply voucher if provided
        let discountPercent = 0
        if (voucherCode) {
            const { data: voucher, error: voucherError } = await supabase
                .from('vouchers')
                .select('*')
                .eq('code', voucherCode.toUpperCase().trim())
                .eq('active', true)
                .single()

            if (!voucherError && voucher) {
                discountPercent = voucher.discount_percent
                price = price * (1 - (discountPercent / 100))

                // Increment usage count
                await supabase
                    .from('vouchers')
                    .update({ usage_count: (voucher.usage_count || 0) + 1 })
                    .eq('code', voucher.code)
            }
        }

        // Free packages don't need payment
        if (price === 0) {
            return NextResponse.json({
                success: true,
                isFree: true,
                message: 'Free package activated'
            })
        }

        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
        const isLocalhost = !siteUrl || siteUrl.includes('localhost');

        // Create Mollie payment
        const payment = await mollieClient.payments.create({
            amount: {
                currency: 'EUR',
                value: price.toFixed(2),
            },
            description: `Eumarco Package: ${packageId}${includeSellerAddon ? ' (+Seller Addon)' : ''}`,
            redirectUrl: `${siteUrl || 'http://localhost:4003'}/payment/success?packageId=${packageId}`,
            // Mollie doesn't allow localhost for webhooks
            ...(isLocalhost ? {} : { webhookUrl: `${siteUrl}/api/payment/webhook` }),
            metadata: {
                packageId,
                userId,
                userEmail,
                includeSellerAddon: !!includeSellerAddon,
                voucherCode: discountPercent > 0 ? voucherCode : undefined,
                discountPercent: discountPercent > 0 ? discountPercent : undefined
            },
        })

        return NextResponse.json({
            success: true,
            checkoutUrl: payment.getCheckoutUrl(),
            paymentId: payment.id,
        })
    } catch (error) {
        console.error('Payment creation error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to create payment' },
            { status: 500 }
        )
    }
}
