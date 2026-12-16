'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { OnlynessPopup } from './components/OnlynessPopup'


/**
 * Client-side shell component that wraps all pages.
 * Handles scroll-to-top on route changes and renders interactive shell (Navbar/Footer).
 */
export function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    /* reducedMotion="user" makes every motion component in the tree respect the
       OS "Reduce motion" setting — transform and layout animations are dropped,
       opacity is kept. The site runs ~940 motion components and ~380 scroll-
       triggered reveals, which is a lot of movement for anyone with a
       vestibular disorder (WCAG 2.3.3). One wrapper covers all of them. */
    <MotionConfig reducedMotion="user">
    <div
      /* Pattern D and the tag layer are brand furniture, and the work pages are
         the client's, not ours - they get the type and colour system and
         nothing laid over it. This attribute is what scopes that. */
      data-brand={pathname.startsWith('/work') ? 'work' : 'studio'}
      className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col relative"
    >
      {/* The generic SVG-turbulence noise that used to sit here was a digital
          stand-in. The brand has its own two surfaces - ink-static and
          paper-grain - and they are applied per ground in globals.css, so this
          overlay is gone rather than layered on top of them. */}

      {/* First focusable element on every page, so keyboard users can jump the
          nav instead of tabbing through it on every navigation (WCAG 2.4.1). */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-black focus:text-white focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-grow w-full relative z-0">
        {children}
      </main>
      <Footer />
      <OnlynessPopup />
    </div>
    </MotionConfig>
  )
}
