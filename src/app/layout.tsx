import type { Metadata } from 'next'
import { WalletProvider } from '@/providers/WalletProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Deli Coin | Blockchain Loyalty Rewards',
  description: 'Earn Deli Coin on every purchase at Towne and Country Cheese Shoppe. A blockchain-based loyalty token on Algorand.',
  keywords: 'Deli Coin, DELI, Algorand, ASA, loyalty rewards, cryptocurrency, blockchain, cheese, deli, St. Marys Ontario',
  authors: [{ name: 'Towne and Country Cheese Shoppe' }],
  creator: 'Steven',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://delicoin.app',
    siteName: 'Deli Coin',
    title: 'Deli Coin - Blockchain Loyalty Rewards',
    description: 'Earn rewards on every purchase with Deli Coin, a blockchain-based loyalty token on Algorand.',
    images: [
      {
        url: '/images/deli-coin-logo.png',
        width: 200,
        height: 200,
        alt: 'Deli Coin Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    site: '@DeliCoinASA',
    creator: '@DeliCoinASA',
    title: 'Deli Coin - Blockchain Loyalty Rewards',
    description: 'Earn rewards on every purchase with Deli Coin on Algorand.',
    images: ['/images/deli-coin-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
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
        <link rel="icon" href="/images/deli-coin-logo.png" />
        <link rel="apple-touch-icon" href="/images/deli-coin-logo.png" />
      </head>
      <body>
        <WalletProvider>
          {children}
        </WalletProvider>
      </body>
    </html>
  )
}