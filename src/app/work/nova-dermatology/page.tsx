import type { Metadata } from 'next'
import NovaDerm from '../../pages/portfolio/NovaDerm'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Nova Dermatology — Brand Identity",
  description: "Brand identity design for Nova Dermatology — a clean, clinical-yet-human visual system covering logo, palette, and patient-facing collateral.",
  alternates: {
    canonical: '/work/nova-dermatology',
  },
}

export default function NovaDermPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Nova Dermatology — Brand Identity",
            headline: "Nova Dermatology — Brand Identity",
            description: metadata.description as string,
            path: '/work/nova-dermatology',
            image: '/assets/e70fdcb5ccc84272667c059482c68732ec2f27a7.png',
            clientName: 'Nova Dermatology',
            year: '2024',
            keywords: ['brand identity design', 'logo design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Nova Dermatology', path: '/work/nova-dermatology' },
          ]),
        ]}
      />
      <NovaDerm />
    </>
  )
}
