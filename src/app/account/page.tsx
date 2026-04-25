'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { User, Mail, Phone, Save, Loader2, Settings, ShieldCheck, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import SubscriptionDetails from '@/components/dashboard/SubscriptionDetails'
import UserListings from '@/components/account/UserListings'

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
        <main className="min-h-screen pt-32 pb-24 px-6 relative" style={{ backgroundColor: '#fafaf8' }}>
            {/* Subtle Grid Pattern from Hero */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.1]"
                style={{
                    backgroundImage: `
                        linear-gradient(#e8e8e4 1px, transparent 1px),
                        linear-gradient(to right, #e8e8e4 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-10"
                >
                    <div className="space-y-2">
                        <div className="label-accent mb-4 block w-fit">
                            {t('dashboard.settings.myAccount', language)}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0f0f0e] leading-tight">
                            {t('dashboard.settings.manageProfile', language)}
                        </h1>
                        <p className="text-[#6b6b68] max-w-xl text-lg mt-4">
                            Update your personal information and adjust your account configuration for a tailored experience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Profile Section - Sharp White Card */}
                        <div className="lg:col-span-12">
                            <div className="bg-white border border-[#e8e8e4] rounded-lg p-8 md:p-12 shadow-[0_32px_80px_rgba(0,0,0,0.04)] relative overflow-hidden group hover:border-[#d0d0cc] transition-colors">
                                <form onSubmit={handleUpdate} className="space-y-8 relative z-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

                                        {/* Full Name */}
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <label className="text-[11px] font-bold text-[#0f0f0e] uppercase tracking-[0.15em]">
                                                    {t('dashboard.settings.fullName', language)}
                                                </label>
                                                <User size={14} className="text-[#d0d0cc]" />
                                            </div>
                                            <input
                                                type="text"
                                                value={formData.fullName}
                                                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                                                className="w-full bg-[#fafaf8] border border-[#e8e8e4] rounded-md px-5 py-4 text-[#0f0f0e] font-semibold text-[15px] focus:border-[#1a1a1a] focus:ring-0 outline-none transition-all placeholder:text-[#d0d0cc]"
                                                placeholder="Enter full name"
                                            />
                                        </div>

                                        {/* Phone */}
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <label className="text-[11px] font-bold text-[#0f0f0e] uppercase tracking-[0.15em]">
                                                    {t('dashboard.settings.phone', language)}
                                                </label>
                                                <Phone size={14} className="text-[#d0d0cc]" />
                                            </div>
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                                className="w-full bg-[#fafaf8] border border-[#e8e8e4] rounded-md px-5 py-4 text-[#0f0f0e] font-semibold text-[15px] focus:border-[#1a1a1a] focus:ring-0 outline-none transition-all placeholder:text-[#d0d0cc]"
                                                placeholder="+40 700 000 000"
                                            />
                                        </div>

                                        {/* Email (Read Only) */}
                                        <div className="space-y-4 opacity-70">
                                            <div className="flex items-center justify-between">
                                                <label className="text-[11px] font-bold text-[#6b6b68] uppercase tracking-[0.15em]">
                                                    {t('dashboard.settings.email', language)}
                                                </label>
                                                <Mail size={14} className="text-[#d0d0cc]" />
                                            </div>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                disabled
                                                className="w-full bg-[#f4f4f2] border border-[#e8e8e4] rounded-md px-5 py-4 text-[#6b6b68] font-semibold text-[15px] cursor-not-allowed"
                                            />
                                        </div>

                                        {/* Save Button - Charcoal Style */}
                                        <div className="flex items-end">
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="group w-full h-[60px] bg-[#1a1a1a] hover:bg-[#2a2a28] text-white font-bold rounded-md transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                                            >
                                                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                                <span className="text-[13px] uppercase tracking-widest">{loading ? t('dashboard.settings.saving', language) : t('dashboard.settings.save', language)}</span>
                                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        </div>
                                    </div>

                                    {message && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`p-6 rounded-md text-[13px] font-bold tracking-wide flex items-center justify-center gap-3 border ${message.toLowerCase().includes('eroare') || message.toLowerCase().includes('error')
                                                    ? 'bg-[#fff8f8] text-[#d32f2f] border-[#fde8e8]'
                                                    : 'bg-[#f0f9f4] text-[#1a8a5a] border-[#e1f2e8]'
                                                }`}
                                        >
                                            <ShieldCheck size={18} />
                                            {message.toUpperCase()}
                                        </motion.div>
                                    )}
                                </form>
                            </div>
                        </div>

                        {/* My Listings Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="lg:col-span-12"
                        >
                            <div className="bg-white border border-[#e8e8e4] rounded-lg p-8 md:p-12 shadow-[0_16px_40px_rgba(0,0,0,0.03)] hover:border-[#d0d0cc] transition-colors">
                                <UserListings />
                            </div>
                        </motion.div>

                        {/* Subscription Info - Matching Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="lg:col-span-12"
                        >
                            <div className="bg-white border border-[#e8e8e4] rounded-lg p-8 md:p-12 shadow-[0_16px_40px_rgba(0,0,0,0.03)] hover:border-[#d0d0cc] transition-colors">
                                <h3 className="text-xl font-bold text-[#0f0f0e] mb-8 flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0050e6]" />
                                    Account Status
                                </h3>
                                <SubscriptionDetails />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </main>
    )
}
