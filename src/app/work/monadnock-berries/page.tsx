import type { Metadata } from 'next'
import MonadnockBerries from '../../pages/portfolio/MonadnockBerries'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Monadnock Berries — Logo & Identity",
  description: "A heritage-driven logo and identity system for Monadnock Berries, a New Hampshire berry farm — mark, palette, and packaging rooted in the land it grew from.",
  alternates: {
    canonical: '/work/monadnock-berries',
  },
  openGraph: {
    title: 'Monadnock Berries — Logo Identity',
    description: 'Heritage branding for a New Hampshire berry farm.',
    images: [{ url: '/og/monadnock-berries.png', width: 1200, height: 630 }],
  },
}

export default function MonadnockBerriesPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Monadnock Berries — Logo & Identity",
            headline: "Monadnock Berries — Logo & Identity",
            description: metadata.description as string,
            path: '/work/monadnock-berries',
            image: '/og/monadnock-berries.png',
            clientName: 'Monadnock Berries',
            year: '2026',
            keywords: ['logo design', 'brand identity design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Monadnock Berries', path: '/work/monadnock-berries' },
          ]),
        ]}
      />
      <MonadnockBerries />
    </>
  )
}
