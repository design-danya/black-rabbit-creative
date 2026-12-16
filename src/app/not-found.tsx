import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
}

/**
 * Next only renders app/not-found.tsx. The older src/app/pages/NotFound.tsx
 * was never wired up, so every 404 fell through to Next's unstyled default.
 */
export default function NotFound() {
  return (
    <section className="bg-white text-[#0B0B0B] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <h1 className="font-black uppercase" style={{ fontSize: 'clamp(3.5rem, 10.5vw, 9.5rem)', lineHeight: 0.88 }}>
            This page doesn&apos;t exist.
          </h1>
          <p className="text-xl leading-[1.4] max-w-[28em] mt-8 mb-8">
            It may have moved, or the link may be wrong. The work is still here.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/work" className="brc-btn">See the work</Link>
            <Link href="/" className="brc-btn-2">Back home</Link>
          </div>
        </div>
        <img
          src="/assets/brand/nola-117.webp"
          alt="Nola, the studio's rabbit, looking out from under a starfish"
          className="lg:col-span-5 w-full max-w-[300px] lg:max-w-[440px] h-auto mx-auto"
        />
      </div>
    </section>
  )
}
