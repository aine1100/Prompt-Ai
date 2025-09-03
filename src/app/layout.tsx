import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'PromptAI - Transform Your Prompts with AI',
  description: 'Enhance your AI prompts with professional styling, creative flair, SEO optimization, or concise clarity. Get better results from any AI tool.',
  keywords: 'AI, prompt enhancement, artificial intelligence, prompt engineering, AI tools',
  authors: [{ name: 'PromptAI Team' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className={`antialiased bg-black text-white ${inter.className}`}>
        <Script 
          src="https://js.puter.com/v2/" 
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  )
}