'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Scratch } from './GuidePage'
const rabbitLogo = "/assets/Black_Rabbitv3-16.png";

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/black.rabbit.creative" },
  { name: "Facebook", href: "https://www.facebook.com/blackrabbitcreative" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/blackrabbitcreative" },
];

const footerLinks = [
  { name: "Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  // FAQ and Press & Awards previously appeared only in the slide-out menu,
  // which is conditionally rendered — so they had no inbound link in the
  // served HTML and were effectively orphaned from crawlers.
  { name: "FAQ", path: "/about/faq" },
  { name: "Press & Awards", path: "/about/press-awards" },
  { name: "Collaborators", path: "/about/collaborators" },
  { name: "Contact", path: "/contact" },
];

// Constant Contact's embed widget was removed: it pulled in Google reCAPTCHA
// and the account's pop-up form, which rendered as stray white bars and added
// heavy third-party JS to every page. This is the clean, accessible markup;
// wire its action to a hosted CC signup URL (or a route handler) to submit.
function NewsletterSignup() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
      {/* The placeholder is not an accessible name — it vanishes on input and
          screen readers treat it inconsistently. Real label, visually hidden. */}
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        className="brc-field flex-1"
      />
      <button className="group brc-btn whitespace-nowrap">
        Subscribe
        <ArrowUpRight size={13} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* CTA Band */}
      {/* The mock's closing page: display-size line, open Ink, one scratch. */}
      <div className="relative border-b border-white/15">
        <Scratch mark="06" className="hidden md:block w-[300px] right-[2%] -top-6" />
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-14 lg:pt-24 pb-12 lg:pb-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <h2
            className="brc-display font-black uppercase"
            style={{ fontSize: "clamp(4.25rem, 12vw, 11rem)", lineHeight: 0.9 }}
          >
            Let's work <br />
            together.
          </h2>
          <Link
            href="/contact"
            className="group brc-btn"
          >
            Start a project
            <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Constant Contact Inline Form */}
      <div className="border-b border-white/15 py-12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid md:grid-cols-12 gap-6 items-center">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#8869fd] md:col-span-4">Stay in the Loop</h3>
          <div className="md:col-span-8 md:justify-self-end w-full max-w-xl">
            <NewsletterSignup />
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-14 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-3 gap-y-12 mb-14">
          {/* Logo + tagline */}
          <div className="lg:col-span-3 border-t-[3px] border-[#F4F1EA] pt-4 lg:pr-6">
            <Image
              src={rabbitLogo}
              alt="Black Rabbit Creative logo"
              className="h-10 w-auto mb-6"
              width={380}
              height={96}
              sizes="158px"
              loading="lazy"
            />
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Brand identity, logo design, graphic design &amp; packaging
              design studio in Portsmouth, NH — specializing in product-based
              businesses and visual identity systems for bold brands
              across New England.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 border-t-[3px] border-[#F4F1EA] pt-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#8869fd] mb-5">Navigation</h3>
            <div className="flex flex-col">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Specialties — niche keyword links for SEO */}
          <div className="lg:col-span-2 border-t-[3px] border-[#F4F1EA] pt-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#8869fd] mb-5">Specialties</h3>
            <div className="flex flex-col">
              <Link href="/services/brand-identity" className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors">Brand Identity Design</Link>
              <Link href="/services/packaging-design" className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors">Packaging Design</Link>
              <Link href="/services/brewery-branding" className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors">Brewery Branding</Link>
              <Link href="/services/logo-design" className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors">Logo Design</Link>
              <Link href="/services/graphic-design" className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors">Graphic Design</Link>
            </div>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 border-t-[3px] border-[#F4F1EA] pt-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#8869fd] mb-5">Connect</h3>
            <div className="flex flex-col">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {s.name}
                </a>
              ))}
              <a
                /* Was a giveratings.com page that now 404s. Points at the
                   Google Business Profile review form instead — the same link
                   the Contact page uses, and where the existing reviews live. */
                href="https://g.page/r/CVgPQVm1INAxEAE/review"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center min-h-11 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Leave a Review
              </a>
            </div>
          </div>

          {/* Studio */}
          <div className="lg:col-span-3 border-t-[3px] border-[#F4F1EA] pt-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#8869fd] mb-5">Contact</h3>
            <div className="flex flex-col text-sm text-gray-400">
              <a href="mailto:hello@blackrabbit-creative.com" className="flex items-center min-h-11 hover:text-white transition-colors">hello@blackrabbit-creative.com</a>
              <a href="tel:8024160905" className="flex items-center min-h-11 hover:text-white transition-colors">802-416-0905</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-xs text-gray-500 tracking-wide">
            &copy; {new Date().getFullYear()} Black Rabbit Creative. All rights reserved.
          </span>
          {/* The admin link was public here; it's reachable at /admin directly.
              Privacy and Terms were href="#" placeholders and are dropped until
              there are real pages to point at. */}
          <span className="text-xs text-gray-500 tracking-wide">
            Portsmouth, New Hampshire
          </span>
        </div>
      </div>
    </footer>
  );
}