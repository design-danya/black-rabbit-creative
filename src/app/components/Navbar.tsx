'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
/**
 * The blog is published to by Marblism, which only targets WordPress, Wix,
 * Shopify and Webflow — so it stays on Wix for now. Once
 * blog.blackrabbit-creative.com is connected in Wix (Premium plan, CNAME at
 * GoDaddy), change this one line: the posts then live on the studio's own
 * domain instead of a wixsite.com URL competing for the brand name.
 */
const BLOG_URL = "https://danya87.wixsite.com/blackrabbitcreative"

/* The real wordmark from the master, not a PNG export of an older cut.
   Decision table: website header = wordmark. Paper on Ink, Ink on Paper. */
const darkLogo = "/assets/brand/wordmark-paper.svg"
const lightLogo = "/assets/brand/wordmark-ink.svg"

const links = [
  { name: "Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Onlyness Test", path: "/onlyness-test/", external: true },
  { name: "Blog", path: BLOG_URL, external: true },
  { name: "Contact", path: "/contact" },
];

const serviceLinks = [
  { name: "Logo Design", path: "/services/logo-design" },
  { name: "Brand Identity", path: "/services/brand-identity" },
  { name: "Packaging Design", path: "/services/packaging-design" },
  { name: "Graphic Design & Illustration", path: "/services/graphic-design" },
  { name: "Brewery Branding", path: "/services/brewery-branding" },
];

const aboutLinks = [
  { name: "FAQ", path: "/about/faq" },
  { name: "Press & Awards", path: "/about/press-awards" },
  { name: "Collaborators", path: "/about/collaborators" },
];

/* The Paper bar on desktop (p41, p42): wordmark, Forma nav, one Ink button.
   Contact is the button. The drawer stays for phones and tablets, where it
   still carries the full list with its sub-pages. */
const barLinks = [
  { name: "Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Onlyness Test", path: "/onlyness-test/", external: true },
  { name: "Blog", path: BLOG_URL, external: true },
];

/* Services and About in the desktop bar. The word still goes to the overview;
   hovering, or the chevron for keyboard and touch, opens the pages under it. */
