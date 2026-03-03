'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function Services() {
    const { language } = useLanguage()

    const services = [
        { titleKey: 'services.title1', descKey: 'services.desc1' },
        { titleKey: 'services.title2', descKey: 'services.desc2' },
        { titleKey: 'services.title3', descKey: 'services.desc3' },
        { titleKey: 'services.title4', descKey: 'services.desc4' },
        { titleKey: 'services.title5', descKey: 'services.desc5' },
        { titleKey: 'services.title6', descKey: 'services.desc6' },
    ]

    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#fafaf8', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="label mb-6 inline-block">
                            {t('services.badge', language)}
                        </span>
                        <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                            {t('services.title', language)}
                        </h2>
                    </motion.div>
                    <motion.div
                        className="lg:col-span-7 lg:pt-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <p style={{ fontSize: '1.125rem', color: '#6b6b68', lineHeight: 1.7, maxWidth: '52ch', margin: 0 }}>
                            {t('services.subtitle', language)}
                        </p>
                    </motion.div>
                </div>

                {/* Services list — numbered rows */}
                <div>
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            className="group flex items-start gap-8 py-7 transition-all"
                            style={{
                                borderBottom: '1px solid #e8e8e4',
                                cursor: 'default',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.paddingLeft = '0.75rem')}
                            onMouseLeave={e => (e.currentTarget.style.paddingLeft = '0')}
                        >
                            {/* Number */}
                            <span
                                className="mono flex-shrink-0 pt-0.5"
                                style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    color: '#6b6b68',
                                    width: '2rem',
                                    transition: 'color 200ms',
                                }}
                            >
                                {String(i + 1).padStart(2, '0')}
                            </span>

                            {/* Title */}
                            <h3
                                style={{
                                    fontSize: '1.125rem',
                                    fontWeight: 600,
                                    letterSpacing: '-0.01em',
                                    color: '#0f0f0e',
                                    flex: '1',
                                    margin: 0,
                                    transition: 'color 200ms',
                                }}
                                className="group-hover:text-[#0050e6]"
                            >
                                {t(service.titleKey, language)}
                            </h3>

                            {/* Description */}
                            <p
                                style={{
                                    fontSize: '0.875rem',
                                    color: '#6b6b68',
                                    lineHeight: 1.65,
                                    flex: '2',
                                    margin: 0,
                                    maxWidth: '48ch',
                                }}
                            >
                                {t(service.descKey, language)}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
