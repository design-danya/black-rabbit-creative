'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

/**
 * Interactive five-step branding process. The stages are standard practice;
 * the descriptions are Black Rabbit's own account of how we work.
 */
const STEPS = [
  {
    title: 'Research',
    blurb:
      'We start by looking, not designing. Your market, your customers, your competitors — and the honest gap between how you see the brand and how the world does.',
  },
  {
    title: 'Strategy',
    blurb:
      "We decide what the brand stands for and, just as importantly, what it won't chase. Positioning, voice, and the one idea everything else hangs off.",
  },
  {
    title: 'Identity',
    blurb:
      'Only now do we design. Logo, type, color, and the visual system — built to carry the strategy, not just to look good in isolation.',
  },
  {
    title: 'Touchpoints',
    blurb:
      'A brand lives in the places people meet it. We extend the system to packaging, signage, social, and every surface that matters to you.',
  },
  {
    title: 'Handover',
    blurb:
      "You leave with guidelines and production-ready files, so the brand stays consistent long after we're done — whoever picks it up next.",
  },
]

export function BrandProcess() {
  const [active, setActive] = useState(0)
  const current = STEPS[active]

  return (
    <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
      <div className="max-w-[1312px] mx-auto">
        <h2 className="font-black uppercase mb-12 max-w-3xl" style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>
          Branding is a deliberate process
        </h2>

        {/* Step rail */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
          {STEPS.map((s, i) => {
            const on = i === active
            return (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                aria-current={on}
                className={`min-h-11 border-t-[3px] border-[#0B0B0B] px-3 py-3 md:px-4 md:py-4 text-left transition-colors duration-300 ${
                  on ? 'bg-[#0B0B0B] text-white' : 'bg-white hover:underline underline-offset-4'
                }`}
              >
                <span className="text-[1.75rem] font-black uppercase">
                  {s.title}
                </span>
              </button>
            )
          })}
        </div>

        {/* Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start"
          >
            <div className="md:col-span-12">
              <h3 className="text-[2.5rem] font-black uppercase mb-3">
                {current.title}
              </h3>
              <p className="text-xl leading-[1.4] max-w-2xl">
                {current.blurb}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
