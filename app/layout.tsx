import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { LenisProvider } from '@/components/lenis-provider'
import { GlassFilters } from '@/components/glass-filters'
import { GooeyBlobBackground } from '@/components/gooey-blob-background'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Cyber-SH — AI Security Assistant',
  description: 'Five modes, persistent memory, security toolkit',
  generator: 'v0.app',
  openGraph: {
    title: 'Cyber-SH — AI Security Assistant',
    description: 'Five modes, persistent memory, security toolkit',
    type: 'website',
    url: 'https://cyber-sh.app',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <GlassFilters />
        <GooeyBlobBackground />
        <LenisProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LenisProvider>
      </body>
    </html>
  )
}
