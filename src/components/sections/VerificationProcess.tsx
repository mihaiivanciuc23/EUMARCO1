'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, UserCheck, FileSearch, Building2 } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function VerificationProcess() {
    const { language } = useLanguage()

    const steps = [
        {
            icon: Building2,
            titleKey: 'verification.step1Title',
            descKey: 'verification.step1Desc'
        },
        {
            icon: UserCheck,
            titleKey: 'verification.step2Title',
            descKey: 'verification.step2Desc'
        },
        {
            icon: FileSearch,
            titleKey: 'verification.step3Title',
            descKey: 'verification.step3Desc'
        },
        {
            icon: ShieldCheck,
            titleKey: 'verification.step4Title',
            descKey: 'verification.step4Desc'
        }
    ]

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: 'radial-gradient(#2d1b69 1px, transparent 1px)',
                backgroundSize: '30px 30px'
            }} />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-accent font-bold tracking-widest uppercase mb-4 block text-sm">
                            {t('verification.badge', language)}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-navy-950 mb-8">
                            {t('verification.title1', language)} <br />
                            <span className="text-blue-600">{t('verification.title2', language)}</span>
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            {t('verification.desc', language)}
                        </p>

                        {/* ECBB Badge */}
                        <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow w-fit">
                            <div className="relative w-24 h-24 shrink-0">
                                <img
                                    src="/ecbb-badge.png"
                                    alt="ECBB Accredited Standard"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div>
                                <p className="font-bold text-navy-950 text-xl mb-1">Accredited Standard</p>
                                <p className="text-sm text-gray-500 font-medium">European Corporate Brokerage Board</p>
                            </div>
                        </div>

                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 hover:border-blue-200 transition-colors"
                            >
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                                    <step.icon size={24} />
                                </div>
                                <h3 className="font-bold text-lg text-navy-950 mb-2">
                                    {t(step.titleKey as any, language)}
                                </h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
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
