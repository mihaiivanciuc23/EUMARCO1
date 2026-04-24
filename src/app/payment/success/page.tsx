'use client'

import { Suspense, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Loader2 } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

const PACKAGE_PRICES: Record<string, number> = {
    'seller-premium': 450,
    'seller-pro': 250,
    'seller-standard': 100,
    'buyer-premium': 500,
    'buyer-pro': 300,
    'buyer-standard': 150,
    'franchise-premium': 3600,
    'franchise-standard': 1050,
}

function SuccessContent() {
    const searchParams = useSearchParams()
    const packageId = searchParams.get('packageId')
    const { language } = useLanguage()

    useEffect(() => {
        if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
            const value = packageId ? (PACKAGE_PRICES[packageId] ?? 0) : 0
            ;(window as any).gtag('event', 'conversion', {
                send_to: 'AW-18107234724/AEYKCPXAm6AcEKTzmbpD',
                value,
                currency: 'EUR',
                transaction_id: packageId ?? new Date().getTime().toString(),
            })
        }
    }, [packageId])

    return (
        <div className="bg-white rounded-3xl p-12 shadow-2xl border border-[#e8e8e4] text-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-green-100 flex items-center justify-center shadow-xl"
            >
                <CheckCircle className="text-green-600" size={48} />
            </motion.div>

            <h1 className="text-4xl font-bold text-[#0f0f0e] mb-4">{t('payment.successTitle', language) || 'Payment Successful!'}</h1>
            <p className="text-[#6b6b68] text-lg mb-8">
                {t('payment.successDesc', language) || 'Thank you for your purchase! Your package has been activated.'}
            </p>

            {packageId && (
                <div className="bg-[#f4f4f2] rounded-xl p-6 mb-8 border border-[#e8e8e4]">
                    <div className="flex items-center justify-center gap-3 text-[#0f0f0e]">
                        <Package size={20} className="text-[#0050e6]" />
                        <span className="font-semibold">{t('payment.package', language) || 'Package'}: {packageId}</span>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <Link
                    href="/dashboard/listings?action=new-listing"
                    className="block w-full py-4 px-6 rounded-xl bg-[#0050e6] text-white font-bold hover:bg-[#003eb3] transition-all shadow-lg uppercase tracking-wider text-sm"
                >
                    {t('payment.insertAd', language) || 'INSEREAZA ACUM SAU POSTEAZA UN ANUNT'}
                </Link>
                <Link
                    href="/dashboard"
                    className="block w-full py-4 px-6 rounded-xl bg-[#1a1a1a] text-white font-bold hover:bg-[#000000] transition-all shadow-lg text-sm"
                >
                    {t('payment.goToDashboard', language) || 'Go to Dashboard'}
                </Link>
                <Link
                    href="/"
                    className="block w-full py-4 px-6 rounded-xl bg-white text-[#6b6b68] font-semibold hover:bg-[#fafaf8] transition-all border border-[#e8e8e4] text-sm"
                >
                    {t('payment.goToHome', language) || 'Go to Homepage'}
                </Link>
            </div>
        </div>
    )
}

export default function PaymentSuccessPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-[#fafaf8]">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-lg w-full"
            >
                <Suspense fallback={
                    <div className="flex justify-center p-12">
                        <Loader2 className="w-12 h-12 text-white animate-spin" />
                    </div>
                }>
                    <SuccessContent />
                </Suspense>
            </motion.div>
        </div>
    )
}
