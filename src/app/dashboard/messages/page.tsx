'use client'

import { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function MessagesRedirectContent() {
    const router = useRouter()
    const searchParams = useSearchParams()

    useEffect(() => {
        const id = searchParams.get('id')
        router.push(id ? `/messages?id=${id}` : '/messages')
    }, [router, searchParams])

    return null
}

export default function DashboardMessagesRedirect() {
    return (
        <Suspense fallback={null}>
            <MessagesRedirectContent />
        </Suspense>
    )
}
