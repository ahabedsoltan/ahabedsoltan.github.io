import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  metadataBase: new URL('https://ahabedsoltan.github.io'),
  title: { default: 'Draft | Amirhesam Abedsoltan', template: 'Draft | %s | Amirhesam Abedsoltan' },
  description: 'PhD candidate at UC San Diego studying mechanistic interpretability, post-training, feature learning, and generalization in neural networks and language models.',
  openGraph: {
    title: 'Amirhesam Abedsoltan | Machine Learning Research',
    description: 'Understanding how neural networks learn, generalize, and behave. Research at UC San Diego.',
    url: 'https://ahabedsoltan.github.io',
    type: 'website',
    images: [{ url: '/profile.jpg', alt: 'Amirhesam Abedsoltan' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <aside className="draft-banner" aria-label="Draft notice">Draft preview · This redesign is separate from the live website. <a href="https://ahabedsoltan.github.io/">View live site</a></aside>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
