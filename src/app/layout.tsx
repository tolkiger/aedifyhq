import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AedifyHQ | AI-Powered Websites & Business Automation',
  description: 'AedifyHQ builds AI-powered websites, chatbots, and business automation for SMBs. Build. Automate. Elevate. Book a free consultation today.',
  openGraph: {
    title: 'AedifyHQ | AI-Powered Websites & Business Automation',
    description: 'AedifyHQ builds AI-powered websites, chatbots, and business automation for SMBs.',
    url: 'https://www.aedifyhq.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@TheAedifyHQ',
    title: 'AedifyHQ | AI-Powered Websites & Business Automation',
    description: 'AedifyHQ builds AI-powered websites, chatbots, and business automation for SMBs.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://www.aedifyhq.com" />
      </head>
      <body className="bg-dark-bg text-text-primary">
        {children}
      </body>
    </html>
  )
}
