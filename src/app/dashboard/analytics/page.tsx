'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { Eye, MousePointerClick, TrendingUp } from 'lucide-react'

import { useAdmin } from '@/hooks/useAdmin'
import { useRouter } from 'next/navigation'

export default function DashboardAnalyticsPage() {
    const { language } = useLanguage()
    const supabase = createClient()
    const router = useRouter()
    const { isAdmin, loading: adminLoading } = useAdmin()
    const [listings, setListings] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!adminLoading && !isAdmin) {
            router.push('/dashboard')
        }
    }, [isAdmin, adminLoading, router])

    useEffect(() => {
        if (!isAdmin) return

        async function fetchAnalytics() {
            try {
                const res = await fetch('/api/admin/analytics')
                if (!res.ok) throw new Error('Failed to fetch analytics')

                const data = await res.json()

                if (data) {
                    setListings(data)
                }
            } catch (error) {
                console.error('Error fetching analytics:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchAnalytics()
    }, [isAdmin])

    if (adminLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    if (!isAdmin) return null

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.analytics.title', language)}</h1>
                    <p className="text-sm text-gray-500">{t('dashboard.analytics.subtitle', language)}</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">{t('dashboard.analytics.tableTitle', language)}</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                <th className="px-6 py-4">{t('dashboard.analytics.listing', language)}</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4 text-right">{t('dashboard.analytics.views', language)}</th>
                                <th className="px-6 py-4 text-right">{t('dashboard.analytics.inquiries', language)}</th>
                                <th className="px-6 py-4 text-right">{t('dashboard.analytics.ctr', language)}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                        Loading analytics...
                                    </td>
                                </tr>
                            ) : listings.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                        No data available.
                                    </td>
                                </tr>
                            ) : (
                                listings.map((item) => {
                                    const views = item.views || 0
                                    const inquiries = item.inquiries || 0
                                    const ctr = views > 0 ? ((inquiries / views) * 100).toFixed(1) + '%' : '0%'

                                    // Handle title translation if it's JSONB
                                    const title = typeof item.title === 'string'
                                        ? item.title
                                        : (item.title?.[language] || item.title?.['en'] || 'Untitled')

                                    return (
                                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {title}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {(item.profiles as any)?.full_name || 'Unknown'}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {(item.profiles as any)?.email || '-'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <span className="font-bold text-gray-900">{views}</span>
                                                    <Eye size={14} className="text-gray-500" />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <span className="font-bold text-gray-900">{inquiries}</span>
                                                    <MousePointerClick size={14} className="text-gray-500" />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <span className={`font-bold ${parseFloat(ctr) > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                                        {ctr}
                                                    </span>
                                                    <TrendingUp size={14} className={parseFloat(ctr) > 0 ? 'text-green-600' : 'text-gray-500'} />
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
