'use client'

import { useState } from 'react'
import { motion } from 'motion/react'

/**
 * Interactive "brand touchpoints" graphic. A brand isn't just a logo — it's
 * every place a person meets it. Hover/focus a touchpoint to light it up.
 * The idea is standard branding practice; the wording and grouping are ours.
 */
const GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Seen first',
    items: ['Logo', 'Color', 'Typography', 'Packaging', 'Signage'],
  },
  {
    title: 'Everyday',
    items: ['Website', 'Social', 'Email', 'Business cards', 'Presentations'],
  },
  {
    title: 'In the world',
    items: ['Products', 'Vehicles', 'Merch', 'Trade shows', 'Environments'],
  },
  {
    title: 'Behind the scenes',
    items: ['Voice & tone', 'Proposals', 'Invoices', 'Hiring', 'Culture'],
  },
]

export function TouchpointsWheel() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
      <div className="max-w-[1312px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="font-black uppercase mb-5" style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>
              A brand is more than a logo
            </h2>
            <p className="text-lg leading-[1.5]">
              Every one of these is a place someone forms an opinion of you.
              A brand identity is the system that keeps them all saying the
              same thing. Hover to see how many there are.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-12">
            {GROUPS.map((g) => (
              <div key={g.title} className="border-t-[3px] border-[#F4F1EA] pt-4 pr-4">
                <h3 className="text-[2rem] font-black uppercase mb-4">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => {
                    const on = active === item
                    return (
                      <motion.button
                        key={item}
                        onMouseEnter={() => setActive(item)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => setActive(item)}
                        onBlur={() => setActive(null)}
                        animate={{ scale: on ? 1.04 : 1 }}
                        transition={{ duration: 0.2 }}
                        className={`px-3 min-h-11 min-w-11 text-base border transition-colors duration-200 ${
                          on
                            ? 'bg-[#F4F1EA] border-[#F4F1EA] text-[#0B0B0B]'
                            : 'border-[#F4F1EA]/50 text-white'
                        }`}
                      >
                        {item}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
