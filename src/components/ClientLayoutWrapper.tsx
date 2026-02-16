'use client'

import dynamic from 'next/dynamic'

const AIChat = dynamic(() => import('@/components/chat/AIChat'), { ssr: false })
const CookieBanner = dynamic(() => import('@/components/ui/CookieBanner'), { ssr: false })

export default function ClientLayoutWrapper() {
    return (
        <>
            <AIChat />
            <CookieBanner />
        </>
    )
}
