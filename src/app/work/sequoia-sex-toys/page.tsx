import type { Metadata } from 'next'
import SequoiaSexToys from '../../pages/portfolio/SequoiaSexToys'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Sequoia — Branding & Packaging Design",
  description: "Product branding and packaging design for Sequoia — a confident, tasteful identity and retail packaging system for a modern wellness brand.",
  alternates: {
    canonical: '/work/sequoia-sex-toys',
  },
}

export default function SequoiaSexToysPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Sequoia — Branding & Packaging Design",
            headline: "Sequoia — Branding & Packaging Design",
            description: metadata.description as string,
            path: '/work/sequoia-sex-toys',
            image: '/assets/6a9e50f522155b75baf5e7ef9d9c159116527921.png',
            clientName: 'Sequoia Sex Toys',
            year: '2024',
            keywords: ['packaging design', 'brand identity design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Sequoia Sex Toys', path: '/work/sequoia-sex-toys' },
          ]),
        ]}
      />
      <SequoiaSexToys />
    </>
  )
}
