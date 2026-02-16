'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, 'children'> {
    children: ReactNode
    className?: string
    variant?: 'default' | 'strong' | 'premium'
    glow?: boolean
    glowColor?: 'indigo' | 'purple' | 'cyan' | 'pink'
}

export default function GlassCard({
    children,
    className = '',
    variant = 'default',
    glow = false,
    glowColor = 'indigo',
    ...motionProps
}: GlassCardProps) {
    const baseClasses = 'relative rounded-[32px] overflow-hidden'

    const variantClasses = {
        default: 'backdrop-blur-xl bg-white/5 border border-white/10',
        strong: 'backdrop-blur-2xl bg-white/10 border border-white/20',
        premium: 'backdrop-blur-3xl bg-white/15 border border-white/30'
    }

    const glowClasses = {
        indigo: 'shadow-[0_0_80px_-10px_rgba(79,70,229,0.6)]',
        purple: 'shadow-[0_0_80px_-10px_rgba(139,92,246,0.6)]',
        cyan: 'shadow-[0_0_80px_-10px_rgba(6,182,212,0.6)]',
        pink: 'shadow-[0_0_80px_-10px_rgba(236,72,153,0.6)]'
    }

    return (
        <motion.div
            className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${glow ? glowClasses[glowColor] : 'shadow-2xl shadow-black/10'}
        ${className}
      `}
            whileHover={{
                scale: 1.02,
                transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }
            }}
            {...motionProps}
        >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-500/5 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>

            {/* Hover glow effect */}
            {glow && (
                <div className={`absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[32px] opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500 pointer-events-none`} />
            )}
        </motion.div>
    )
}
