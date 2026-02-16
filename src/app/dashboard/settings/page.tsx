'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useAdmin } from '@/hooks/useAdmin'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { User, Mail, Phone, Save, Loader2 } from 'lucide-react'
import SubscriptionDetails from '@/components/dashboard/SubscriptionDetails'

export default function DashboardSettingsPage() {
    const { language } = useLanguage()
    const { isAdmin } = useAdmin()
    const supabase = createClient()
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [formData, setFormData] = useState({
        email: '',
        fullName: '',
        phone: ''
    })

    useEffect(() => {
        async function fetchUser() {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                setFormData({
                    email: user.email || '',
                    fullName: user.user_metadata?.full_name || '',
                    phone: user.user_metadata?.phone || ''
                })
            }
        }
        fetchUser()
    }, [])

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            const { error: authError } = await supabase.auth.updateUser({
                data: {
                    full_name: formData.fullName,
                    phone: formData.phone
                }
            })

            if (authError) throw authError

            // Also update public.profiles to ensure consistency
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .update({
                        full_name: formData.fullName,
                        // phone might not be in profiles, but full_name definitely is
                    })
                    .eq('id', user.id)

                if (profileError) {
                    console.warn('Failed to update public profile:', profileError)
                }
            }

            setMessage(t('dashboard.settings.success', language))
        } catch (error) {
            console.error('Error updating settings:', error)
            setMessage('Error updating profile')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-6 max-w-2xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.settings.title', language)}</h1>
                    <p className="text-sm text-gray-500">{t('dashboard.settings.subtitle', language)}</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <form onSubmit={handleUpdate} className="space-y-6">
                    {/* Email (Read Only) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t('dashboard.settings.email', language)}
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="email"
                                value={formData.email}
                                disabled
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t('dashboard.settings.fullName', language)}
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900"
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t('dashboard.settings.phone', language)}
                        </label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900"
                            />
                        </div>
                    </div>

                    {message && (
                        <div className={`p-4 rounded-xl text-sm font-medium ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        {loading ? t('dashboard.settings.saving', language) : t('dashboard.settings.save', language)}
                    </button>
                </form>
            </div>

            {!isAdmin && <SubscriptionDetails />}
        </div>
    )
}
