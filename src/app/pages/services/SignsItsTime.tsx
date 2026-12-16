'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Link from 'next/link'
import { Plus, Minus, ArrowUpRight } from 'lucide-react'

/**
 * "When do you actually need branding?" — an accordion of the common triggers,
 * each with the tell-tale signs and what we'd recommend. The scenarios are
 * standard practice; every line is written in Black Rabbit's own voice.
 */
type Scenario = {
  title: string
  hint: string
  signs: string[]
  need: string
  href: string
}

const SCENARIOS: Scenario[] = [
  {
    title: "You're starting from scratch",
    hint: 'New company, new product, nothing built yet',
    signs: [
      'You need a name and a logo, honestly, yesterday.',
      'You’re raising money and the pitch has to look the part.',
      'There’s a great idea here but nothing to make it feel real yet.',
    ],
    need: 'A full brand identity',
    href: '/services/brand-identity',
  },
  {
    title: 'Your name no longer fits',
    hint: 'Outgrown it, or it’s working against you',
    signs: [
      'The name describes who you were, not who you are now.',
      'It gets mispronounced, misspelled, or misread.',
      'You have to explain it every time you say it.',
    ],
    need: 'Naming + identity',
    href: '/services/brand-identity',
  },
  {
    title: "You've outgrown your look",
    hint: 'The brand feels a step behind the business',
    signs: [
      'Your competitors look sharper, and you can feel it.',
      'You wince a little when you hand over a business card.',
      'The logo works, but the rest of the system never caught up.',
    ],
    need: 'A rebrand or refresh',
    href: '/services/brand-identity',
  },
  {
    title: 'Nothing matches',
    hint: 'Every touchpoint tells a slightly different story',
    signs: [
      'Your website, deck, and packaging look like three companies.',
      'Everyone reaches for their own fonts and colors.',
      'There’s no single source of truth for how the brand looks.',
    ],
    need: 'A brand system + guidelines',
    href: '/services/brand-identity',
  },
  {
    title: "You're stepping onto a bigger stage",
    hint: 'New market, new audience, higher stakes',
    signs: [
      'You’re moving upmarket and the brand needs to keep up.',
      'You’re entering a new region or category.',
      'The work is great; the packaging on the shelf doesn’t say so yet.',
    ],
    need: 'Repositioning + packaging',
    href: '/services/packaging-design',
  },
]

export function SignsItsTime() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
      <div className="max-w-[1312px] mx-auto">
        <p className="text-lg mb-4">Not sure if you need this?</p>
        <h2 className="font-black uppercase mb-5" style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>
          Signs it&apos;s time
        </h2>
        <p className="text-lg leading-[1.5] max-w-2xl mb-12">
          Most branding projects start with a nagging feeling, not a brief. See
          which one sounds like you — and what we&apos;d reach for.
        </p>

        <div className="border-t border-[#F4F1EA]">
          {SCENARIOS.map((s, i) => {
            const isOpen = open === i
            return (
              <div key={s.title} className="border-b border-[#F4F1EA]">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-6 text-left group"
                >
                  <span className="flex flex-col gap-1">
                    <span className="text-[1.75rem] md:text-[2.25rem] font-black uppercase">
                      {s.title}
                    </span>
                    <span className="text-base">
                      {s.hint}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 w-9 h-9 flex items-center justify-center border transition-colors duration-300 ${
                      isOpen
                        ? 'bg-[#F4F1EA] border-[#F4F1EA] text-[#0B0B0B]'
                        : 'border-[#F4F1EA] text-white'
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-8">
                          <span className="block text-base font-bold mb-3">
                            Sounds like you if
                          </span>
                          <ul className="flex flex-col gap-3">
                            {s.signs.map((sign) => (
                              <li key={sign} className="flex gap-3 text-lg leading-[1.5]">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F4F1EA]" />
                                {sign}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-4 md:border-l md:border-white/10 md:pl-6">
                          <span className="block text-base font-bold mb-3">
                            What you&apos;d need
                          </span>
                          <Link
                            href={s.href}
                            className="brc-hit group inline-flex items-center gap-2 text-lg font-bold underline underline-offset-4 transition-colors"
                          >
                            {s.need}
                            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
