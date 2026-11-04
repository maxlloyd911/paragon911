import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import 'lenis/dist/lenis.css'
import './globals.css'
import { SmoothScroll } from '@/components/fx/smooth-scroll'
import { CustomCursor } from '@/components/fx/custom-cursor'
import { GrainOverlay } from '@/components/fx/grain-overlay'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'paragon.tech — Product engineering studio.',
  description:
    'Paragon Tech is a product engineering studio building web platforms, AI-enabled tools, and custom software around real business needs.',
  metadataBase: new URL('https://paragon.tech'),
  openGraph: {
    title: 'paragon.tech',
    description: 'Product engineering for what’s next.',
    images: ['/images/paragon-mark.png'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        <GrainOverlay />
        <CustomCursor />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
