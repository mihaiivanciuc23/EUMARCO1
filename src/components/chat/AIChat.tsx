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

    // Hide chat for Admins ONLY when they are in the Dashboard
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
                setMessages(prev => [...prev, { role: 'assistant', content: language === 'ro' ? 'Îmi pare rău, am întâmpinat o problemă. Încercați din nou.' : "Sorry, I encountered an error. Please try again." }])
            }
        } catch (error) {
            console.error('Chat error:', error)
            setMessages(prev => [...prev, { role: 'assistant', content: language === 'ro' ? 'Eroare de conexiune.' : "Connection error." }])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end pointer-events-none">
            <AnimatePresence mode="wait">
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: 20 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                        exit={{ opacity: 0, y: 40, scale: 0.9, rotateX: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="mb-4 w-[360px] md:w-[440px] h-[650px] bg-white/95 dark:bg-navy-950/95 backdrop-blur-3xl rounded-[2.5rem] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.4)] border border-white/40 dark:border-white/10 overflow-hidden flex flex-col pointer-events-auto ring-1 ring-black/5"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 p-7 flex items-center justify-between text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/glass-pass.png')] opacity-20" />
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl animate-pulse" />

                            <div className="flex items-center gap-4 relative z-10">
                                <motion.div
                                    whileHover={{ rotate: 15 }}
                                    className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 shadow-xl"
                                >
                                    <Bot size={28} className="text-white drop-shadow-md" />
                                </motion.div>
                                <div className="space-y-0.5">
                                    <h3 className="font-black text-xl tracking-tight leading-none">{t('chat.title', language)}</h3>
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1.5">
                                            <div className="relative flex items-center justify-center">
                                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                                <div className="absolute w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping opacity-75" />
                                            </div>
                                            <span className="text-[10px] text-white/70 uppercase tracking-[0.25em] font-black">{language === 'ro' ? 'Activ Acum' : 'Active Now'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 relative z-10">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2.5 hover:bg-white/15 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
                                >
                                    <Minus size={22} className="group-hover:translate-y-0.5 transition-transform" />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2.5 hover:bg-white/15 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
                                >
                                    <X size={22} className="group-hover:rotate-90 transition-transform" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide bg-[#f8fafc]/50 dark:bg-navy-950/40 relative">
                            {/* Animated Background Gradients */}
                            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
                            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />

                            {messages.length === 0 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-16 px-8 flex flex-col items-center justify-center h-full"
                                >
                                    <motion.div
                                        animate={{
                                            rotate: [0, 5, -5, 0],
                                            scale: [1, 1.05, 1]
                                        }}
                                        transition={{ duration: 5, repeat: Infinity }}
                                        className="w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-[2.5rem] flex items-center justify-center mb-8 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10 shadow-inner"
                                    >
                                        <Sparkles size={48} className="drop-shadow-sm" />
                                    </motion.div>
                                    <h4 className="text-navy-900 dark:text-white text-2xl font-black mb-4 tracking-tight">
                                        {t('chat.welcome', language)}
                                    </h4>
                                    <p className="text-base text-navy-900/40 dark:text-white/40 leading-relaxed font-semibold max-w-[280px]">
                                        {t('chat.welcomeDesc', language)}
                                    </p>
                                </motion.div>
                            )}

                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[88%] px-6 py-4 rounded-[2rem] text-sm md:text-[15px] font-bold shadow-sm leading-relaxed relative ${msg.role === 'user'
                                        ? 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-br-none shadow-indigo-500/30'
                                        : 'bg-white dark:bg-navy-800 text-navy-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-bl-none shadow-[0_4px_12px_-2px_rgba(0,0,0,0.05)]'
                                        }`}
                                    >
                                        <p>{msg.content}</p>
                                        {/* Subtle tail */}
                                        <div className={`absolute bottom-0 w-4 h-4 ${msg.role === 'user'
                                            ? 'right-[-8px] bg-blue-600 rounded-bl-full'
                                            : 'left-[-8px] bg-white dark:bg-navy-800 rounded-br-full'
                                            }`} />
                                    </div>
                                </motion.div>
                            ))}

                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex justify-start"
                                >
                                    <div className="bg-white dark:bg-navy-800 px-6 py-5 rounded-[2rem] rounded-bl-none border border-slate-200 dark:border-white/10 shadow-sm">
                                        <div className="flex gap-1.5">
                                            {[0, 1, 2].map((i) => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                                                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                                                    className="w-2 h-2 rounded-full bg-indigo-500/50"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-7 bg-white dark:bg-navy-950 border-t border-slate-100 dark:border-white/5">
                            <form onSubmit={handleSendMessage} className="relative flex items-center">
                                <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full pointer-events-none opacity-50" />
                                <div className="relative w-full group">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder={t('chat.placeholder', language)}
                                        className="w-full pl-6 pr-16 py-4.5 bg-slate-100 dark:bg-white/5 border-2 border-transparent focus:border-indigo-500/20 rounded-[1.75rem] text-[15px] font-bold text-navy-900 dark:text-white placeholder:text-navy-900/30 dark:placeholder:text-white/20 transition-all outline-none"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || isLoading}
                                        className="absolute right-1.5 top-1.5 bottom-1.5 px-5 bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-[1.25rem] hover:scale-105 active:scale-95 disabled:opacity-40 disabled:grayscale transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center group/btn"
                                    >
                                        {isLoading ? (
                                            <Loader2 size={20} className="animate-spin" />
                                        ) : (
                                            <Send size={20} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                        )}
                                    </button>
                                </div>
                            </form>
                            <p className="text-center text-[10px] text-navy-900/20 dark:text-white/10 mt-4 font-black uppercase tracking-widest">
                                Powered by Eumarco Intelligence
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1, rotate: 5, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-18 h-18 md:w-20 md:h-20 rounded-[2rem] flex items-center justify-center shadow-[0_15px_45px_-5px_rgba(0,0,0,0.3)] transition-all relative pointer-events-auto group overflow-hidden ${isOpen
                    ? 'bg-white text-indigo-900 dark:bg-navy-800 dark:text-white ring-4 ring-black/5'
                    : 'bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-600 text-white ring-px ring-white/30'
                    }`}
            >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                {!isOpen && (
                    <>
                        <div className="absolute inset-0 rounded-[2rem] bg-indigo-500 animate-ping opacity-25" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
                        />
                    </>
                )}
                {isOpen ? <X size={32} /> : <MessageSquare size={32} className="drop-shadow-lg" />}
            </motion.button>
        </div>
    )
}
