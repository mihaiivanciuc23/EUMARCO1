'use client'

import { motion } from 'framer-motion'
import { Mail, PlusCircle } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { useAdmin } from '@/hooks/useAdmin'

const supabase = createClient()

type ActivityItem = {
    id: string
    user: string
    action: string
    time: string
    icon: any
    color: string
    timestamp: Date
}

function timeAgo(date: Date, language: string) {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    const intervals = {
        y: 31536000,
        m: 2592000,
        d: 86400,
        h: 3600,
        min: 60
    };

    let counter;
    if ((counter = Math.floor(seconds / intervals.y)) > 0) return `${counter}${language === 'ro' ? 'a' : 'y'}`;
    if ((counter = Math.floor(seconds / intervals.m)) > 0) return `${counter}m`; // month
    if ((counter = Math.floor(seconds / intervals.d)) > 0) return `${counter}d`;
    if ((counter = Math.floor(seconds / intervals.h)) > 0) return `${counter}h`;
    if ((counter = Math.floor(seconds / intervals.min)) > 0) return `${counter}m`; // min
    return language === 'ro' ? 'acum' : 'now';
}

export default function RecentActivity() {
    const { language } = useLanguage()
    const { user } = useAuth()
    const { isAdmin, loading: adminLoading } = useAdmin()
    const [activities, setActivities] = useState<ActivityItem[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchActivity() {
            if (adminLoading) return
            if (!user) {
                setLoading(false)
                return
            }

            try {
                const combinedActivities: ActivityItem[] = []

                // 1. Fetch Latest Listings
                let listingsQuery = supabase
                    .from('listings')
                    .select('id, title, created_at, user_id, profiles:user_id(full_name, email)')
                    .order('created_at', { ascending: false })
                    .limit(5)

                if (!isAdmin) {
                    listingsQuery = listingsQuery.eq('user_id', user.id)
                }

                const { data: listings } = await listingsQuery

                if (listings) {
                    listings.forEach(l => {
                        const title = typeof l.title === 'string' ? l.title : (l.title as any)?.en
                        combinedActivities.push({
                            id: `listing-${l.id}`,
                            user: isAdmin ? (l.profiles as any)?.full_name || 'User' : 'You',
                            action: isAdmin ? `Created listing: ${title}` : `You created listing: ${title}`,
                            time: '', // calculated later
                            icon: PlusCircle,
                            color: 'bg-blue-100 text-blue-600',
                            timestamp: new Date(l.created_at)
                        })
                    })
                }

                // 2. Fetch Latest Conversations (Inquiries)
                let convQuery = supabase
                    .from('conversations')
                    .select(`
                        id, 
                        created_at, 
                        buyer_id, 
                        seller_id,
                        buyer:profiles!buyer_id(full_name, email),
                        seller:profiles!seller_id(full_name, email),
                        listing:listings(title)
                    `)
                    .order('created_at', { ascending: false })
                    .limit(5)

                if (!isAdmin) {
                    convQuery = convQuery.or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
                }

                const { data: convs } = await convQuery

                if (convs) {
                    convs.forEach(c => {
                        const isBuyer = c.buyer_id === user.id

                        // Safe cast for joined data which might be arrays or objects
                        const buyer = Array.isArray(c.buyer) ? c.buyer[0] : c.buyer
                        const listing = Array.isArray(c.listing) ? c.listing[0] : c.listing

                        const listingTitle = typeof listing?.title === 'string'
                            ? listing.title
                            : (listing?.title as any)?.en || 'Listing'

                        let action = ''
                        let userName = ''

                        if (isAdmin) {
                            // Admin sees "Buyer started chat with Seller"
                            const buyerName = (buyer as any)?.full_name || 'Buyer'
                            action = `Inquiry for: ${listingTitle}`
                            userName = buyerName
                        } else {
                            // User
                            if (isBuyer) {
                                action = `You requested info for: ${listingTitle}`
                                userName = 'You'
                            } else {
                                action = `Inquiry for your listing: ${listingTitle}`
                                userName = (buyer as any)?.full_name || 'Buyer'
                            }
                        }

                        combinedActivities.push({
                            id: `conv-${c.id}`,
                            user: userName,
                            action: action,
                            time: '',
                            icon: Mail,
                            color: 'bg-green-100 text-green-600',
                            timestamp: new Date(c.created_at)
                        })
                    })
                }

                // Sort by date desc
                combinedActivities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

                // Take top 5 and format time
                const formatted = combinedActivities.slice(0, 5).map(a => ({
                    ...a,
                    time: timeAgo(a.timestamp, language)
                }))

                setActivities(formatted)

            } catch (error) {
                console.error('Error fetching activity:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchActivity()

        // Set up real-time subscriptions
        const listingsChannel = supabase.channel('public:listings_activity')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'listings' }, () => {
                fetchActivity()
            })
            .subscribe()

        const conversationsChannel = supabase.channel('public:conversations_activity')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'conversations' }, () => {
                fetchActivity()
            })
            .subscribe()

        let profilesChannel: any = null
        if (isAdmin) {
            profilesChannel = supabase.channel('public:profiles_activity')
                .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'profiles' }, () => {
                    fetchActivity()
                })
                .subscribe()
        }

        return () => {
            supabase.removeChannel(listingsChannel)
            supabase.removeChannel(conversationsChannel)
            if (profilesChannel) {
                supabase.removeChannel(profilesChannel)
            }
        }
    }, [user, isAdmin, adminLoading, language])

    if (loading) {
        return (
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full flex items-center justify-center">
                <div className="animate-pulse flex items-center gap-2 text-gray-400">
                    Loading activity...
                </div>
            </div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
        >
            <h3 className="text-lg font-bold text-gray-900 mb-6">{t('dashboard.activity.title', language)}</h3>
            <div className="space-y-6">
                {activities.length > 0 ? (
                    activities.map((item) => (
                        <div key={item.id} className="flex items-start gap-4">
                            <div className={`p-2 rounded-full ${item.color} flex-shrink-0`}>
                                <item.icon size={16} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900">{item.action}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    <span className="font-medium text-gray-700">{item.user}</span> • {item.time}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-400 py-4 text-sm">
                        No recent activity.
                    </div>
                )}
            </div>
        </motion.div>
    )
}
