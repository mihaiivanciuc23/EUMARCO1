'use client'

import { motion } from 'framer-motion'

interface SkeletonProps {
    className?: string;
    width?: string | number;
    height?: string | number;
    borderRadius?: string;
}

export function Skeleton({ className, width, height, borderRadius = '0.5rem' }: SkeletonProps) {
    return (
        <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className={`bg-white/10 ${className}`}
            style={{ width, height, borderRadius }}
        />
    )
}

export function ListingSkeleton() {
    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 animate-pulse">
            <div className="w-20 h-20 rounded-xl bg-white/10 flex-shrink-0" />
            <div className="flex-1 space-y-4 w-full">
                <div className="h-6 bg-white/10 rounded-md w-3/4" />
                <div className="flex gap-4">
                    <div className="h-4 bg-white/10 rounded-md w-1/4" />
                    <div className="h-4 bg-white/10 rounded-md w-1/4" />
                </div>
            </div>
            <div className="w-24 h-10 bg-white/10 rounded-lg flex-shrink-0" />
        </div>
    )
}

export function TableRowSkeleton({ cols = 5 }: { cols?: number }) {
    return (
        <tr className="animate-pulse">
            {Array.from({ length: cols }).map((_, i) => (
                <td key={i} className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-full" />
                </td>
            ))}
        </tr>
    )
}

export function ChatSkeleton() {
    return (
        <div className="flex h-[calc(100vh-200px)] min-h-[500px] animate-pulse">
            <div className="w-80 border-r border-gray-100 bg-gray-50/30 p-4 space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-200" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-3/4" />
                            <div className="h-3 bg-gray-200 rounded w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex-1 p-6 space-y-6 bg-white">
                <div className="flex justify-start">
                    <div className="w-1/3 h-12 bg-gray-100 rounded-2xl" />
                </div>
                <div className="flex justify-end">
                    <div className="w-1/2 h-16 bg-blue-50 rounded-2xl" />
                </div>
                <div className="flex justify-start">
                    <div className="w-1/4 h-10 bg-gray-100 rounded-2xl" />
                </div>
            </div>
        </div>
    )
}
