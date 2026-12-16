import type { Metadata } from 'next'
import BadgerBalm from '../../pages/portfolio/BadgerBalm'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: 'Badger Balm — Packaging Design',
  description: "Packaging design for Badger Balm — retail-ready label systems and product packaging built to hold the shelf for a New England natural care brand.",
  alternates: {
    canonical: '/work/badger-balm',
  },
}

export default function BadgerBalmPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: 'Badger Balm — Packaging Design',
            headline: 'Badger Balm — Packaging Design',
            description: metadata.description as string,
            path: '/work/badger-balm',
            image: '/assets/85a36a7ad55f5acc16c3a8894ea9483780e2fd8f.png',
            clientName: 'Badger Balm',
            year: '2025',
            keywords: ['packaging design', 'label design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Badger Balm', path: '/work/badger-balm' },
          ]),
        ]}
      />
      <BadgerBalm />
    </>
  )
}
