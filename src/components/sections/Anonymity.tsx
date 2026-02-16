'use client'

import { motion } from 'framer-motion'
import { EyeOff, Lock, FileKey, UserMinus } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function Anonymity() {
    const { language } = useLanguage()

    const features = [
        {
            icon: EyeOff,
            titleKey: 'anonymity.feature1Title',
            descKey: 'anonymity.feature1Desc'
        },
        {
            icon: Lock,
            titleKey: 'anonymity.feature2Title',
            descKey: 'anonymity.feature2Desc'
        },
        {
            icon: FileKey,
            titleKey: 'anonymity.feature3Title',
            descKey: 'anonymity.feature3Desc'
        },
        {
            icon: UserMinus,
            titleKey: 'anonymity.feature4Title',
            descKey: 'anonymity.feature4Desc'
        }
    ]

    return (
        <section className="py-24 bg-navy-950 relative overflow-hidden">
            {/* Dark textured background */}
            <div className="absolute inset-0 bg-[#0f172a] opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-accent font-bold tracking-widest uppercase mb-4 block text-sm">
                        {t('anonymity.badge', language)}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        {t('anonymity.title', language)}
                    </h2>
                    <p className="text-blue-100/60 text-lg leading-relaxed">
                        {t('anonymity.desc', language)}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group"
                        >
                            <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">
                                {t(feature.titleKey as any, language)}
                            </h3>
                            <p className="text-blue-100/50 leading-relaxed text-sm">
                                {t(feature.descKey as any, language)}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