function BarMenu({ name, path, items, className, pathname }: { name: string; path: string; items: { name: string; path: string }[]; className: string; pathname: string }) {
  const id = `${name.toLowerCase()}-menu`
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  /* A mouse has already opened the menu by hovering, so its click must not
     close it again. Touch and keyboard still toggle. */
  const byMouse = useRef(false)
  useEffect(() => setOpen(false), [pathname])
  return (
    <li
      className="relative flex items-center"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <Link href={path} aria-current={pathname === path ? 'page' : undefined} className={className}>
        <span>{name}</span>
      </Link>
      <button
        ref={toggle}
        type="button"
        aria-label={`Show pages under ${name}`}
        aria-expanded={open}
        aria-controls={id}
        onPointerDown={(e) => { byMouse.current = e.pointerType === 'mouse' }}
        onKeyDown={() => { byMouse.current = false }}
        onClick={() => setOpen((v) => byMouse.current || !v)}
        className="w-11 h-11 -ml-2 -mr-4 flex items-center justify-center text-black"
      >
        <ChevronDown size={16} className={`transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* pt fills the gap down to the bar's edge so the pointer never falls out. */}
      <div id={id} className={`absolute left-0 top-full -ml-6 pt-[18px] ${open ? '' : 'hidden'}`}>
        <ul className="w-[340px] bg-white text-[#0B0B0B] border border-t-0 border-[#0B0B0B]">
          {items.map((s) => (
            <li key={s.path} className="border-b border-[#0B0B0B] last:border-b-0">
              <Link
                href={s.path}
                onClick={() => setOpen(false)}
                aria-current={pathname === s.path ? 'page' : undefined}
                className={`flex items-center min-h-14 px-6 py-3 font-black uppercase transition-colors duration-150 hover:bg-[#F2D21B] hover:text-[#0B0B0B] focus-visible:bg-[#F2D21B] focus-visible:text-[#0B0B0B] ${pathname === s.path ? 'bg-[#0B0B0B] text-[#F4F1EA]' : ''}`}
                style={{ fontSize: '1.625rem', lineHeight: 1 }}
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [servicesExpanded, setServicesExpanded] = useState(false)
  const [aboutExpanded, setAboutExpanded] = useState(false)
  /* The bar is Paper on every page now, the homepage included. It only goes
     light-on-dark while the Ink drawer is open over it. */
  const isDark = isOpen;

  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    setServicesExpanded(false);
    setAboutExpanded(false);
  };

  // While the drawer is open, move focus into it, keep Tab inside it, and
  // return focus to the toggle on close (WCAG 2.4.3 / 4.1.2). Escape also
  // closes it — handled here so it works regardless of which item has focus.
  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

    focusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      toggleRef.current?.focus();
    };
  }, [isOpen]);

  const renderSubMenu = (
    expanded: boolean,
    toggleFn: () => void,
    label: string,
    overviewPath: string,
    overviewLabel: string,
    subLinks: { name: string; path: string }[],
    isActive: boolean
  ) => (
    <div>
      <button
        onClick={toggleFn}
        aria-expanded={expanded}
        aria-controls={`submenu-${label.toLowerCase()}`}
        className={`w-full flex items-center justify-between py-3 text-2xl font-black uppercase tracking-[0.07em] transition-colors ${
          isActive ? "text-[#8869fd]" : "text-white/50 hover:text-white"
        }`}
      >
        <span>{label}</span>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`submenu-${label.toLowerCase()}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col border-l border-white/10 ml-1 pl-4 mb-3 mt-1 gap-0">
              <Link
                href={overviewPath}
                onClick={close}
                className={`flex items-center min-h-11 text-[10px] uppercase tracking-[0.25em] transition-colors ${
                  pathname === overviewPath
                    ? "text-[#8869fd]"
                    : "text-white/30 hover:text-white/60"
                }`}
              >
                {overviewLabel}
              </Link>
              <div className="border-t border-white/8 my-1" />
              {subLinks.map((s, si) => (
                <motion.div
                  key={s.path}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: si * 0.05 }}
                >
                  <Link
                    href={s.path}
                    onClick={close}
                    className={`flex items-center min-h-11 gap-2 transition-colors group/sub ${
                      pathname === s.path
                        ? "text-[#8869fd]"
                        : "text-white/40 hover:text-white"
                    }`}
                  >
                    <span className="text-[13px] font-semibold uppercase tracking-[0.06em] leading-tight">
                      {s.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isOpen ? "" : "bg-white border-b border-black"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center min-h-11 group" onClick={close}>
          <Image
            src={isDark ? darkLogo : lightLogo}
            alt="Black Rabbit Creative logo"
            className={`h-10 md:h-12 w-auto transition-all duration-500 ease-out group-hover:scale-105 `}
            width={380}
            height={96}
            sizes="190px"
            priority
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-3 xl:gap-6">
          {barLinks.map((link) => {
            const current = link.external
              ? false
              : pathname === link.path ||
                (link.path === "/services" && pathname.startsWith("/services/")) ||
                (link.path === "/about" && pathname.startsWith("/about/")) ||
                (link.path === "/work" && pathname.startsWith("/work/"));
            const cls = `flex items-center min-h-11 min-w-11 justify-center text-base text-black underline-offset-[6px] decoration-2 brc-nav ${current ? "underline" : ""}`;
            if (link.path === "/services" || link.path === "/about") {
              return <BarMenu key={link.name} name={link.name} path={link.path} items={link.path === "/about" ? aboutLinks : serviceLinks} className={cls} pathname={pathname} />;
            }
            return (
              <li key={link.name}>
                {link.external ? (
                  <a href={link.path} target="_blank" rel="noopener noreferrer" className={cls}>
                    <span>{link.name}</span>
                  </a>
                ) : (
                  <Link href={link.path} aria-current={pathname === link.path ? "page" : undefined} className={cls}>
                    <span>{link.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <Link href="/contact" className="brc-btn hidden! lg:inline-flex!">
          Start a project
        </Link>

        {/* Drawer toggle: the word, as on the p42 phone. */}
        <button
          className={`lg:hidden relative z-[110] min-h-11 min-w-11 font-mono text-[13px] ${
            isDark ? "text-white" : "text-black"
          }`}
          ref={toggleRef}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="site-menu"
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Right-side drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[105] bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={close}
            />

            {/* Drawer panel */}
            <motion.div
              ref={panelRef}
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed top-0 right-0 h-full z-[106] bg-[#0B0B0B] w-72 flex flex-col pt-24 pb-12 px-10 border-l border-white/8 overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col gap-1">
                {links.map((link, i) => {
                  const isServices = link.name === "Services";
                  const isAbout = link.name === "About";
                  const isActive = isServices
                    ? pathname === link.path || pathname.startsWith("/services")
                    : isAbout
                    ? pathname === link.path || pathname.startsWith("/about/")
                    : pathname === link.path;

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.07, duration: 0.35 }}
                    >
                      {isServices ? (
                        renderSubMenu(
                          servicesExpanded,
                          () => setServicesExpanded(!servicesExpanded),
                          "Services",
                          "/services",
                          "All Services",
                          serviceLinks,
                          isActive
                        )
                      ) : isAbout ? (
                        renderSubMenu(
                          aboutExpanded,
                          () => setAboutExpanded(!aboutExpanded),
                          "About",
                          "/about",
                          "About Us",
                          aboutLinks,
                          isActive
                        )
                      ) : link.external ? (
                        <a
                          href={link.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={close}
                          className="block py-3 text-2xl font-black uppercase tracking-[0.07em] transition-colors text-white/50 hover:text-white"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.path}
                          onClick={close}
                          className={`block py-3 text-2xl font-black uppercase tracking-[0.07em] transition-colors ${
                            pathname === link.path
                              ? "text-[#8869fd]"
                              : "text-white/50 hover:text-white"
                          }`}
                        >
                          {link.name}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom contact hint */}
              <div className="mt-auto">
                <div className="border-t border-white/8 pt-8">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/25 mb-2">Get in touch</p>
                  <a
                    href="mailto:hello@blackrabbit-creative.com"
                    className="flex items-center min-h-11 text-[11px] text-white/40 hover:text-[#8869fd] transition-colors duration-300"
                    onClick={close}
                  >
                    hello@blackrabbit-creative.com
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}