'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, MousePointerClick, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function Process() {
    const { language } = useLanguage()

    const steps = [
        { number: '01', icon: MousePointerClick, titleKey: 'process.step1Title', descKey: 'process.step1Desc' },
        { number: '02', icon: CheckCircle2, titleKey: 'process.step2Title', descKey: 'process.step2Desc' },
        { number: '03', icon: MessageSquare, titleKey: 'process.step3Title', descKey: 'process.step3Desc' },
    ]

    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#f4f4f2', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="label mb-6 inline-block">
                            {t('process.badge', language)}
                        </span>
                        <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                            {t('process.title', language)}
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
                            {t('process.subtitle', language)}
                        </p>
                    </motion.div>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ backgroundColor: '#e8e8e4' }}>
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="p-10 relative group"
                            style={{
                                backgroundColor: '#ffffff',
                                transition: 'background-color 200ms',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fafaf8')}
                            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ffffff')}
                        >
                            {/* Step number — top right watermark */}
                            <span
                                className="mono absolute top-6 right-8 font-semibold text-5xl select-none"
                                style={{ color: '#e8e8e4' }}
                            >
                                {step.number}
                            </span>

                            {/* Icon */}
                            <div className="mb-8 transition-colors duration-200" style={{ color: '#6b6b68' }}>
                                <step.icon size={22} strokeWidth={1.5} />
                            </div>

                            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#0f0f0e', marginBottom: '0.75rem' }}>
                                {t(step.titleKey, language)}
                            </h3>
                            <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.65, margin: 0 }}>
                                {t(step.descKey, language)}
                            </p>

                            {/* Bottom connector line (not last) */}
                            {i < steps.length - 1 && (
                                <div
                                    className="absolute top-1/2 -right-0.5 w-px h-8 hidden md:block"
                                    style={{ backgroundColor: '#e8e8e4' }}
                                />
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mt-12"
                >
                    <Link
                        href="/packages"
                        className="group btn btn-primary inline-flex items-center gap-2"
                    >
                        {t('process.cta', language)}
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
