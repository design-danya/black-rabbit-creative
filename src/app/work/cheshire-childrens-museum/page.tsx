import type { Metadata } from 'next'
import CheshireMuseum from '../../pages/portfolio/CheshireMuseum'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Cheshire Children's Museum — Brand Identity",
  description: "Brand identity design for Cheshire Children's Museum — a playful, durable visual system built for wayfinding, exhibits, and family audiences in Keene, NH.",
  alternates: {
    canonical: '/work/cheshire-childrens-museum',
  },
}

export default function CheshireMuseumPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Cheshire Children's Museum — Brand Identity",
            headline: "Cheshire Children's Museum — Brand Identity",
            description: metadata.description as string,
            path: '/work/cheshire-childrens-museum',
            image: '/assets/8dc83a7b88b02077a8109e5054207db15a94c7bb.png',
            clientName: "Cheshire Children's Museum",
            year: '2024',
            keywords: ['brand identity design', 'Keene New Hampshire'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: "Cheshire Children's Museum", path: '/work/cheshire-childrens-museum' },
          ]),
        ]}
      />
      <CheshireMuseum />
    </>
  )
}
