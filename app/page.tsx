import type { Metadata } from 'next'
import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'

export const metadata: Metadata = {
  metadataBase: new URL('https://happy1stanniversary-indol.vercel.app/'),
  title: 'Happy anniversary ! ',
  description: 'A special anniversary message🤍',
  openGraph: {
    title: 'Happy Anniversary ',
    description: 'A special anniversary message🤍',
    url: 'https://happy1stanniversary-indol.vercel.app',
    siteName: 'Anniversary Gift',
    type: 'website',
    images: [
      {
        url: 'https://happy1stanniversary-indol.vercel.app/images/og-cat.jpg',
        secureUrl: 'https://happy1stanniversary-indol.vercel.app/images/og-cat.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Happy Anniversary Ahmed Cat 🐱🎂',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Happy Anniversary! ',
    description: 'A special anniversary message 🤍',
    images: ['https://happy1stanniversary-indol.vercel.app/images/og-cat.jpg'],
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.amir
  return <GiftClient data={data} />
}