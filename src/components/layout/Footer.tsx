'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react'
import Logo from '../ui/Logo'

export default function Footer() {
    const pathname = usePathname()

    if (pathname?.startsWith('/dashboard')) return null

    return (
        <footer className="bg-navy-950 text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="inline-block">
                            <Logo />
                        </div>
                        <p className="text-gray-400 leading-relaxed font-medium max-w-xs">
                            Europe&apos;s premier network for corporate succession, M&A transactions, and strategic investments. Connecting founders and investors across the continent.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-xl border border-white/5 bg-white/5 flex items-center justify-center hover:bg-accent hover:border-accent transition-all text-white/40 hover:text-white hover:-translate-y-1">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><Link href="/info" className="text-gray-400 hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link href="/info" className="text-gray-400 hover:text-accent transition-colors">Careers</Link></li>
                            <li><Link href="/blog" className="text-gray-400 hover:text-accent transition-colors">News</Link></li>
                            <li><Link href="/offers" className="text-gray-400 hover:text-accent transition-colors">Partners</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Expertise</h4>
                        <ul className="space-y-4">
                            <li><Link href="/listings" className="text-gray-400 hover:text-accent transition-colors">Industrial Construction</Link></li>
                            <li><Link href="/listings" className="text-gray-400 hover:text-accent transition-colors">Urban Development</Link></li>
                            <li><Link href="/offers" className="text-gray-400 hover:text-accent transition-colors">Interior Design</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-accent transition-colors">Consulting</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Stay Updated</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent w-full"
                            />
                            <button className="bg-accent hover:bg-accent-dark text-white p-3 rounded-lg transition-colors">
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-4 text-xs text-gray-500 text-center">
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/info" className="hover:text-white transition-colors">Imprint</Link>
                        <Link href="/info" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/info" className="hover:text-white transition-colors">General Terms and Conditions</Link>
                        <Link href="/info" className="hover:text-white transition-colors">Right of Withdrawal</Link>
                        <Link href="/info" className="hover:text-white transition-colors">Withdrawal form</Link>
                        <Link href="/info" className="hover:text-white transition-colors">Manage consent</Link>
                    </div>
                    <div className="flex gap-6 items-center">
                        <span className="flex items-center gap-1">🔒 SSL encryption</span>
                        <span className="flex items-center gap-1">🛡️ GDPR compliant</span>
                    </div>
                    <p>(I.e. Payment via Mollie (SEPA, Klarna, PayPal, credit card)</p>
                    <p>© {new Date().getFullYear()} Eumarco. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
