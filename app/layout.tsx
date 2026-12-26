import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'

import { AppShell } from '@/components/shell/app-shell'

import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'DSA UNIVERSE — Interactive 3D DSA Learning Platform',
    template: '%s · DSA UNIVERSE',
  },
  description:
    'Learn the MAKAUT R25 Data Structures & Algorithms syllabus by seeing it run: interactive 3D Array and Singly Linked List labs, Hinglish explanations, pseudocode and exam-ready notes.',
  keywords: [
    'DSA',
    'data structures',
    'algorithms',
    '3D visualizer',
    'MAKAUT R25',
    'linked list',
    'array',
    'Hinglish',
  ],
  generator: 'v0.app',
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
  openGraph: {
    title: 'DSA UNIVERSE — Interactive 3D DSA Learning Platform',
    description:
      'Five modules, 55 topics, interactive 3D labs and Hinglish explanations for the MAKAUT R25 CSE syllabus.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050b1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <AppShell>{children}</AppShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
