import type { Metadata } from 'next'
import KeenePride from '../../pages/portfolio/KeenePride'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Keene Pride Festival — Event Branding",
  description: "Event branding and graphic design for Keene Pride Festival — identity, signage, and promotional materials for New Hampshire's celebration of community.",
  alternates: {
    canonical: '/work/keene-pride-festival',
  },
}

export default function KeenePridePage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Keene Pride Festival — Event Branding",
            headline: "Keene Pride Festival — Event Branding",
            description: metadata.description as string,
            path: '/work/keene-pride-festival',
            image: '/assets/80d637756726e86dd3d855c41a7fac9b5da2473a.png',
            clientName: 'Keene Pride Festival',
            year: '2024',
            keywords: ['event branding', 'graphic design'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Keene Pride Festival', path: '/work/keene-pride-festival' },
          ]),
        ]}
      />
      <KeenePride />
    </>
  )
}
