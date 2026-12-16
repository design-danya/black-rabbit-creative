import type { Metadata } from 'next'
import { JsonLd } from '../../components/JsonLd'
import { breadcrumbSchema } from '../../structured-data'
import Collaborators from '../../pages/about/Collaborators'

export const metadata: Metadata = {
  title: 'Collaborators',
  description: 'People Black Rabbit Creative can introduce you to when a brand needs more than design, starting with trademark and copyright. Want to join? Get in touch.',
  alternates: {
    canonical: '/about/collaborators',
  },
}

export default function CollaboratorsPage() {
  return (
    <>
      <JsonLd schema={breadcrumbSchema([{ name: 'About', path: '/about' }, { name: 'Collaborators', path: '/about/collaborators' }])} />
      <Collaborators />
    </>
  )
}
