import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Helpie - Community Care, Redefined',
  description: 'Connecting neighbors who need help with caring students ready to assist. Join the movement that brings dignity and community back to everyday support.',
  keywords: 'community help, elderly care, student volunteers, neighborhood support, local assistance',
  authors: [{ name: 'Helpie Team' }],
  openGraph: {
    title: 'Helpie - Community Care, Redefined',
    description: 'Where kindness meets convenience. Launching soon.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Helpie - Community Care, Redefined',
    description: 'Where kindness meets convenience. Launching soon.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-warm-cream`}>
        {children}
      </body>
    </html>
  )
}