'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'
import PolicyModalContent from './PolicyModalContent'

interface PrivacyPolicyModalProps {
    isOpen: boolean
    onClose: () => void
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
    const { language } = useLanguage()

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 md:p-8">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#0f0f0e]/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-4xl max-h-[90vh] bg-[#fafaf8] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e8e4] bg-white z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-[#0f0f0e] leading-tight">
                                        {t('cookie.policyLink', language)}
                                    </h2>
                                    <p className="text-xs text-[#6b6b68] mt-0.5">
                                        EUMARCO Legal & Privacy Information
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 -mr-2 text-[#6b6b68] hover:text-[#0f0f0e] hover:bg-[#f4f4f2] rounded-full transition-colors"
                                aria-label="Close modal"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        {/* Scrollable Content */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
                            <div className="max-w-3xl mx-auto">
                                <PolicyModalContent />
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-6 py-4 border-t border-[#e8e8e4] bg-white mt-auto flex justify-end">
                            <button
                                onClick={onClose}
                                className="bg-[#0f0f0e] hover:bg-[#1a1a1a] text-white text-sm font-semibold py-2.5 px-6 rounded-xl transition-colors"
                            >
                                {language === 'ro' ? 'Am înțeles' : 'I Understand'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
