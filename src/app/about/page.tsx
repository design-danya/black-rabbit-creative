import type { Metadata } from 'next'
import About from '../pages/About'
import { JsonLd } from '../components/JsonLd'
import { breadcrumbSchema, founderSchema } from '../structured-data'

export const metadata: Metadata = {
  title: { absolute: 'About Black Rabbit Creative | Portsmouth, NH Design Studio' },
  description:
    'Black Rabbit Creative is a brand identity and packaging design studio in Portsmouth, NH, founded by designer and illustrator Danya Pugliese.',
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <JsonLd schema={[founderSchema, breadcrumbSchema([{ name: 'About', path: '/about' }])]} />
      <About />
    </>
  )
}
