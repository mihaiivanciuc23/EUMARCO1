'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { User, Mail, Phone, Save, Loader2, Key } from 'lucide-react'
import { motion } from 'framer-motion'
import SubscriptionDetails from '@/components/dashboard/SubscriptionDetails'

export default function AccountPage() {
    const { language } = useLanguage()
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

            // Also update public.profiles
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .update({
                        full_name: formData.fullName,
                    })
                    .eq('id', user.id)

                if (profileError) {
                    console.warn('Failed to update public profile:', profileError)
                }
            }

            setMessage(t('dashboard.settings.success', language))
        } catch (error) {
            console.error('Error updating settings:', error)
            setMessage(t('dashboard.settings.error', language))
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 relative z-10">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-white mb-2">
                            {t('dashboard.settings.myAccount', language)}
                        </h1>
                        <p className="text-blue-100/80">
                            {t('dashboard.settings.manageProfile', language)}
                        </p>
                    </div>

                    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 max-w-2xl mx-auto">
                        <form onSubmit={handleUpdate} className="space-y-6">
                            {/* Email (Read Only) */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                                    {t('dashboard.settings.email', language)}
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="email"
                                        value={formData.email}
                                        disabled
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-gray-500 cursor-not-allowed font-medium"
                                    />
                                </div>
                            </div>

                            {/* Full Name */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                                    {t('dashboard.settings.fullName', language)}
                                </label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={formData.fullName}
                                        onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-gray-900"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                                    {t('dashboard.settings.phone', language)}
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-gray-900"
                                        placeholder="+40 7xx xxx xxx"
                                    />
                                </div>
                            </div>

                            {message && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={`p-4 rounded-2xl text-sm font-bold text-center ${message.includes('Eroare') || message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}
                                >
                                    {message}
                                </motion.div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                {loading ? t('dashboard.settings.saving', language) : t('dashboard.settings.save', language)}
                            </button>
                        </form>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        <SubscriptionDetails />
                    </div>
                </motion.div>
            </div>
        </main>
    )
}
