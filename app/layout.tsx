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
    'Study Data Structures, Algorithms and Artificial Intelligence from first principles to advanced reasoning through interactive 3D labs, proof notes and worked examples.',
  keywords: [
    'DSA',
    'data structures',
    'algorithms',
    '3D visualizer',
    'linked list',
    'array',
    'Hinglish',
    'artificial intelligence',
    'program correctness',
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
    title: 'DSA UNIVERSE — Interactive DSA + AI Learning Platform',
    description:
      'Learn DSA and AI with 3D visualizations, proof-oriented notes, worked examples and adaptive topic navigation.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050914',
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
