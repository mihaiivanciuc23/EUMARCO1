'use client'

import { useEffect, useState, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { Send, User as UserIcon, Building2, Loader2, Search, MessageSquare, ChevronRight, Sparkles, ArrowRight } from 'lucide-react'
import { t } from '@/lib/translations'
import { useLanguage } from '@/components/LanguageProvider'
import { ChatSkeleton } from '@/components/ui/Skeleton'
import { motion, AnimatePresence } from 'framer-motion'

const supabase = createClient()

interface Message {
    id: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    created_at: string;
    is_read: boolean;
}

function MessagesContent() {
    const { user } = useAuth()
    const { language } = useLanguage()
    const searchParams = useSearchParams()
    const initialConvId = searchParams.get('id')

    const [conversations, setConversations] = useState<any[]>([])
    const [selectedConv, setSelectedConv] = useState<any | null>(null)
    const [messages, setMessages] = useState<Message[]>([])
    const [newMessage, setNewMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const [sending, setSending] = useState(false)
    const messagesContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (user) {
            fetchConversations()
        }
    }, [user])

    useEffect(() => {
        if (selectedConv) {
            fetchMessages(selectedConv.id)
            subscribeToMessages(selectedConv.id)
        }
    }, [selectedConv])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    useEffect(() => {
        if (!selectedConv && conversations.length > 0 && !loading) {
            setSelectedConv(conversations[0])
        }
    }, [conversations, selectedConv, loading])

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            const { scrollHeight, clientHeight } = messagesContainerRef.current
            messagesContainerRef.current.scrollTo({
                top: scrollHeight - clientHeight,
                behavior: 'smooth'
            })
        }
    }

    const fetchConversations = async () => {
        setLoading(true)
        try {
            const { data, error } = await supabase
                .from('conversations')
                .select(`
                    *,
                    listing:listings(title, image_url),
                    buyer:profiles!buyer_id(full_name, email),
                    seller:profiles!seller_id(full_name, email)
                `)
                .or(`buyer_id.eq.${user?.id},seller_id.eq.${user?.id}`)
                .order('created_at', { ascending: false })

            if (error) throw error
            setConversations(data)

            if (initialConvId) {
                const found = data.find(c => c.id === initialConvId)
                if (found) setSelectedConv(found)
            }
        } catch (err: any) {
            console.error('Error fetching conversations:', err)
        } finally {
            setLoading(false)
        }
    }

    const fetchMessages = async (convId: string) => {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', convId)
            .order('created_at', { ascending: true })

        if (error) {
            console.error('Error fetching messages:', error)
        } else {
            setMessages(data)

            // Mark unread messages as read
            if (user) {
                const unreadMessages = data.filter(m => m.sender_id !== user.id && !m.is_read)
                if (unreadMessages.length > 0) {
                    const unreadIds = unreadMessages.map(m => m.id)
                    supabase
                        .from('messages')
                        .update({ is_read: true })
                        .in('id', unreadIds)
                        .then(({ error: updateError }) => {
                            if (updateError) console.error('Error marking messages as read:', updateError)
                        })
                }
            }
        }
    }

    const subscribeToMessages = (convId: string) => {
        const channel = supabase
            .channel(`conv_${convId}`)
            .on('postgres_changes', {
                event: 'INSERT',
                schema: 'public',
                table: 'messages',
                filter: `conversation_id=eq.${convId}`
            }, (payload) => {
                setMessages(prev => {
                    if (prev.find(m => m.id === (payload.new as Message).id)) return prev
                    return [...prev, payload.new as Message]
                })
            })
            .subscribe()
        return () => { supabase.removeChannel(channel) }
    }

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newMessage.trim() || !selectedConv || !user || sending) return

        const content = newMessage.trim()
        setNewMessage('')
        const temporaryId = crypto.randomUUID()
        const optimisticMessage: Message = {
            id: temporaryId,
            conversation_id: selectedConv.id,
            sender_id: user.id,
            content: content,
            created_at: new Date().toISOString(),
            is_read: false
        }
        setMessages(prev => [...prev, optimisticMessage])

        setSending(true)
        try {
            const res = await fetch('/api/messages/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversation_id: selectedConv.id, content })
            })
            const result = await res.json()
            if (!res.ok) {
                setMessages(prev => prev.filter(m => m.id !== temporaryId))
                throw new Error(result.error)
            }
            setMessages(prev => prev.map(m => m.id === temporaryId ? result.message : m))
        } catch (err: any) {
            console.error('Error sending message:', err)
        } finally {
            setSending(false)
        }
    }

    if (loading && !selectedConv) {
        return (
            <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto" style={{ backgroundColor: '#fafaf8' }}>
                <ChatSkeleton />
            </main>
        )
    }

    return (
        <main className="min-h-screen pt-32 pb-16 px-6 max-w-7xl mx-auto relative overflow-hidden" style={{ backgroundColor: '#fafaf8' }}>
            {/* Subtle Grid Pattern */}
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

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#e8e8e4] rounded-lg shadow-[0_32px_80px_rgba(0,0,0,0.06)] overflow-hidden flex h-[calc(100vh-220px)] min-h-[650px] relative z-10"
            >
                {/* Sidebar - Alternate Light Gray */}
                <div className="w-80 md:w-96 border-r border-[#e8e8e4] flex flex-col bg-[#f4f4f2]/50">
                    <div className="p-8 border-b border-[#e8e8e4] bg-white">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-bold text-[#0f0f0e] text-xl tracking-tight uppercase flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#0050e6]" />
                                {t('messages.title', language)}
                            </h2>
                            <MessageSquare size={16} className="text-[#6b6b68]" />
                        </div>
                        <div className="relative group">
                            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b68] group-focus-within:text-[#1a1a1a] transition-colors" />
                            <input
                                type="text"
                                placeholder={t('messages.search', language)}
                                className="w-full pl-10 pr-4 py-3 bg-[#fafaf8] border border-[#e8e8e4] rounded-md text-sm text-[#0f0f0e] placeholder:text-[#d0d0cc] focus:border-[#1a1a1a] focus:ring-0 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide bg-[#f4f4f2]/30">
                        {conversations.length > 0 ? (
                            conversations.map((conv) => {
                                const isSelected = selectedConv?.id === conv.id
                                const otherParticipant = user?.id === conv.buyer_id ? conv.seller : conv.buyer
                                const listingTitle = typeof conv.listing.title === 'string' ? conv.listing.title : (conv.listing.title[language] || conv.listing.title['en'])

                                return (
                                    <motion.button
                                        whileTap={{ scale: 0.98 }}
                                        key={conv.id}
                                        onClick={() => setSelectedConv(conv)}
                                        className={`w-full p-5 flex gap-5 text-left rounded-md transition-all relative border ${isSelected
                                                ? 'bg-white border-[#e8e8e4] shadow-[0_8px_24px_rgba(0,0,0,0.04)] ring-1 ring-[#e8e8e4]'
                                                : 'hover:bg-white/50 border-transparent hover:border-[#e8e8e4]'
                                            }`}
                                    >
                                        <div
                                            className="w-16 h-16 rounded-md bg-[#e8e8e4] bg-cover bg-center flex-shrink-0"
                                            style={{ backgroundImage: `url(${conv.listing.image_url || '/placeholder-listing.jpg'})` }}
                                        />
                                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                                            <div className="font-bold text-[#0f0f0e] truncate text-[14px] uppercase tracking-wide mb-1">{listingTitle}</div>
                                            <div className="text-[12px] text-[#6b6b68] font-medium truncate mb-2">
                                                {otherParticipant?.full_name || t('messages.user', language)}
                                            </div>
                                            <div className="text-[10px] text-[#0050e6] font-bold uppercase tracking-[0.1em]">
                                                {new Date(conv.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                        {isSelected && <ChevronRight size={14} className="text-[#0050e6] mt-1" />}
                                    </motion.button>
                                )
                            })
                        ) : (
                            <div className="py-24 text-center space-y-4">
                                <MessageSquare size={32} className="mx-auto text-[#d0d0cc]" />
                                <p className="text-[12px] text-[#6b6b68] uppercase tracking-[0.1em] font-bold">
                                    {t('messages.noConversations', language)}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat Area - Editorial Pure White */}
                {selectedConv ? (
                    <div className="flex-1 flex flex-col bg-white overflow-hidden">
                        {/* Chat Header */}
                        <div className="p-6 border-b border-[#e8e8e4] flex items-center justify-between bg-white z-10">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-md bg-[#fafaf8] border border-[#e8e8e4] flex items-center justify-center text-[#1a1a1a]">
                                    <Building2 size={20} />
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="font-bold text-[#0f0f0e] text-lg tracking-tight uppercase">
                                        {typeof selectedConv.listing.title === 'string' ? selectedConv.listing.title : (selectedConv.listing.title[language] || selectedConv.listing.title['en'])}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <p className="text-[11px] text-[#6b6b68] font-bold uppercase tracking-widest">
                                            {t('messages.chatWith', language)}: <span className="text-[#0050e6]">{(user?.id === selectedConv.buyer_id ? selectedConv.seller : selectedConv.buyer)?.full_name}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Messages List - Editorial Style */}
                        <div
                            ref={messagesContainerRef}
                            className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide bg-[#fafaf8]/50"
                        >
                            <AnimatePresence>
                                {messages.map((msg) => {
                                    const isMe = msg.sender_id === user?.id
                                    return (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            key={msg.id}
                                            className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className="max-w-[80%] space-y-2">
                                                <div className={`px-6 py-4 rounded-md text-[15px] font-medium leading-relaxed border transition-all ${isMe
                                                        ? 'bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-[0_12px_32px_rgba(0,0,0,0.1)]'
                                                        : 'bg-white text-[#0f0f0e] border-[#e8e8e4] shadow-[0_4px_12px_rgba(0,0,0,0.02)]'
                                                    }`}>
                                                    <p className={isMe ? 'text-[#ffffff] !important' : 'text-[#0f0f0e]'} style={{ color: isMe ? '#ffffff' : '#0f0f0e' }}>
                                                        {msg.content}
                                                    </p>
                                                </div>
                                                <div className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isMe ? 'text-right text-[#6b6b68]' : 'text-[#6b6b68]'}`}>
                                                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </AnimatePresence>
                            {sending && (
                                <div className="flex justify-end opacity-50">
                                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#6b6b68]">
                                        <Loader2 size={10} className="animate-spin" />
                                        Sending
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area - Editorial Style */}
                        <div className="p-8 bg-white border-t border-[#e8e8e4]">
                            <form onSubmit={handleSendMessage} className="relative flex items-center gap-4">
                                <div className="relative flex-1">
                                    <input
                                        type="text"
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        placeholder={t('messages.placeholder', language)}
                                        className="w-full px-6 py-5 bg-[#fafaf8] border border-[#e8e8e4] rounded-md text-[14px] font-semibold text-[#0f0f0e] placeholder:text-[#d0d0cc] focus:border-[#1a1a1a] focus:ring-0 outline-none transition-all pr-20"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!newMessage.trim() || sending}
                                        className="absolute right-2 top-2 bottom-2 px-5 bg-[#1a1a1a] hover:bg-[#2a2a28] text-white rounded-[4px] font-bold transition-all disabled:opacity-20 flex items-center justify-center gap-2"
                                    >
                                        <span className="text-[11px] uppercase tracking-widest hidden md:block">Send</span>
                                        <Send size={16} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-16 text-center bg-[#fafaf8]/30">
                        <div className="w-24 h-24 bg-white border border-[#e8e8e4] rounded-lg shadow-[0_12px_32px_rgba(0,0,0,0.03)] flex items-center justify-center text-[#d0d0cc] mb-10">
                            <Sparkles size={40} className="animate-pulse" />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0f0f0e] tracking-tight uppercase mb-4">
                            {t('messages.selectConversation', language)}
                        </h3>
                        <p className="text-[#6b6b68] max-w-sm text-sm font-medium leading-relaxed">
                            {t('messages.selectInstructions', language)}
                        </p>
                    </div>
                )}
            </motion.div>
        </main>
    )
}

export default function MessagesPage() {
    return (
        <Suspense fallback={
            <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto" style={{ backgroundColor: '#fafaf8' }}>
                <ChatSkeleton />
            </main>
        }>
            <MessagesContent />
        </Suspense>
    )
}
