'use client'

import { motion } from 'framer-motion'

interface PageHeaderProps {
    title: string
    description?: string
    accentText?: string
    className?: string
    children?: React.ReactNode
}

export default function PageHeader({ title, description, accentText, className, children }: PageHeaderProps) {
    return (
        <section
            className={`pt-40 pb-16 ${className || ''}`}
            style={{ backgroundColor: '#fafaf8', borderBottom: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="flex-1"
                    >
                        {accentText && (
                            <span className="label mb-6 inline-block">
                                {accentText}
                            </span>
                        )}
                        <h1
                            style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                fontWeight: 700,
                                letterSpacing: '-0.03em',
                                lineHeight: 1.05,
                                color: '#0f0f0e',
                                marginBottom: '1rem',
                            }}
                        >
                            {title}
                        </h1>
                        {description && (
                            <p style={{ color: '#6b6b68', fontSize: '1.125rem', maxWidth: '56ch', lineHeight: 1.65 }}>
                                {description}
                            </p>
                        )}
                    </motion.div>

                    {children && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="lg:mb-2"
                        >
                            {children}
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    )
}
