import type { Metadata } from 'next'
import Home from './pages/Home'

export const metadata: Metadata = {
  title: { absolute: 'Black Rabbit Creative | Branding & Packaging Design, Portsmouth NH' },
  description:
    'Brand identity, logo and packaging design for product businesses, researched first and drawn by hand. A studio in Portsmouth, New Hampshire.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Black Rabbit Creative — Branding & Packaging Design',
    description:
      'Researched first, drawn by hand, built as a system. Brand identity and packaging for product businesses, from Portsmouth, New Hampshire.',
    url: '/',
    type: 'website',
    // og image supplied by src/app/opengraph-image.tsx (file convention)
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Black Rabbit Creative — Branding & Packaging Design',
    description:
      'Researched first, drawn by hand, built as a system. Brand identity and packaging for product businesses.',
  },
}

export default function HomePage() {
  return <Home />
}
