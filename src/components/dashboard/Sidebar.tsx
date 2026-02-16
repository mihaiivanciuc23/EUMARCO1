'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, List, Settings, LogOut, PieChart, ChevronLeft, ChevronRight, User, MessageSquare } from 'lucide-react'
import { useAuth } from '@/components/AuthProvider'
import Logo from '@/components/ui/Logo'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

import { useAdmin } from '@/hooks/useAdmin'

interface SidebarProps {
    isCollapsed: boolean
    toggleSidebar: () => void
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
    const pathname = usePathname()
    const { logout } = useAuth()
    const { language } = useLanguage()
    const { isAdmin } = useAdmin()

    const menuItems = [
        { icon: LayoutDashboard, label: t('dashboard.menu.overview', language), href: '/dashboard' },
        { icon: List, label: t('dashboard.menu.listings', language), href: '/dashboard/listings' },
        { icon: PieChart, label: t('dashboard.menu.analytics', language), href: '/dashboard/analytics', adminOnly: true },
        { icon: Settings, label: t('dashboard.menu.settings', language), href: '/dashboard/settings' },
        { icon: MessageSquare, label: t('nav.review', language) || 'Reviews', href: '/dashboard/reviews' },
        { icon: User, label: t('dashboard.menu.users', language), href: '/dashboard/users', adminOnly: true },
    ].filter(item => !item.adminOnly || isAdmin)

    return (
        <aside
            className={`bg-white border-r border-gray-100 h-screen fixed left-0 top-0 flex flex-col z-40 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'
                }`}
        >
            <div className="p-6 border-b border-gray-100 flex items-center justify-center h-24 relative">
                <Link href="/" className="overflow-hidden whitespace-nowrap">
                    {isCollapsed ? (
                        <span className="text-2xl font-bold text-blue-600">E</span>
                    ) : (
                        <Logo />
                    )}
                </Link>

                {/* Toggle Button */}
                <button
                    onClick={toggleSidebar}
                    className="absolute left-4 top-18 bg-white border border-gray-200 rounded-full p-1.5 shadow-lg hover:bg-gray-50 text-gray-600 z-50 flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                    style={{ top: '50%' }}
                >
                    {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto overflow-x-hidden">
                {!isCollapsed && (
                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 mt-2 transition-opacity duration-300">
                        {t('dashboard.menu.menuLabel', language)}
                    </p>
                )}

                {menuItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${isActive
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                } ${isCollapsed ? 'justify-center' : ''}`}
                            title={isCollapsed ? item.label : ''}
                        >
                            <item.icon size={20} className="flex-shrink-0" />
                            {!isCollapsed && (
                                <span className="whitespace-nowrap overflow-hidden transition-all duration-300">
                                    {item.label}
                                </span>
                            )}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <button
                    onClick={() => logout()}
                    className={`flex items-center gap-3 px-4 py-3 w-full rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors text-sm font-medium ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? t('dashboard.menu.logout', language) : ''}
                >
                    <LogOut size={20} className="flex-shrink-0" />
                    {!isCollapsed && <span className="whitespace-nowrap">{t('dashboard.menu.logout', language)}</span>}
                </button>
            </div>
        </aside>
    )
}
