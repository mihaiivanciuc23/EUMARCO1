'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, MousePointerClick, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function Process() {
    const { language } = useLanguage()

    const steps = [
        {
            number: "01",
            title: t('process.step1Title', language),
            description: t('process.step1Desc', language),
            tag: t('process.stepTag', language),
            icon: MousePointerClick
        },
        {
            number: "02",
            title: t('process.step2Title', language),
            description: t('process.step2Desc', language),
            tag: t('process.stepTag', language),
            icon: CheckCircle2
        },
        {
            number: "03",
            title: t('process.step3Title', language),
            description: t('process.step3Desc', language),
            tag: t('process.stepTag', language),
            icon: MessageSquare
        }
    ]
    return (
        <section className="py-24 bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-5 py-2 rounded-xl bg-white text-black text-[10px] font-black tracking-[0.2em] uppercase mb-6 shadow-xl">
                        {t('process.badge', language)}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        {t('process.title', language)}
                    </h2>
                    <p className="text-white/80 max-w-2xl mx-auto text-lg">
                        {t('process.subtitle', language)}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-3xl relative group shadow-2xl shadow-blue-900/20 hover:-translate-y-2 transition-all cursor-default"
                        >
                            <div className="text-6xl font-black text-blue-950/5 absolute top-6 right-8 group-hover:text-accent/10 transition-colors">
                                {step.number}
                            </div>
                            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 text-accent group-hover:bg-accent group-hover:text-white transition-all transform group-hover:rotate-6 shadow-sm">
                                <step.icon size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-blue-950 mb-3">{step.title}</h3>
                            <p className="text-blue-900/50 mb-8 leading-relaxed font-medium">{step.description}</p>
                            <span className="inline-block px-4 py-1.5 rounded-full bg-slate-50 text-xs text-accent font-bold border border-slate-100 uppercase tracking-widest">
                                {step.tag}
                            </span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Link
                        href="/packages"
                        className="inline-block bg-accent hover:bg-accent-dark text-white px-10 py-5 rounded-full font-bold shadow-xl shadow-accent/30 transition-all hover:scale-105 active:scale-95"
                    >
                        {t('process.cta', language)}
                    </Link>
                </div>
            </div>
        </section>
    )
}
