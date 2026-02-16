'use client'

import Image from 'next/image'

export default function Logo() {
    return (
        <div className="flex items-center gap-4 group">
            <div className="relative w-60 h-20">
                <Image
                    src="/eumarco-logo.png"
                    alt="Eumarco Logo"
                    fill
                    className="object-contain object-left"
                    priority
                />
            </div>
        </div>
    );
}
