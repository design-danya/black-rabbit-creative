import type { Metadata } from 'next'
import HendricksLutherie from '../../pages/portfolio/HendricksLutherie'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Hendrick's Lutherie — Brand Identity",
  description: "Brand identity design for Hendrick's Lutherie — a craft-forward mark and visual system honoring handmade instrument building in New England.",
  alternates: {
    canonical: '/work/hendricks-lutherie',
  },
}

export default function HendricksLutheriePage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Hendrick's Lutherie — Brand Identity",
            headline: "Hendrick's Lutherie — Brand Identity",
            description: metadata.description as string,
            path: '/work/hendricks-lutherie',
            image: '/assets/ce45cde349dc30f5f89c11e2c69e3ff0a5d834c7.png',
            clientName: "Hendrick's Lutherie",
            year: '2024',
            keywords: ['brand identity design', 'logo design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: "Hendrick's Lutherie", path: '/work/hendricks-lutherie' },
          ]),
        ]}
      />
      <HendricksLutherie />
    </>
  )
}
