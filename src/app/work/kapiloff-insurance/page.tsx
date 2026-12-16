import type { Metadata } from 'next'
import Kapiloff from '../../pages/portfolio/Kapiloff'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Kapiloff Insurance — Brand Identity",
  description: "Brand identity design for Kapiloff Insurance — a refreshed mark, typography system, and visual language that brings warmth and clarity to a legacy insurance firm.",
  alternates: {
    canonical: '/work/kapiloff-insurance',
  },
}

export default function KapiloffPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Kapiloff Insurance — Brand Identity",
            headline: "Kapiloff Insurance — Brand Identity",
            description: metadata.description as string,
            path: '/work/kapiloff-insurance',
            image: '/assets/813500a7323a190b78d4a353bedbc57a5d5c1fd1.png',
            clientName: 'Kapiloff Insurance',
            year: '2025',
            keywords: ['brand identity design', 'logo design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Kapiloff Insurance', path: '/work/kapiloff-insurance' },
          ]),
        ]}
      />
      <Kapiloff />
    </>
  )
}
