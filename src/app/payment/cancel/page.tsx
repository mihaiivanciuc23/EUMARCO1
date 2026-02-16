'use client'

import { motion } from 'framer-motion'
import { XCircle } from 'lucide-react'
import Link from 'next/link'

export default function PaymentCancelPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-[#1a1442] via-[#2d1b69] to-[#4a5fd9]">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-lg w-full"
            >
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20 text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-xl"
                    >
                        <XCircle className="text-white" size={48} />
                    </motion.div>

                    <h1 className="text-4xl font-bold text-white mb-4">Payment Cancelled</h1>
                    <p className="text-white/70 text-lg mb-8">
                        Your payment was not completed. No charges have been made.
                    </p>

                    <div className="space-y-4">
                        <Link
                            href="/packages"
                            className="block w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#4a5fd9] to-[#7c3aed] text-white font-bold hover:from-[#5a6fe9] hover:to-[#8c4afd] transition-all shadow-lg"
                        >
                            Try Again
                        </Link>
                        <Link
                            href="/"
                            className="block w-full py-4 px-6 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-all border border-white/20"
                        >
                            Go to Homepage
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
