'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useLanguage } from '@/components/LanguageProvider'
import { AlertCircle, Calendar, Clock, Crown, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function SubscriptionDetails() {
    const { language } = useLanguage()
    const supabase = createClient()
    const [subscription, setSubscription] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchSubscription() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            const { data } = await supabase
                .from('subscriptions')
                .select('*, has_seller_addon')
                .eq('user_id', user.id)
                .eq('status', 'active')
                .gt('end_date', new Date().toISOString())
                .order('end_date', { ascending: false })
                .limit(1)
                .single()

            if (data) {
                setSubscription(data)
            }
            setLoading(false)
        }
        fetchSubscription()
    }, [])

    if (loading) return (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex justify-center items-center h-48">
            <Loader2 className="animate-spin text-blue-600" size={32} />
        </div>
    )

    if (!subscription) {
        return (
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-orange-600">
                    <AlertCircle size={24} />
                    <h3 className="text-xl font-bold">{language === 'ro' ? 'Niciun abonament activ' : 'No active subscription'}</h3>
                </div>
                <p className="text-gray-500">
                    {language === 'ro'
                        ? 'Nu ai un abonament activ. Alege un pachet pentru a accesa toate funcțiile.'
                        : 'You do not have an active subscription. Choose a package to access all features.'}
                </p>
                <Link
                    href="/packages"
                    className="inline-block bg-navy-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-navy-800 transition-colors"
                >
                    {language === 'ro' ? 'Vezi Pachete' : 'View Packages'}
                </Link>
            </div>
        )
    }

    const packageName = subscription.package_id.split('-').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    const isSellerAddon = subscription.has_seller_addon

    return (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                        <Crown size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">{packageName}</h3>
                        <p className="text-sm text-gray-500">{language === 'ro' ? 'Plan activ' : 'Active plan'}</p>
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
                        <span>{language === 'ro' ? 'Început la' : 'Started on'}</span>
                    </div>
                    <p className="font-bold text-gray-900">{new Date(subscription.start_date).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Clock size={16} />
                        <span>{language === 'ro' ? 'Expiră la' : 'Expires on'}</span>
                    </div>
                    <p className="font-bold text-gray-900">{new Date(subscription.end_date).toLocaleDateString()}</p>
                </div>
            </div>

            <div className="pt-2">
                <Link
                    href="/packages"
                    className="text-blue-600 font-bold hover:text-blue-700 underline underline-offset-4"
                >
                    {language === 'ro' ? 'Upgrade Plan' : 'Upgrade Plan'}
                </Link>
            </div>
        </div>
    )
}
