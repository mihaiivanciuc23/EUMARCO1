'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Check, TrendingUp, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

export default function OffersPage() {
    const { language } = useLanguage()

    const offers = [
        {
            title: t('offers.offer1Title', language),
            description: t('offers.offer1Desc', language),
            icon: TrendingUp,
            features: [
                t('offers.offer1Feature1', language),
                t('offers.offer1Feature2', language),
                t('offers.offer1Feature3', language),
                t('offers.offer1Feature4', language)
            ]
        },
        {
            title: t('offers.offer2Title', language),
            description: t('offers.offer2Desc', language),
            icon: Users,
            features: [
                t('offers.offer2Feature1', language),
                t('offers.offer2Feature2', language),
                t('offers.offer2Feature3', language),
                t('offers.offer2Feature4', language)
            ]
        },
        {
            title: t('offers.offer3Title', language),
            description: t('offers.offer3Desc', language),
            icon: Target,
            features: [
                t('offers.offer3Feature1', language),
                t('offers.offer3Feature2', language),
                t('offers.offer3Feature3', language),
                t('offers.offer3Feature4', language)
            ]
        }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a1442] via-[#2d1b69] to-[#4a5fd9] relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/3 -left-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        y: [0, 50, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/3 -right-1/4 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        y: [0, -50, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <PageHeader
                title={t('offers.title', language)}
                accentText={t('offers.badge', language)}
                description={t('offers.description', language)}
            />

            <section className="pb-24 px-6 container mx-auto relative z-10">
                {/* Feature Pills */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 -mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl flex items-center gap-4 shadow-2xl border border-white/20"
                    >
                        <Check className="text-green-400" size={24} />
                        <span className="text-white font-bold">{t('offers.pill1', language)}</span>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl flex items-center gap-4 shadow-2xl border border-white/20"
                    >
                        <Check className="text-green-400" size={24} />
                        <span className="text-white font-bold">{t('offers.pill2', language)}</span>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl flex items-center gap-4 shadow-2xl border border-white/20"
                    >
                        <Check className="text-green-400" size={24} />
                        <span className="text-white font-bold">{t('offers.pill3', language)}</span>
                    </motion.div>
                </div>

                {/* Offers Grid */}
                <div className="space-y-8">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-12 md:flex items-center gap-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] group hover:border-white/20 transition-all"
                        >
                            {/* Icon */}
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center mb-6 md:mb-0 flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform">
                                <offer.icon className="text-white" size={40} />
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <h3 className="text-3xl font-black text-white mb-3">{offer.title}</h3>
                                <p className="text-white/70 mb-6 text-lg">{offer.description}</p>
                                <ul className="space-y-3">
                                    {offer.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-white/80">
                                            <Check className="text-cyan-400 flex-shrink-0 mt-0.5" size={20} />
                                            <span className="font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <div className="mt-6 md:mt-0 flex-shrink-0">
                                <Link
                                    href="/contact"
                                    className="flex items-center gap-2 text-cyan-400 font-bold group-hover:text-cyan-300 transition-colors text-lg"
                                >
                                    {t('offers.learnMore', language)} <ChevronRight size={20} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <Link
                        href="/contact"
                        className="inline-block px-12 py-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black text-lg shadow-2xl hover:scale-105 transition-all"
                    >
                        {t('offers.requestConsultation', language)}
                    </Link>
                </motion.div>
            </section>
        </div>
    )
}
