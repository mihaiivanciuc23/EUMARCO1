'use client'

import { useEffect } from 'react'

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Smooth scroll pentru link-uri anchor
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            const anchor = target.closest('a')

            if (anchor?.hash) {
                const targetId = anchor.hash.slice(1)
                const targetElement = document.getElementById(targetId)

                if (targetElement) {
                    e.preventDefault()
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    })
                }
            }
        }

        document.addEventListener('click', handleClick)

        return () => {
            document.removeEventListener('click', handleClick)
        }
    }, [])

    return <>{children}</>
}
