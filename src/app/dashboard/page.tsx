'use client'

import { Users, Eye, MousePointerClick, TrendingUp, Plus } from 'lucide-react'
import StatsCard from '@/components/dashboard/StatsCard'
import OverviewChart from '@/components/dashboard/OverviewChart'
import RecentActivity from '@/components/dashboard/RecentActivity'
import Link from 'next/link'
import SubscriptionStatus from '@/components/dashboard/SubscriptionStatus'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { useAdmin } from '@/hooks/useAdmin'

export default function DashboardPage() {
    const { language } = useLanguage()
    const { user } = useAuth()
    const { isAdmin, loading: adminLoading } = useAdmin()
    const [stats, setStats] = useState({
        totalListings: 0,
        totalViews: 0,
        totalInquiries: 0,
        conversionRate: '0%'
    })
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        async function fetchStats() {
            if (adminLoading) return
            if (!user) {
                setLoading(false)
                return
            }

            try {
                // Fetch listings and their stats
                let query = supabase
                    .from('listings')
                    .select('views, inquiries')

                // If not admin, filter by user
                if (!isAdmin) {
                    query = query.eq('user_id', user.id)
                }

                const { data: listings, error } = await query

                if (listings) {
                    const totalListings = listings.length
                    const totalViews = listings.reduce((acc, curr) => acc + (curr.views || 0), 0)
                    const totalInquiries = listings.reduce((acc, curr) => acc + (curr.inquiries || 0), 0)
                    const conversionRate = totalViews > 0
                        ? ((totalInquiries / totalViews) * 100).toFixed(1) + '%'
                        : '0.0%'

                    setStats({
                        totalListings,
                        totalViews,
                        totalInquiries,
                        conversionRate
                    })
                }
            } catch (error) {
                console.error('Error fetching dashboard stats:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchStats()

        // Real-time listener for stats updates
        const listingsStatsChannel = supabase.channel('public:listings_stats')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'listings' }, () => {
                fetchStats()
            })
            .subscribe()

        return () => {
            supabase.removeChannel(listingsStatsChannel)
        }
    }, [user, isAdmin, adminLoading])

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.overview.title', language)}</h1>
                    <p className="text-sm text-gray-500">{t('dashboard.overview.lastUpdated', language)}: {t('dashboard.overview.justNow', language)}</p>
                </div>
                <Link
                    href="/dashboard/listings?action=new-listing"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-[#0050e6] text-white rounded-lg font-bold hover:bg-[#003eb3] transition-all shadow-md uppercase tracking-wider text-xs"
                >
                    <Plus size={16} />
                    {t('dashboardListings.insertAdPublish', language) || 'INSEREAZĂ ANUNȚ'}
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title={t('dashboard.stats.totalListings', language)} // Corrected key
                    value={loading ? '...' : stats.totalListings.toString()}
                    change=""
                    isPositive={true}
                    icon={<Users className="w-6 h-6 text-white" />}
                    color="bg-blue-500"
                />
                <StatsCard
                    title={t('dashboard.stats.listingViews', language)}
                    value={loading ? '...' : stats.totalViews.toString()}
                    change=""
                    isPositive={true}
                    icon={<Eye className="w-6 h-6 text-white" />}
                    color="bg-indigo-500"
                />
                <StatsCard
                    title={t('dashboard.stats.inquiries', language)}
                    value={loading ? '...' : stats.totalInquiries.toString()}
                    change=""
                    isPositive={false}
                    icon={<MousePointerClick className="w-6 h-6 text-white" />}
                    color="bg-purple-500"
                />
                <StatsCard
                    title={t('dashboard.stats.conversionRate', language)}
                    value={loading ? '...' : stats.conversionRate}
                    change=""
                    isPositive={true}
                    icon={<TrendingUp className="w-6 h-6 text-white" />}
                    color="bg-emerald-500"
                />
            </div>

            {/* Charts & Activity */}
            {/* Subscription & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <OverviewChart />
                    <RecentActivity />
                </div>
                <div className="space-y-8">
                    {!isAdmin && <SubscriptionStatus />}
                    {/* Add other sidebar/smaller widgets here in future */}
                </div>
            </div>
        </div>
    )
}
