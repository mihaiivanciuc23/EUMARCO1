'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function DashboardMessagesRedirect() {
    const router = useRouter()
    const searchParams = useSearchParams()

    useEffect(() => {
        const id = searchParams.get('id')
        router.push(id ? `/messages?id=${id}` : '/messages')
    }, [router, searchParams])

    return null
}
