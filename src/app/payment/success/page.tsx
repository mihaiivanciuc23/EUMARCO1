'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Loader2 } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

function SuccessContent() {
    const searchParams = useSearchParams()
    const packageId = searchParams.get('packageId')
    const { language } = useLanguage()

    return (
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20 text-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-xl"
            >
                <CheckCircle className="text-white" size={48} />
            </motion.div>

            <h1 className="text-4xl font-bold text-white mb-4">{t('payment.successTitle', language) || 'Payment Successful!'}</h1>
            <p className="text-white/70 text-lg mb-8">
                {t('payment.successDesc', language) || 'Thank you for your purchase! Your package has been activated.'}
            </p>

            {packageId && (
                <div className="bg-white/5 rounded-xl p-6 mb-8 border border-white/10">
                    <div className="flex items-center justify-center gap-3 text-white/80">
                        <Package size={20} />
                        <span className="font-semibold">{t('payment.package', language) || 'Package'}: {packageId}</span>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <Link
                    href="/dashboard/listings?action=new-listing"
                    className="block w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-400 hover:to-teal-500 transition-all shadow-lg uppercase tracking-wider"
                >
                    {t('payment.insertAd', language) || 'INSEREAZA ACUM SAU POSTEAZA UN ANUNT'}
                </Link>
                <Link
                    href="/dashboard"
                    className="block w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#4a5fd9] to-[#7c3aed] text-white font-bold hover:from-[#5a6fe9] hover:to-[#8c4afd] transition-all shadow-lg"
                >
                    {t('payment.goToDashboard', language) || 'Go to Dashboard'}
                </Link>
                <Link
                    href="/"
                    className="block w-full py-4 px-6 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-all border border-white/20"
                >
                    {t('payment.goToHome', language) || 'Go to Homepage'}
                </Link>
            </div>
        </div>
    )
}

export default function PaymentSuccessPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-[#1a1442]">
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
