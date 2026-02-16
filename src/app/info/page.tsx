'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Check, Shield, Lock, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

export default function InfoPage() {
    const { language } = useLanguage()
    const [openFaq, setOpenFaq] = useState<number | null>(null)

    const steps = [
        { num: 1, title: t('info.step1Title', language), desc: t('info.step1Desc', language) },
        { num: 2, title: t('info.step2Title', language), desc: t('info.step2Desc', language) },
        { num: 3, title: t('info.step3Title', language), desc: t('info.step3Desc', language) },
        { num: 4, title: t('info.step4Title', language), desc: t('info.step4Desc', language) },
        { num: 5, title: t('info.step5Title', language), desc: t('info.step5Desc', language) },
    ]

    const faqs = [
        t('info.faq1', language),
        t('info.faq2', language),
        t('info.faq3', language),
        t('info.faq4', language),
        t('info.faq5', language),
        t('info.faq6', language)
    ]

    return (
        <div className="min-h-screen bg-navy-950">
            <PageHeader
                title={t('info.title', language)}
                accentText={t('info.badge', language)}
                description={t('info.description', language)}
            />

            <section className="pb-24 px-6 container mx-auto space-y-24">

                {/* About */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center -mt-12 relative z-20">
                    <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                        <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">{t('info.aboutBadge', language)}</span>
                        <h2 className="text-3xl font-bold text-blue-950 mb-6">{t('info.aboutTitle', language)}</h2>
                        <div className="space-y-4 text-blue-900/60 leading-relaxed">
                            <p>{t('info.aboutP1', language)}</p>
                            <p>{t('info.aboutP2', language)}</p>
                            <p>{t('info.aboutP3', language)}</p>
                        </div>
                    </div>
                    <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 border-l-8 border-l-accent">
                        <h3 className="text-xl font-bold text-blue-950 mb-6">{t('info.whyTitle', language)}</h3>
                        <ul className="space-y-4">
                            {[
                                t('info.whyFeature1', language),
                                t('info.whyFeature2', language),
                                t('info.whyFeature3', language),
                                t('info.whyFeature4', language),
                                t('info.whyFeature5', language),
                                t('info.whyFeature6', language)
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-blue-900/70 font-medium">
                                    <Check className="text-accent" size={18} /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* How it works */}
                <div>
                    <h2 className="text-3xl font-bold text-blue-950 mb-12 text-center">{t('info.howItWorksTitle', language)}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {steps.map((step, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl relative border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                                <div className="text-4xl font-extrabold text-blue-900/5 absolute top-4 right-4">{step.num}</div>
                                <h4 className="text-blue-950 font-bold mb-2 pt-2">{step.title}</h4>
                                <p className="text-blue-900/50 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Security */}
                <div className="bg-blue-900 p-8 md:p-12 rounded-3xl text-white shadow-2xl shadow-blue-900/20">
                    <h2 className="text-3xl font-bold mb-8">{t('info.securityTitle', language)}</h2>
                    <p className="text-blue-100 mb-8 max-w-2xl">{t('info.securityDesc', language)}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                                <Lock className="text-white" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg mb-1">{t('info.sslTitle', language)}</h4>
                                <p className="text-blue-100/70 text-sm">{t('info.sslDesc', language)}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                                <Shield className="text-white" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg mb-1">{t('info.gdprTitle', language)}</h4>
                                <p className="text-blue-100/70 text-sm">{t('info.gdprDesc', language)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center py-16 bg-gradient-to-br from-white/10 to-transparent rounded-3xl border border-white/5 shadow-2xl backdrop-blur-sm">
                    {[
                        { val: "500+", label: t('info.statLabel1', language) },
                        { val: "7+", label: t('info.statLabel2', language) },
                        { val: "€30M+", label: t('info.statLabel3', language) },
                        { val: "94%", label: t('info.statLabel4', language) },
                    ].map((stat, i) => (
                        <div key={i} className="p-4">
                            <div className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200 mb-2 drop-shadow-2xl">{stat.val}</div>
                            <div className="text-blue-200 font-bold uppercase tracking-widest text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* FAQ */}
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-blue-950 mb-8 text-center">{t('info.faqTitle', language)}</h2>
                    <div className="space-y-4">
                        {faqs.map((q, i) => (
                            <div key={i} className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:border-accent/20 transition-all">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 text-left text-blue-950 font-bold hover:bg-slate-50 transition-colors"
                                >
                                    {q}
                                    {openFaq === i ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-blue-900/30" />}
                                </button>
                                {openFaq === i && (
                                    <div className="p-6 pt-0 text-blue-900/60 text-sm border-t border-slate-50 leading-relaxed">
                                        {t(`info.faq${i + 1}Ans` as any, language)}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-16 p-10 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-blue-900/60 font-medium mb-6">{t('info.contactQuestion', language)}</p>
                        <Link
                            href="/contact"
                            className="inline-block px-10 py-4 rounded-full bg-accent text-white font-bold hover:bg-accent-dark transition-all shadow-lg shadow-accent/20 active:scale-95"
                        >
                            {t('info.contactBtn', language)}
                        </Link>
                    </div>
                </div>

            </section>
        </div>
    )
}
