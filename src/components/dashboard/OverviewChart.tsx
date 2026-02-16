'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

export default function OverviewChart() {
    const { language } = useLanguage()

    // Mock data for the chart
    const data = [40, 65, 45, 80, 55, 90, 75]
    const days = [
        t('dashboard.charts.mon', language),
        t('dashboard.charts.tue', language),
        t('dashboard.charts.wed', language),
        t('dashboard.charts.thu', language),
        t('dashboard.charts.fri', language),
        t('dashboard.charts.sat', language),
        t('dashboard.charts.sun', language)
    ]

    const maxValue = Math.max(...data)

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm col-span-2"
        >
            <h3 className="text-lg font-bold text-gray-900 mb-6">{t('dashboard.charts.weeklyVisitors', language)}</h3>
            <div className="h-64 flex items-end justify-between gap-4">
                {data.map((value, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                        <div className="w-full relative h-full flex items-end bg-gray-50 rounded-lg overflow-hidden">
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(value / maxValue) * 100}%` }}
                                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                                className="w-full bg-blue-600 rounded-t-lg group-hover:bg-blue-700 transition-colors relative"
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded">
                                    {value}
                                </div>
                            </motion.div>
                        </div>
                        <span className="text-xs font-medium text-gray-400">{days[index]}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}
