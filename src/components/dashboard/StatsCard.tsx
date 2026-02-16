'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

interface StatsCardProps {
    title: string
    value: string
    change: string
    isPositive: boolean
    icon: React.ReactNode
    color: string
}

export default function StatsCard({ title, value, change, isPositive, icon, color }: StatsCardProps) {
    const { language } = useLanguage()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${color}`}>
                    {icon}
                </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
                <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {change}
                </span>
                <span className="text-sm text-gray-400">{t('dashboard.stats.vsLastMonth', language)}</span>
            </div>
        </motion.div>
    )
}
