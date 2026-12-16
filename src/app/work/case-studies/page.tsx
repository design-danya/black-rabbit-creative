import type { Metadata } from 'next'
import CaseStudies from '../../pages/portfolio/CaseStudies'
import { JsonLd } from '../../components/JsonLd'
import { breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: 'Branding Case Studies',
  description: "In-depth branding case studies from Black Rabbit Creative — how strategy, logo design, and packaging come together for product-based businesses in New England.",
  alternates: {
    canonical: '/work/case-studies',
  },
}

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Case Studies', path: '/work/case-studies' },
          ]),
        ]}
      />
      <CaseStudies />
    </>
  )
}
