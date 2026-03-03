'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Shield, Lock, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import AnimatedNumber from '@/components/ui/AnimatedNumber'

export default function InfoPage() {
    const { language } = useLanguage()
    const [openFaq, setOpenFaq] = useState<number | null>(null)

    const steps = [
        { num: '01', title: t('info.step1Title', language), desc: t('info.step1Desc', language) },
        { num: '02', title: t('info.step2Title', language), desc: t('info.step2Desc', language) },
        { num: '03', title: t('info.step3Title', language), desc: t('info.step3Desc', language) },
        { num: '04', title: t('info.step4Title', language), desc: t('info.step4Desc', language) },
        { num: '05', title: t('info.step5Title', language), desc: t('info.step5Desc', language) },
    ]

    const faqs = [
        t('info.faq1', language),
        t('info.faq2', language),
        t('info.faq3', language),
        t('info.faq4', language),
        t('info.faq5', language),
        t('info.faq6', language),
    ]

    const stats = [
        { value: 500, suffix: '+', label: t('info.statLabel1', language) },
        { value: 7, suffix: '+', label: t('info.statLabel2', language) },
        { value: 30, suffix: 'M€+', label: t('info.statLabel3', language) },
        { value: 94, suffix: '%', label: t('info.statLabel4', language) },
    ]

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('info.title', language)}
                accentText={t('info.badge', language)}
                description={t('info.description', language)}
            />

            <section className="py-20 px-6">
                <div className="container mx-auto space-y-20" style={{ maxWidth: '1320px' }}>

                    {/* About + Why — 2-col */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* About */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                                padding: '2.5rem',
                            }}
                        >
                            <span className="label mb-5 inline-block">{t('info.aboutBadge', language)}</span>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#0f0f0e', marginBottom: '1.5rem' }}>
                                {t('info.aboutTitle', language)}
                            </h2>
                            <div className="space-y-4" style={{ color: '#6b6b68', lineHeight: 1.7, fontSize: '0.9375rem' }}>
                                <p>{t('info.aboutP1', language)}</p>
                                <p>{t('info.aboutP2', language)}</p>
                                <p>{t('info.aboutP3', language)}</p>
                            </div>
                        </motion.div>

                        {/* Why */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            style={{
                                backgroundColor: '#fafaf8',
                                border: '1px solid #e8e8e4',
                                borderLeft: '3px solid #0050e6',
                                borderRadius: '6px',
                                padding: '2.5rem',
                            }}
                        >
                            <span className="label mb-5 inline-block">{t('info.whyTitle', language)}</span>
                            <ul className="space-y-3.5">
                                {[
                                    t('info.whyFeature1', language),
                                    t('info.whyFeature2', language),
                                    t('info.whyFeature3', language),
                                    t('info.whyFeature4', language),
                                    t('info.whyFeature5', language),
                                    t('info.whyFeature6', language),
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <div
                                            className="mt-0.5 flex-shrink-0 w-4 h-4 flex items-center justify-center"
                                            style={{ border: '1.5px solid #1a8a5a', borderRadius: '2px' }}
                                        >
                                            <Check size={9} style={{ color: '#1a8a5a' }} />
                                        </div>
                                        <span style={{ fontSize: '0.9375rem', color: '#0f0f0e', fontWeight: 500, lineHeight: 1.5 }}>
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* How it works — numbered steps */}
                    <div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                            <motion.div
                                className="lg:col-span-5"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4 }}
                            >
                                <span className="label mb-5 inline-block">{t('info.howItWorksTitle', language)}</span>
                            </motion.div>
                        </div>

                        <div>
                            {steps.map((step, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.06, duration: 0.4 }}
                                    className="group flex items-start gap-6 py-6 transition-all"
                                    style={{
                                        borderBottom: '1px solid #e8e8e4',
                                        transition: 'padding-left 200ms ease-out',
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.paddingLeft = '0.75rem')}
                                    onMouseLeave={e => (e.currentTarget.style.paddingLeft = '0')}
                                >
                                    <span className="mono flex-shrink-0 pt-0.5" style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#6b6b68', letterSpacing: '0.08em', width: '2rem' }}>
                                        {step.num}
                                    </span>
                                    <div>
                                        <h4
                                            style={{ fontSize: '1rem', fontWeight: 600, color: '#0f0f0e', marginBottom: '0.375rem', transition: 'color 200ms' }}
                                            className="group-hover:text-[#0050e6]"
                                        >
                                            {step.title}
                                        </h4>
                                        <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.65, margin: 0 }}>
                                            {step.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Security — dark section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        style={{
                            backgroundColor: '#0f0f0e',
                            borderRadius: '6px',
                            padding: '2.5rem',
                        }}
                    >
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fafaf8', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>
                            {t('info.securityTitle', language)}
                        </h2>
                        <p style={{ color: '#6b6b68', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '52ch' }}>
                            {t('info.securityDesc', language)}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { icon: Lock, title: t('info.sslTitle', language), desc: t('info.sslDesc', language) },
                                { icon: Shield, title: t('info.gdprTitle', language), desc: t('info.gdprDesc', language) },
                            ].map(({ icon: Icon, title, desc }, i) => (
                                <div key={i} className="flex gap-4">
                                    <div
                                        className="flex-shrink-0 w-10 h-10 flex items-center justify-center"
                                        style={{ backgroundColor: '#1a1a18', borderRadius: '4px', border: '1px solid #2a2a28' }}
                                    >
                                        <Icon size={18} strokeWidth={1.5} style={{ color: '#6b6b68' }} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontWeight: 600, color: '#fafaf8', marginBottom: '0.25rem', fontSize: '0.9375rem' }}>{title}</h4>
                                        <p style={{ fontSize: '0.8125rem', color: '#6b6b68', lineHeight: 1.65 }}>{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats strip */}
                    <div style={{ backgroundColor: '#f4f4f2', border: '1px solid #e8e8e4', borderRadius: '6px', overflow: 'hidden' }}>
                        <div className="grid grid-cols-2 md:grid-cols-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.07 }}
                                    className="py-10 px-8 flex flex-col gap-2"
                                    style={{ borderRight: i < stats.length - 1 ? '1px solid #e8e8e4' : 'none' }}
                                >
                                    <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1, color: '#0f0f0e' }}>
                                        <AnimatedNumber value={stat.value} suffix={stat.suffix} duration={1200} />
                                    </div>
                                    <div style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6b6b68' }}>
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* FAQ */}
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <span className="label mb-4 inline-block">{t('info.faqTitle', language)}</span>
                        </div>
                        <div>
                            {faqs.map((q, i) => (
                                <div
                                    key={i}
                                    style={{ borderBottom: '1px solid #e8e8e4' }}
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between py-5 text-left transition-colors group"
                                    >
                                        <span
                                            style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#0f0f0e', paddingRight: '1rem' }}
                                            className="group-hover:text-[#0050e6] transition-colors duration-200"
                                        >
                                            {q}
                                        </span>
                                        <ChevronDown
                                            size={18}
                                            style={{
                                                color: '#6b6b68',
                                                flexShrink: 0,
                                                transition: 'transform 200ms ease-out',
                                                transform: openFaq === i ? 'rotate(-180deg)' : 'rotate(0)',
                                            }}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.7, paddingBottom: '1.25rem' }}>
                                                    {t(`info.faq${i + 1}Ans` as any, language)}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>

                        {/* Contact CTA */}
                        <div
                            className="mt-12 text-center p-10"
                            style={{ backgroundColor: '#f4f4f2', border: '1px solid #e8e8e4', borderRadius: '6px' }}
                        >
                            <p style={{ color: '#6b6b68', marginBottom: '1.5rem', fontSize: '0.9375rem' }}>
                                {t('info.contactQuestion', language)}
                            </p>
                            <Link href="/contact" className="group btn btn-primary inline-flex items-center gap-2">
                                {t('info.contactBtn', language)}
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
