'use client'

import { useState } from 'react'
import { motion } from 'motion/react'

/**
 * Interactive bar chart of the State of Brand 2023 survey.
 *
 * The data is Jacob Cass / JUST Creative's survey (250+ branding
 * professionals) — reported here as a cited fact, attributed below the chart.
 * Framing and copy are Black Rabbit's own.
 */
const DATA = [
  { label: 'Authenticity', value: 74.5, highlight: true },
  { label: 'Personalization', value: 58.8 },
  { label: 'Purpose-driven branding', value: 57.3 },
  { label: 'Sustainability & ethical branding', value: 56.5 },
  { label: 'Emotional branding', value: 49.4 },
  { label: 'Technology integration (AI)', value: 28.0 },
]

const MAX = 80 // axis ceiling, keeps bars off the right edge

export function StateOfBrandChart() {
  const [hover, setHover] = useState<number | null>(null)

  return (
    <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
      <div className="max-w-[1312px] mx-auto">
        <h2 className="font-black uppercase mb-5 max-w-3xl" style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>
          Authenticity beats everything else
        </h2>
        <p className="text-lg leading-[1.5] max-w-2xl mb-12">
          Asked what matters most for the future of branding, professionals
          didn&apos;t pick trends or technology. They picked being real — by a
          wide margin. It&apos;s the whole reason we start with strategy, not
          decoration.
        </p>

        <div className="flex flex-col gap-5">
          {DATA.map((d, i) => {
            const isHot = d.highlight
            const active = hover === i
            return (
              <div
                key={d.label}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className="group"
              >
                <div className="flex items-baseline justify-between mb-2">
                  <span
                    className={`text-lg transition-colors ${
                      isHot ? 'text-white font-bold' : 'text-white'
                    }`}
                  >
                    {d.label}
                  </span>
                  <span
                    className={`text-[1.75rem] font-black tabular-nums transition-colors text-white`}
                  >
                    {d.value}%
                  </span>
                </div>
                <div className="h-5 md:h-7 w-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(d.value / MAX) * 100}%` }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full transition-colors duration-300 ${
                      isHot
                        ? 'bg-[#F4F1EA]'
                        : active
                        ? 'bg-white/60'
                        : 'bg-white/40'
                    }`}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* axis ticks */}
        <div className="flex justify-between mt-3 text-base tabular-nums">
          {[0, 20, 40, 60, 80].map((t) => (
            <span key={t}>{t}%</span>
          ))}
        </div>

        <p className="mt-8 text-lg leading-[1.5] max-w-2xl">
          Source: State of Brand 2023, a survey of 250+ branding professionals by
          Jacob Cass / JUST Creative. Chart rebuilt by Black Rabbit Creative.
        </p>
      </div>
    </section>
  )
}
