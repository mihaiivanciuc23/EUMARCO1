'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { AlertCircle, Calendar, Clock, Crown, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function SubscriptionDetails() {
    const { language } = useLanguage()
    const supabase = createClient()
    const [subscriptions, setSubscriptions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchSubscriptions() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            const { data } = await supabase
                .from('subscriptions')
                .select('*, has_seller_addon')
                .eq('user_id', user.id)
                .eq('status', 'active')
                .gt('end_date', new Date().toISOString())
                .order('end_date', { ascending: false })

            if (data) {
                setSubscriptions(data)
            }
            setLoading(false)
        }
        fetchSubscriptions()
    }, [])

    if (loading) return (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex justify-center items-center h-48">
            <Loader2 className="animate-spin text-blue-600" size={32} />
        </div>
    )

    if (subscriptions.length === 0) {
        return (
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-orange-600">
                    <AlertCircle size={24} />
                    <h3 className="text-xl font-bold">{t('subscription.noActive', language)}</h3>
                </div>
                <p className="text-gray-500">
                    {t('subscription.noActiveDesc', language)}
                </p>
                <Link
                    href="/packages"
                    className="inline-block bg-navy-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-navy-800 transition-colors"
                >
                    {t('subscription.viewPackages', language)}
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {subscriptions.map((sub, idx) => {
                const packageName = sub.package_id.split('-').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
                const isSellerAddon = sub.has_seller_addon

                return (
                    <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                                    <Crown size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{packageName}</h3>
                                    <p className="text-sm text-gray-500">{t('subscription.activePlan', language)}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full border border-green-100 uppercase tracking-wider">
                                    Active
                                </span>
                                {isSellerAddon && (
                                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full border border-emerald-100 uppercase tracking-wider">
                                        + Seller Addon
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-xl">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-gray-500 text-sm">
                                    <Calendar size={16} />
                                    <span>{t('subscription.startedOn', language)}</span>
                                </div>
                                <p className="font-bold text-gray-900">{new Date(sub.start_date).toLocaleDateString()}</p>
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-gray-500 text-sm">
                                    <Clock size={16} />
                                    <span>{t('subscription.expiresOn', language)}</span>
                                </div>
                                <p className="font-bold text-gray-900">{new Date(sub.end_date).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                )
            })}

            <div className="pt-2 text-center">
                <Link
                    href="/packages"
                    className="text-blue-600 font-bold hover:text-blue-700 underline underline-offset-4"
                >
                    {t('subscription.upgradePlan', language)}
                </Link>
            </div>
        </div>
    )
}
