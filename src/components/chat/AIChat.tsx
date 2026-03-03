'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, Loader2, Minus, Sparkles } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { usePathname } from 'next/navigation'
import { useAdmin } from '@/hooks/useAdmin'

interface Message {
    role: 'user' | 'assistant'
    content: string
}

export default function AIChat() {
    const { language } = useLanguage()
    const { isAdmin } = useAdmin()
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    if (isAdmin && pathname?.startsWith('/dashboard')) {
        return null
    }

    const handleSendMessage = async (e?: React.FormEvent) => {
        if (e) e.preventDefault()
        if (!input.trim() || isLoading) return

        const userMessage: Message = { role: 'user', content: input }
        setMessages(prev => [...prev, userMessage])
        setInput('')
        setIsLoading(true)

        try {
            const response = await fetch('/api/assistant', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage],
                    language
                })
            })

            const data = await response.json()
            if (data.message) {
                setMessages(prev => [...prev, { role: 'assistant', content: data.message }])
            } else {
                setMessages(prev => [...prev, { role: 'assistant', content: t('aiChat.errorGeneric', language) }])
            }
        } catch (error) {
            console.error('Chat error:', error)
            setMessages(prev => [...prev, { role: 'assistant', content: t('aiChat.errorConnection', language) }])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end pointer-events-none">
            <AnimatePresence mode="wait">
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.95 }}
                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                        className="mb-4 w-[340px] md:w-[380px] h-[550px] bg-white/95 dark:bg-navy-950/95 backdrop-blur-2xl rounded-[1.75rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] border border-white/40 dark:border-white/10 overflow-hidden flex flex-col pointer-events-auto"
                    >
                        {/* Header - Refined & Compressed */}
                        <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 p-5 flex items-center justify-between text-white relative overflow-hidden shrink-0">
                            <div className="absolute inset-0 bg-white/5 opacity-10" />

                            <div className="flex items-center gap-3 relative z-10">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg"
                                >
                                    <Bot size={20} className="text-white" />
                                </motion.div>
                                <div className="space-y-0.5">
                                    <h3 className="font-bold text-base tracking-tight leading-none">{t('chat.title', language)}</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                                        <span className="text-[9px] text-white/70 uppercase tracking-widest font-semibold">{t('aiChat.activeNow', language)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-1 relative z-10">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    <Minus size={18} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area - Refined Spacing */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide bg-slate-50/50 dark:bg-navy-950/40 relative">
                            {messages.length === 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-center py-12 px-6 flex flex-col items-center justify-center h-full"
                                >
                                    <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center mb-5 text-indigo-500 shadow-sm">
                                        <Sparkles size={32} />
                                    </div>
                                    <h4 className="text-navy-900 dark:text-white text-lg font-bold mb-2 tracking-tight">
                                        {t('chat.welcome', language)}
                                    </h4>
                                    <p className="text-xs text-navy-600/60 dark:text-white/40 leading-relaxed font-medium max-w-[240px]">
                                        {t('chat.welcomeDesc', language)}
                                    </p>
                                </motion.div>
                            )}

                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-[14px] font-medium leading-relaxed relative ${msg.role === 'user'
                                        ? 'bg-indigo-600 text-white rounded-br-none'
                                        : 'bg-white dark:bg-navy-900 text-navy-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-bl-none shadow-sm'
                                        }`}
                                    >
                                        <p>{msg.content}</p>
                                    </div>
                                </motion.div>
                            ))}

                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start"
                                >
                                    <div className="bg-white dark:bg-navy-900 px-4 py-3 rounded-2xl rounded-bl-none border border-slate-200 dark:border-white/10 shadow-sm">
                                        <div className="flex gap-1">
                                            {[0, 1, 2].map((i) => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                                                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                                                    className="w-1.5 h-1.5 rounded-full bg-indigo-500/50"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area - Compact */}
                        <div className="p-5 bg-white dark:bg-navy-950 border-t border-slate-100 dark:border-white/5 shrink-0">
                            <form onSubmit={handleSendMessage} className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder={t('chat.placeholder', language)}
                                    className="w-full pl-5 pr-12 py-3.5 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-indigo-500/30 rounded-2xl text-[14px] font-medium text-navy-900 dark:text-white placeholder:text-navy-900/30 dark:placeholder:text-white/20 transition-all outline-none"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-30 transition-all flex items-center justify-center"
                                >
                                    {isLoading ? (
                                        <Loader2 size={18} className="animate-spin" />
                                    ) : (
                                        <Send size={18} />
                                    )}
                                </button>
                            </form>
                            <p className="text-center text-[9px] text-navy-900/20 dark:text-white/10 mt-3 font-bold uppercase tracking-widest">
                                Powered by Eumarco AI
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all relative pointer-events-auto group overflow-hidden ${isOpen
                    ? 'bg-white text-indigo-900 dark:bg-navy-800 dark:text-white border border-slate-100 dark:border-white/10'
                    : 'bg-indigo-600 text-white shadow-indigo-600/40'
                    }`}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>
        </div>
    )
}
