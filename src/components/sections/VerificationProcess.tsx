'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, UserCheck, FileSearch, Building2 } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function VerificationProcess() {
    const { language } = useLanguage()

    const steps = [
        { icon: Building2, titleKey: 'verification.step1Title', descKey: 'verification.step1Desc' },
        { icon: UserCheck, titleKey: 'verification.step2Title', descKey: 'verification.step2Desc' },
        { icon: FileSearch, titleKey: 'verification.step3Title', descKey: 'verification.step3Desc' },
        { icon: ShieldCheck, titleKey: 'verification.step4Title', descKey: 'verification.step4Desc' },
    ]

    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Left */}
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="label mb-6 inline-block">
                            {t('verification.badge', language)}
                        </span>

                        <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '1.5rem' }}>
                            {t('verification.title1', language)}{' '}
                            <em style={{ fontStyle: 'normal', color: '#0050e6' }}>
                                {t('verification.title2', language)}
                            </em>
                        </h2>

                        <p style={{ color: '#6b6b68', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                            {t('verification.desc', language)}
                        </p>

                        {/* Accreditation image */}
                        <div
                            className="overflow-hidden w-56 max-w-full"
                            style={{
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                                boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                            }}
                        >
                            <img
                                src="/investor-accreditation.jpeg"
                                alt="Investor Accreditation"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </motion.div>

                    {/* Right: step cards */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.07 }}
                                className="card group"
                            >
                                <div
                                    className="mb-5 group-hover:text-[#0050e6] transition-colors duration-200"
                                    style={{ color: '#6b6b68' }}
                                >
                                    <step.icon size={20} strokeWidth={1.5} />
                                </div>
                                <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#0f0f0e', marginBottom: '0.5rem' }}>
                                    {t(step.titleKey as any, language)}
                                </h3>
                                <p style={{ fontSize: '0.8125rem', color: '#6b6b68', lineHeight: 1.65, margin: 0 }}>
                                    {t(step.descKey as any, language)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
