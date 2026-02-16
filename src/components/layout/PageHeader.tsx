'use client'

import { motion } from 'framer-motion'

interface PageHeaderProps {
    title: string
    description?: string
    accentText?: string
    className?: string
}

export default function PageHeader({ title, description, accentText, className }: PageHeaderProps) {
    return (
        <section className={`pt-32 pb-12 relative overflow-hidden bg-transparent ${className || ''}`}>
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 lg:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {accentText && (
                        <span className="inline-block px-5 py-2 rounded-xl bg-white text-black text-[10px] font-black tracking-[0.2em] uppercase mb-6 shadow-xl shadow-black/20">
                            {accentText}
                        </span>
                    )}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-lg text-white/90 max-w-2xl leading-relaxed font-medium">
                            {description}
                        </p>
                    )}
                </motion.div>
            </div>
        </section>
    )
}
