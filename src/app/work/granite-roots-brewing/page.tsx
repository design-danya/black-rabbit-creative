import type { Metadata } from 'next'
import GraniteRoots from '../../pages/portfolio/GraniteRoots'
import { JsonLd } from '../../components/JsonLd'
import { caseStudySchema, breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Granite Roots Brewing — Beer Label Design",
  description: "GDUSA 2025 award-winning craft beer packaging for Granite Roots Brewing — can label design and brand system for a New Hampshire brewery.",
  alternates: {
    canonical: '/work/granite-roots-brewing',
  },
}

export default function GraniteRootsPage() {
  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            name: "Granite Roots Brewing — Beer Label Design",
            headline: "Granite Roots Brewing — Beer Label Design",
            description: metadata.description as string,
            path: '/work/granite-roots-brewing',
            image: '/assets/50e23837cf920f2e5faee0e0a19273c2909f747d.png',
            clientName: 'Granite Roots Brewing',
            year: '2025',
            keywords: ['beer label design', 'brewery branding', 'GDUSA Package Design Award'],
          }),
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Granite Roots Brewing', path: '/work/granite-roots-brewing' },
          ]),
        ]}
      />
      <GraniteRoots />
    </>
  )
}
