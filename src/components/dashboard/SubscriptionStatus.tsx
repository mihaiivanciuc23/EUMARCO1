'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Calendar, Crown, Clock, AlertCircle, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Subscription {
    id: string
    package_id: string
    status: 'active' | 'expired' | 'cancelled'
    end_date: string
    start_date: string
    has_seller_addon: boolean
}

export default function SubscriptionStatus() {
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        async function fetchSubscriptions() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            const { data, error } = await supabase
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
    }, [supabase])

    if (loading) {
        return (
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 animate-pulse h-64 flex flex-col justify-center">
                <div className="h-4 bg-gray-200 rounded-full w-1/4 mb-6"></div>
                <div className="h-10 bg-gray-200 rounded-2xl w-3/4 mb-6"></div>
                <div className="h-3 bg-gray-200 rounded-full w-full"></div>
            </div>
        )
    }

    if (subscriptions.length === 0) {
        return (
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-xl transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 group-hover:bg-blue-50 transition-colors" />
                <div className="relative z-10">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 mb-6 group-hover:scale-110 transition-transform duration-500">
                        <Crown size={32} />
                    </div>
                    <h3 className="text-2xl font-black text-navy-950 mb-3 tracking-tight">Level Up Your Strategy</h3>
                    <p className="text-gray-500 mb-8 font-medium max-w-xs">Access premium data, direct contact, and priority listings instantly.</p>
                    <Link
                        href="/packages"
                        className="inline-flex items-center gap-2 bg-gradient-to-br from-navy-950 to-blue-900 text-white font-black py-4 px-8 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-navy-950/20"
                    >
                        Explore Packages
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {subscriptions.map((sub) => {
                const totalDuration = new Date(sub.end_date).getTime() - new Date(sub.start_date).getTime()
                const elapsed = Date.now() - new Date(sub.start_date).getTime()
                const progress = Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100)

                const daysLeft = Math.ceil((new Date(sub.end_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                const packageName = sub.package_id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
                const isUrgent = daysLeft < 5
                const isSeller = sub.package_id.toLowerCase().includes('seller')
                const isBuyer = sub.package_id.toLowerCase().includes('buyer')

                return (
                    <div key={sub.id} className="bg-gradient-to-br from-[#0a192f] via-[#112240] to-[#1a365d] p-8 rounded-[2.5rem] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden text-white border border-white/5 group">
                        {/* Premium Glass Effect */}
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none group-hover:bg-blue-500/20 transition-all duration-700" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-8">
                                <div className="flex items-center gap-5">
                                    <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-blue-400 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                        <Crown size={32} />
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                            <span className={`text-[10px] font-black tracking-[0.2em] px-2.5 py-1 rounded-full ${isBuyer ? 'bg-blue-500/20 text-blue-300' : 'bg-amber-500/20 text-amber-300'
                                                }`}>
                                                {isSeller ? 'SELLER ACCESS' : isBuyer ? 'BUYER ACCESS' : 'PREMIUM ROLE'}
                                            </span>
                                            {sub.has_seller_addon && (
                                                <span className="text-[10px] font-black tracking-[0.2em] px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                                    + SELLER ADDON
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-black tracking-tight">{packageName}</h3>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="px-4 py-1.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-black rounded-full border border-emerald-500/30 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        ACTIVE
                                    </span>
                                </div>
                            </div>

                            {/* Timeline Details */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="space-y-1">
                                    <span className="text-[10px] text-white/30 font-black tracking-widest uppercase">Started</span>
                                    <div className="flex items-center gap-2 text-sm font-bold text-white/80">
                                        <Calendar size={14} className="text-blue-400" />
                                        {new Date(sub.start_date).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="space-y-1 text-right">
                                    <span className="text-[10px] text-white/30 font-black tracking-widest uppercase">Expires</span>
                                    <div className="flex items-center gap-2 text-sm font-bold text-white/80 justify-end">
                                        <Clock size={14} className="text-blue-400" />
                                        {new Date(sub.end_date).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>

                            {/* Progress Visualizer */}
                            <div className="space-y-3">
                                <div className="flex justify-between text-[11px] font-black uppercase tracking-tighter">
                                    <span className="text-white/40">Real-time Progress</span>
                                    <span className={isUrgent ? 'text-red-400 animate-pulse' : 'text-blue-400'}>
                                        {daysLeft} days remaining
                                    </span>
                                </div>
                                <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                                    <div className="absolute inset-0 bg-blue-500/5" />
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className={`h-full relative ${isUrgent
                                            ? 'bg-gradient-to-r from-red-500 to-orange-500'
                                            : 'bg-gradient-to-r from-blue-600 to-indigo-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                                            }`}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}

            <Link
                href="/packages"
                className="group flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-gray-100 hover:border-blue-500/30 rounded-[2.5rem] transition-all duration-300 hover:bg-blue-50/30"
            >
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors duration-500">
                    <Plus size={24} />
                </div>
                <span className="text-sm font-black uppercase tracking-[0.1em] text-gray-400 group-hover:text-blue-600 transition-colors">
                    Add Secondary Role
                </span>
            </Link>
        </div>
    )
}
