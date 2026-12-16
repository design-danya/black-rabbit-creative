import type { Metadata } from 'next'
import { JsonLd } from '../components/JsonLd'
import { breadcrumbSchema } from '../structured-data'
import Services from '../pages/Services'

export const metadata: Metadata = {
  title: "Branding & Design Services",
  description: 'Brand identity, logo design, packaging design, brewery branding and graphic design for businesses in every industry. A Portsmouth, NH studio serving New England.',
  alternates: {
    canonical: '/services',
  },
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd schema={breadcrumbSchema([{ name: 'Services', path: '/services' }])} />
      <Services />
    </>
  )
}
