import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'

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
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-black text-white font-sans">
        <Script 
          src="https://js.puter.com/v2/" 
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  )
}