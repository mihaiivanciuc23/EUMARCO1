'use client'

import { motion } from 'framer-motion'
import AnimatedNumber from '@/components/ui/AnimatedNumber'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

const stats = [
    { value: 500, suffix: '+', labelKey: 'trust.stat1' },
    { value: 7, suffix: '', labelKey: 'trust.stat2' },
    { value: 98, suffix: '%', labelKey: 'trust.stat3' },
    { value: 50, prefix: '+', suffix: ' M', labelKey: 'trust.stat4' },
]

export default function Trust() {
    const { language } = useLanguage()

    return (
        <section style={{ backgroundColor: '#f4f4f2', borderTop: '1px solid #e8e8e4', borderBottom: '1px solid #e8e8e4' }}>
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="grid grid-cols-2 md:grid-cols-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="py-12 px-8 flex flex-col gap-2"
                            style={{
                                borderRight: i < stats.length - 1 ? '1px solid #e8e8e4' : 'none',
                            }}
                        >
                            <div
                                style={{
                                    fontSize: 'clamp(2.5rem, 4vw, 4rem)',
                                    fontWeight: 600,
                                    letterSpacing: '-0.03em',
                                    lineHeight: 1,
                                    color: '#0f0f0e',
                                }}
                            >
                                <AnimatedNumber
                                    value={stat.value}
                                    prefix={stat.prefix}
                                    suffix={stat.suffix}
                                    duration={1400}
                                />
                            </div>
                            <div
                                style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    color: '#6b6b68',
                                }}
                            >
                                {t(stat.labelKey, language)}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
