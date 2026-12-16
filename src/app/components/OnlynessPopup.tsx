'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { X, ArrowUpRight } from 'lucide-react'

const TEST_URL = '/onlyness-test/'
const STORAGE_KEY = 'br_onlyness_popup_dismissed'

/**
 * A polite, dismissible corner popup promoting the Onlyness Test. Replaces the
 * old Constant Contact newsletter pop-up. Shows once per visitor a few seconds
 * after landing; a dismiss or a click is remembered in localStorage so it
 * doesn't nag. Non-blocking (no backdrop) so it can never break page layout.
 */
export function OnlynessPopup() {
  // Someone on the contact page is already doing the thing we want; stay out of the way.
  const onContact = usePathname() === '/contact'
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let dismissed = false
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      /* private mode — just show it */
    }
    if (dismissed) return
    const t = setTimeout(() => setOpen(true), 4500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  function remember() {
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
  }

  function dismiss() {
    setOpen(false)
    remember()
  }

  return (
    <AnimatePresence>
      {open && !onContact && (
        <motion.div
          role="dialog"
          aria-label="The Onlyness Test"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 right-4 z-[120] w-[calc(100%-2rem)] max-w-[360px] bg-[#0B0B0B] text-white border border-[#F4F1EA]"
        >
          <button
            onClick={dismiss}
            aria-label="Dismiss"
            className="absolute top-1.5 right-1.5 w-11 h-11 flex items-center justify-center text-white hover:bg-[#F2D21B] hover:text-[#0B0B0B] transition-colors"
          >
            <X size={16} />
          </button>

          <div className="p-6 md:p-7">
            <p className="text-base mb-3">Free positioning exercise</p>
            <h2 className="text-[2.25rem] font-black uppercase leading-[0.95] mb-4">
              What can only <em className="not-italic brc-mark">you</em> say?
            </h2>
            <p className="text-base leading-[1.5] mb-6">
              Six plain questions build one sentence a competitor can&apos;t claim.
            </p>
            <a
              href={TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={remember}
              className="group brc-btn"
            >
              Take the test
              <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
