'use client'

import { motion } from 'framer-motion'
import { Globe2, Users2, ShieldCheck, LineChart } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function WhyUs() {
    const { language } = useLanguage()

    const features = [
        {
            title: t('whyUs.feature1Title', language),
            description: t('whyUs.feature1Desc', language),
            icon: Globe2
        },
        {
            title: t('whyUs.feature2Title', language),
            description: t('whyUs.feature2Desc', language),
            icon: Users2
        },
        {
            title: t('whyUs.feature3Title', language),
            description: t('whyUs.feature3Desc', language),
            icon: ShieldCheck
        },
        {
            title: t('whyUs.feature4Title', language),
            description: t('whyUs.feature4Desc', language),
            icon: LineChart
        }
    ]
    return (
        <section className="py-24 bg-gradient-to-b from-white via-blue-50/20 to-white relative overflow-hidden">
            {/* Elite Blue Side Glows */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-40 top-0 bottom-0 w-80 bg-blue-600/10 blur-[120px] rounded-full" />
                <div className="absolute -right-40 top-0 bottom-0 w-80 bg-blue-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-5 py-2 rounded-xl bg-white text-black text-[10px] font-black tracking-[0.2em] uppercase mb-8 shadow-xl shadow-black/20">
                            {t('whyUs.badge', language)}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-black mb-8">
                            {t('whyUs.title', language)}
                        </h2>

                        <div className="space-y-6">
                            <p className="text-gray-900 leading-relaxed text-lg font-semibold">
                                <strong className="text-black">{t('whyUs.intro', language)}</strong> {t('whyUs.description1', language)}
                            </p>
                            <p className="text-gray-800 leading-relaxed font-medium">
                                {t('whyUs.description2', language)}
                            </p>
                            <p className="text-gray-800 leading-relaxed font-medium">
                                {t('whyUs.description3', language)}
                            </p>
                            <p className="text-black font-medium italic mt-4">
                                {t('whyUs.tagline', language)}
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {features.map((feature, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-white/10 shadow-xl hover:shadow-accent/5 transition-all hover:-translate-y-1">
                                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-blue-950 font-bold text-xl mb-3">{feature.title}</h3>
                                <p className="text-blue-900/50 text-sm leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
