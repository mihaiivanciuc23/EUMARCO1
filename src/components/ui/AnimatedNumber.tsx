'use client'

import { useEffect, useRef, useState } from 'react'

interface AnimatedNumberProps {
    value: number
    suffix?: string
    prefix?: string
    duration?: number
}

export default function AnimatedNumber({ value, suffix = '', prefix = '', duration = 1600 }: AnimatedNumberProps) {
    const [display, setDisplay] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const hasRun = useRef(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasRun.current) {
                    hasRun.current = true
                    const start = performance.now()

                    const step = (now: number) => {
                        const elapsed = now - start
                        const progress = Math.min(elapsed / duration, 1)
                        // Ease out expo
                        const eased = 1 - Math.pow(2, -10 * progress)
                        setDisplay(Math.round(eased * value))
                        if (progress < 1) requestAnimationFrame(step)
                    }

                    requestAnimationFrame(step)
                    observer.disconnect()
                }
            },
            { threshold: 0.5 }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [value, duration])

    return (
        <span ref={ref} className="mono">
            {prefix}{display.toLocaleString()}{suffix}
        </span>
    )
}
