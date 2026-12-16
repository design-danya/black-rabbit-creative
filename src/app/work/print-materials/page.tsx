import type { Metadata } from 'next'
import PrintMaterials from '../../pages/portfolio/PrintMaterials'
import { JsonLd } from '../../components/JsonLd'
import { breadcrumbSchema } from '../../structured-data'

export const metadata: Metadata = {
  title: "Print Materials — Graphic Design",
  description: "Print and graphic design portfolio from Black Rabbit Creative — brochures, posters, signage, and collateral produced for brands across New England.",
  alternates: {
    canonical: '/work/print-materials',
  },
}

export default function PrintMaterialsPage() {
  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: 'Work', path: '/work' },
            { name: 'Print Materials', path: '/work/print-materials' },
          ]),
        ]}
      />
      <PrintMaterials />
    </>
  )
}
