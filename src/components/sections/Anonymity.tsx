'use client'

import { motion } from 'framer-motion'
import { EyeOff, Lock, FileKey, UserMinus } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function Anonymity() {
    const { language } = useLanguage()

    const features = [
        { icon: EyeOff, titleKey: 'anonymity.feature1Title', descKey: 'anonymity.feature1Desc' },
        { icon: Lock, titleKey: 'anonymity.feature2Title', descKey: 'anonymity.feature2Desc' },
        { icon: FileKey, titleKey: 'anonymity.feature3Title', descKey: 'anonymity.feature3Desc' },
        { icon: UserMinus, titleKey: 'anonymity.feature4Title', descKey: 'anonymity.feature4Desc' },
    ]

    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#0f0f0e' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                {/* Section header — asymmetric */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span
                            className="inline-block mb-6 text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1"
                            style={{
                                border: '1px solid #2a2a28',
                                borderRadius: '4px',
                                color: '#6b6b68',
                            }}
                        >
                            {t('anonymity.badge', language)}
                        </span>
                        <h2 style={{ color: '#fafaf8', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                            {t('anonymity.title', language)}
                        </h2>
                    </motion.div>
                    <motion.div
                        className="lg:col-span-7 lg:pt-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <p style={{ fontSize: '1.125rem', color: '#6b6b68', lineHeight: 1.7, maxWidth: '52ch', margin: 0 }}>
                            {t('anonymity.desc', language)}
                        </p>
                    </motion.div>
                </div>

                {/* Feature grid — dark cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: '#2a2a28' }}>
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.07 }}
                            className="p-8 group"
                            style={{
                                backgroundColor: '#0f0f0e',
                                transition: 'background-color 200ms',
                                cursor: 'default',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1a1a18')}
                            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0f0f0e')}
                        >
                            <div
                                className="mb-6 group-hover:text-[#0050e6] transition-colors duration-200"
                                style={{ color: '#6b6b68' }}
                            >
                                <feature.icon size={22} strokeWidth={1.5} />
                            </div>
                            <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: '#fafaf8', marginBottom: '0.75rem' }}>
                                {t(feature.titleKey as any, language)}
                            </h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.65, margin: 0 }}>
                                {t(feature.descKey as any, language)}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
