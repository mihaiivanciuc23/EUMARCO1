'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { CheckCircle2, Wrench, Pin } from 'lucide-react'

const filters = [
    { name: 'News', icon: CheckCircle2, color: 'text-green-400' },
    { name: 'Amendments', icon: Wrench, color: 'text-gray-400' },
    { name: 'Important informations', icon: Pin, color: 'text-red-400' },
]

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-navy-950">
            <PageHeader
                title="News & Updates"
                accentText="Blog"
                description="What&apos;s new at EUMARCO? Updates, changes and important information – short & clear."
            />

            <section className="pb-24 px-6 container mx-auto">
                <div className="flex flex-wrap gap-4 mb-12 -mt-8 relative z-20">
                    {filters.map((filter, i) => (
                        <motion.button
                            key={i}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-3 rounded-full bg-white border border-slate-200 shadow-md flex items-center gap-2 hover:bg-slate-50 transition-colors"
                        >
                            <filter.icon className={filter.color} size={18} />
                            <span className="text-blue-950 font-bold">{filter.name}</span>
                        </motion.button>
                    ))}
                </div>

                <div className="text-center py-24 border border-slate-100 rounded-2xl bg-slate-50">
                    <p className="text-blue-900/40 text-lg font-medium">No posts yet.</p>
                </div>
            </section>
        </div>
    )
}
