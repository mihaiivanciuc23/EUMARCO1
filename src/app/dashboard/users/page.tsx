'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Search, User, Mail, Shield, Calendar, Crown, Clock, Trash2, Loader2 } from 'lucide-react'
import { PACKAGE_DURATIONS } from '@/lib/mollie'
import { TableRowSkeleton } from '@/components/ui/Skeleton'

// Profile type matching the Supabase table we created
import { useAdmin } from '@/hooks/useAdmin'
import { useRouter } from 'next/navigation'

// Profile type matching the Supabase table we created
interface Profile {
    id: string
    email: string
    full_name: string
    role: string
    created_at: string
}

interface Subscription {
    id: string
    user_id: string
    package_id: string
    status: 'active' | 'expired' | 'cancelled'
    end_date: string
    start_date: string
    has_seller_addon?: boolean
}

type UserWithSubscription = Profile & { subscription?: Subscription }

export default function UsersPage() {
    const { isAdmin, loading: adminLoading } = useAdmin()
    const router = useRouter()
    const [users, setUsers] = useState<UserWithSubscription[]>([])
    const [loading, setLoading] = useState(true)
    const [deletingId, setDeletingId] = useState<string | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [error, setError] = useState<string | null>(null)
    const supabase = createClient()

    useEffect(() => {
        if (!adminLoading && !isAdmin) {
            router.push('/dashboard')
        }
    }, [isAdmin, adminLoading, router])

    useEffect(() => {
        if (isAdmin) {
            fetchUsersAndSubscriptions()

            // Set up real-time subscriptions
            const profilesChannel = supabase.channel('public:profiles')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => {
                    fetchUsersAndSubscriptions()
                })
                .subscribe()

            const subscriptionsChannel = supabase.channel('public:subscriptions')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'subscriptions' }, () => {
                    fetchUsersAndSubscriptions()
                })
                .subscribe()

            return () => {
                supabase.removeChannel(profilesChannel)
                supabase.removeChannel(subscriptionsChannel)
            }
        }
    }, [isAdmin])

    const handleDeleteUser = async (userId: string, email: string) => {
        if (!confirm(`Sigur vrei să ștergi utilizatorul ${email}? Această acțiune este ireversibilă.`)) {
            return
        }

        setDeletingId(userId)
        try {
            const response = await fetch('/api/admin/users/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId })
            })

            const result = await response.json()

            if (result.success) {
                setUsers(users.filter(u => u.id !== userId))
                alert('Utilizator șters cu succes.')
            } else {
                alert('Eroare: ' + (result.error || 'Nu s-a putut șterge utilizatorul.'))
            }
        } catch (err) {
            console.error('Delete error:', err)
            alert('A apărut o eroare la ștergere.')
        } finally {
            setDeletingId(null)
        }
    }

    const fetchUsersAndSubscriptions = async () => {
        try {
            setLoading(true)
            setError(null)

            const { data: { session } } = await supabase.auth.getSession()

            if (!session) {
                console.error('No session found during fetch')
                // Retry once or just fail gracefully?
                // For now, let's just show error
                setError('No active session found. Please try refreshing.')
                return
            }

            const response = await fetch('/api/admin/users', {
                headers: {
                    'Authorization': `Bearer ${session.access_token}`
                }
            })

            const result = await response.json()

            if (response.ok) {
                setUsers(result.users)
            } else {
                console.error('Failed to fetch users:', result.error)
                setError(result.error || 'Failed to fetch users')
            }
        } catch (error: any) {
            console.error('Error fetching data:', error)
            setError(error.message || 'An unexpected error occurred')
        } finally {
            setLoading(false)
        }
    }

    const filteredUsers = users.filter(user =>
    (user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.full_name?.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    const getPackageName = (packageId: string) => {
        return packageId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-500">View registered accounts and their subscription status</p>
                </div>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
                    <span className="font-bold">Error:</span> {error}
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Search Bar */}
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by email or name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Current Plan</th>
                                <th className="px-6 py-4">Subscription Period</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4 text-right">Acțiuni</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <>
                                    <TableRowSkeleton cols={6} />
                                    <TableRowSkeleton cols={6} />
                                    <TableRowSkeleton cols={6} />
                                    <TableRowSkeleton cols={6} />
                                    <TableRowSkeleton cols={6} />
                                </>
                            ) : filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                                    {user.full_name ? user.full_name[0].toUpperCase() : <User size={18} />}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">
                                                        {user.full_name || 'No Name'}
                                                    </div>
                                                    <div className="text-sm text-gray-500 flex items-center gap-1">
                                                        <Mail size={12} /> {user.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.subscription ? (
                                                <div className="flex items-center gap-1">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-blue-700 border border-blue-100">
                                                        <Crown size={12} className="text-accent" />
                                                        {getPackageName(user.subscription.package_id)}
                                                    </span>
                                                    {user.subscription.has_seller_addon && (
                                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                                                            + Seller
                                                        </span>
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                                                    Free / None
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.subscription ? (
                                                <div className="text-xs text-gray-600 space-y-1">
                                                    <div className="flex items-center gap-1.5 text-green-600 font-medium">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                        Active
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        Starts: {new Date(user.subscription.start_date).toLocaleDateString()}
                                                    </div>
                                                    <div className="flex items-center gap-1 font-medium text-gray-700">
                                                        Ends: {new Date(user.subscription.end_date).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 text-xs">-</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                                <Shield size={12} />
                                                {user.role || 'user'}
                                            </span>
                                            {user.subscription?.has_seller_addon && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 ml-1">
                                                    + Seller Addon
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} />
                                                {new Date(user.created_at).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDeleteUser(user.id, user.email)}
                                                disabled={deletingId === user.id}
                                                className="p-2 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                                                title="Șterge utilizator"
                                            >
                                                {deletingId === user.id ? (
                                                    <Loader2 size={18} className="animate-spin" />
                                                ) : (
                                                    <Trash2 size={18} />
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50/30 text-xs text-gray-500 text-center">
                    Showing {filteredUsers.length} registered accounts
                </div>
            </div>
        </div>
    )
}
