import type { Metadata } from 'next'
import BasicBalance from '../../pages/portfolio/BasicBalance'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Basic Balance — Brand Identity Design",
  description: "Brand identity design for Basic Balance Acupuncture in Keene, NH: a calm, grounded visual system spanning logo, typography, and practice collateral.",
  alternates: {
    canonical: '/work/basic-balance-acupuncture',
  },
  openGraph: {
    type: 'article',
    title: "Basic Balance — Brand Identity Design",
    description: "Brand identity design for Basic Balance Acupuncture in Keene, NH: a calm, grounded visual system spanning logo, typography, and practice collateral.",
    url: '/work/basic-balance-acupuncture',
    images: [
      {
        url: '/assets/c2966b48a7c59fc377cbe7b0bbefc3111f13f42b.png',
        width: 2000,
        height: 2000,
        alt: 'Basic Balance Acupuncture logo on a T-shirt and a patterned water bottle',
      },
    ],
  },
}

export default function BasicBalancePage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Basic Balance — Brand Identity Design",
            headline: "Basic Balance — Brand Identity Design",
            description: metadata.description as string,
            path: '/work/basic-balance-acupuncture',
            image: '/assets/c2966b48a7c59fc377cbe7b0bbefc3111f13f42b.png',
            clientName: 'Basic Balance Acupuncture',
            year: '2025',
            keywords: ['brand identity design', 'logo design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Basic Balance Acupuncture', path: '/work/basic-balance-acupuncture' },
          ]),
        ]}
      />
      <BasicBalance />
    </>
  )
}
