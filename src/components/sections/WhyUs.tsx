'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

const featureIcons = [
    // Handshake / Trust icon (outline SVG)
    <svg key={0} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2" />
        <path d="M6 8H4a2 2 0 00-2 2v6a2 2 0 002 2h2" />
        <path d="M6 12h12M9 8l3-3m0 0l3 3m-3-3v12" />
    </svg>,
    // Shield check
    <svg key={1} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
    </svg>,
    // Globe
    <svg key={2} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>,
    // Lock
    <svg key={3} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>,
]

export default function WhyUs() {
    const { language } = useLanguage()

    const features = [
        { icon: featureIcons[0], titleKey: 'whyUs.title1', descKey: 'whyUs.desc1' },
        { icon: featureIcons[1], titleKey: 'whyUs.title2', descKey: 'whyUs.desc2' },
        { icon: featureIcons[2], titleKey: 'whyUs.title3', descKey: 'whyUs.desc3' },
        { icon: featureIcons[3], titleKey: 'whyUs.title4', descKey: 'whyUs.desc4' },
    ]

    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                {/* Section header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="label mb-6 inline-block">
                            {t('whyUs.badge', language)}
                        </span>
                        <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                            {t('whyUs.title', language)}
                        </h2>
                    </motion.div>

                    <motion.div
                        className="lg:col-span-7 lg:pt-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <p style={{ fontSize: '1.125rem', color: '#6b6b68', lineHeight: 1.7, maxWidth: '52ch' }}>
                            {t('whyUs.subtitle', language)}
                        </p>
                    </motion.div>
                </div>

                {/* Features grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: '#e8e8e4' }}>
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            className="p-8 group"
                            style={{
                                backgroundColor: '#ffffff',
                                transition: 'background-color 200ms ease-out, transform 200ms ease-out',
                                cursor: 'default',
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLDivElement).style.backgroundColor = '#f4f4f2'
                                    ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLDivElement).style.backgroundColor = '#ffffff'
                                    ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                            }}
                        >
                            <div style={{ color: '#6b6b68', marginBottom: '1.5rem', transition: 'color 200ms' }}
                                className="group-hover:text-[#0050e6]">
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: '#0f0f0e', marginBottom: '0.75rem' }}>
                                {t(feature.titleKey, language)}
                            </h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.65, margin: 0 }}>
                                {t(feature.descKey, language)}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
