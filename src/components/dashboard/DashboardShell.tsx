'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import Sidebar from '@/components/dashboard/Sidebar'
import { Loader2 } from 'lucide-react'

export default function DashboardShell({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, loading } = useAuth()
    const router = useRouter()
    const [isClient, setIsClient] = useState(false)
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    // Auth check temporarily disabled as per previous request
    // useEffect(() => {
    //     if (!loading && !user) {
    //         router.push('/login')
    //     }
    // }, [user, loading, router])

    // if (!isClient || loading) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center bg-gray-50">
    //             <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
    //         </div>
    //     )
    // }

    // if (!user) {
    //     return null
    // }

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar
                isCollapsed={isSidebarCollapsed}
                toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
            <main
                className={`min-h-screen transition-all duration-300 ${isSidebarCollapsed ? 'pl-20' : 'pl-64'
                    }`}
            >
                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}
