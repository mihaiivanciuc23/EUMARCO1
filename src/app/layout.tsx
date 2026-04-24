import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/components/AuthProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://eumarco.com'),
  title: {
    default: "Eumarco | Europe's Leading Strategic Business Marketplace",
    template: "%s | Eumarco",
  },
  description: "Eumarco is the premier strategic marketplace in Europe for buying and selling businesses with 0% success commission. Connect with verified investors and established companies in a professional, discrete environment.",
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Consent Mode v2 defaults — must run before gtag.js loads */}
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'denied',
            wait_for_update: 2000
          });
          // Restore consent synchronously before gtag.js loads — avoids race condition
          try {
            var _prevConsent = localStorage.getItem('cookie-consent');
            if (_prevConsent === 'accepted') {
              gtag('consent', 'update', {
                ad_storage: 'granted',
                ad_user_data: 'granted',
                ad_personalization: 'granted',
                analytics_storage: 'granted'
              });
            }
          } catch(e) {}
        `}} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-W4LZ43BLLJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-W4LZ43BLLJ');
            gtag('config', 'AW-18107234724', {
              allow_enhanced_conversions: true,
              conversion_linker: true
            });
            gtag('set', 'linker', { accept_incoming: true });
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fafaf8] text-[#0f0f0e] selection:bg-accent selection:text-white`}
      >
        <LanguageProvider>
          <AuthProvider>
            <SmoothScroll>
              <Navbar />
              <main className="min-h-screen pt-24">{children}</main>
              <Footer />
              <ClientLayoutWrapper />
            </SmoothScroll>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
