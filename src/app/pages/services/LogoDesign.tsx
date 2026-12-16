'use client'
import { TagWord } from "../../components/TagWord";
import { motion, AnimatePresence } from "motion/react";
import Link from 'next/link';
import { useSEO } from "../../components/useSEO";
import { OtherServices, ServiceHero } from "../../components/ServiceParts";
import { NameCheck } from "./NameCheck";
import { LogoTypes } from "./LogoTypes";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
const kapiloffLogo = "/assets/dac533663b508268f043b4fa54db52f02c04b87c.png";
const hendricksLogo = "/assets/f1c91b1c74eea1db011e92c7ccbc33ab4d2367e3.png";
const novaLogo = "/assets/e312a94d37336f32774b6a79ae7fe18a0aa10c91.png";
const wildMocktailsLogo = "/assets/685fa1794cb357a4dcf82c129c9189b4da1af472.png";
const basicBalanceLogo = "/assets/700e6be5ebf8a0e2924550b263c23c2bf13325a0.png";
const sequoiaLogo = "/assets/ee86d18b3d5cd3d334334dace81a750418f87f47.png";
const calentonLogo = "/assets/df5caeefc604f30141dac9c5cfa2e7bfeccfa457.png";
const nyfbLogo = "/assets/b9f2ef1f88bc1f9be9a6218d97ac0ffd61ac279a.png";
const lobsterLabLogo = "/assets/9c86fcd1543696ac99e58187ed9599e5c1d65a16.png";
const shamrockLogo = "/assets/47ebd0de1bd734fa7b804aaf2bbfd9feb5cabf05.png";
import monadnockLogo from "../../../imports/MB_RGB_Primary_Mt_Troy_26.png";

const logos = [
  { src: monadnockLogo,     alt: "Monadnock Berries logo",                        name: "Monadnock Berries",         year: "2026", maxW: "360px", maxH: "260px", nudge: "0px"   },
  { src: kapiloffLogo,      alt: "Kapiloff Insurance logo",                       name: "Kapiloff Insurance",       year: "2023", maxW: "432px", maxH: "240px", nudge: "0px"   },
  { src: wildMocktailsLogo, alt: "Wild Mocktails logo",                           name: "Wild Mocktails",            year: "2025", maxW: "408px", maxH: "240px", nudge: "0px"   },
  { src: hendricksLogo,     alt: "Hendrick's Lutherie logo",                      name: "Hendrick's Lutherie",       year: "2025", maxW: "360px", maxH: "240px", nudge: "0px"   },
  { src: novaLogo,          alt: "Nova Dermatology Specialists logo",             name: "Nova Dermatology",          year: "2024", maxW: "520px", maxH: "240px", nudge: "0px"   },
  { src: basicBalanceLogo,  alt: "Basic Balance Acupuncture logo",                name: "Basic Balance Acupuncture", year: "2025", maxW: "360px", maxH: "240px", nudge: "0px"   },
  { src: sequoiaLogo,       alt: "Sequoia Sex Toys logo",                         name: "Sequoia Sex Toys",          year: "2024", maxW: "360px", maxH: "240px", nudge: "0px"   },
  { src: calentonLogo,      alt: "Calentón Mexican Hot Sauce logo",               name: "Calentón Hot Sauce",        year: "2025", maxW: "320px", maxH: "240px", nudge: "0px"   },
  { src: nyfbLogo,          alt: "New York Fresh Bagels logo",                    name: "New York Fresh Bagels",     year: "2025", maxW: "720px", maxH: "360px", nudge: "-40px" },
  { src: lobsterLabLogo,    alt: "Lobster Lab logo",                              name: "Lobster Lab",               year: "2024", maxW: "300px", maxH: "240px", nudge: "0px"   },
  { src: shamrockLogo,      alt: "Cheshire Children's Museum Shamrock 5K logo",  name: "Cheshire Children's Museum — Shamrock 5K & Family Day", year: "2025", maxW: "300px", maxH: "240px", nudge: "0px" },
];

export default function LogoDesign() {
  useSEO({
    title: "Logo Design | Black Rabbit Creative, Portsmouth NH",
    description: "Custom logo design by Black Rabbit Creative in Portsmouth, New Hampshire — distinctive, versatile marks engineered to become the lasting face of your brand across New England.",
    canonical: "/services/logo-design",
  });

  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setSlideDir(1);
    setActiveSlide((prev) => (prev + 1) % logos.length);
  }, []);

  const prev = useCallback(() => {
    setSlideDir(-1);
    setActiveSlide((prev) => (prev - 1 + logos.length) % logos.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!paused) next();
    }, 4000);
    return () => clearInterval(interval);
  }, [next, paused]);

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">

      {/* ─── HERO ─── */}
      <ServiceHero
        title={<>Logo Design</>}
        lead={
          <>
            <strong className="block text-2xl lg:text-3xl leading-tight mb-3">Distinctive marks built with purpose.</strong>
            Simple, memorable, and built to last across every medium — from a business card to a billboard.
          </>
        }
        actions={<><Link href="/contact" className="brc-btn">Start a project <ArrowRight size={14} /></Link></>}
        layout="band"
        photo="lights"
        alt="Round metal sculptures lit from inside, against a black night"
        position="center 48%"
      >
        <div className="absolute left-[6%] bottom-[14%]">
          <TagWord word="by hand" marks={["swirl"]} rotate={-5} style={{ fontSize: "clamp(3.25rem, 9vw, 8.5rem)" }} />
        </div>
      </ServiceHero>

      {/* ─── WHAT IT IS + SELECTED WORK ─── */}
      <section className="bg-white text-[#0B0B0B]">
        <div className="px-6 md:px-12 lg:px-16 py-20 md:py-28 max-w-[1312px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

            {/* Left: copy */}
            <div>
              <motion.h3
                className="font-black uppercase tracking-[0.07em] leading-[0.95] mb-12"
                style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                A smart place{" "}
                <em className="not-italic brc-mark">to begin.</em>
              </motion.h3>

              <motion.div
                className="grid sm:grid-cols-2 gap-x-6 gap-y-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <p className="text-base leading-[1.5]">
                  Not every business is ready for a full brand identity — but that doesn't mean you should settle for generic design. A professionally crafted logo is a smart place to begin.
                </p>
                <p className="text-base leading-[1.5]">
                  It establishes the tone for your future branding, marketing, and design work — which is why a thoughtful, strategic approach from the start makes a meaningful difference.
                </p>
                <p className="text-base leading-[1.5]">
                  Your logo is often the first visual touchpoint for your brand. Done well, it creates recognition, builds credibility, and sets the foundation for everything that follows.
                </p>
                <p className="text-base leading-[1.5]">
                  At Black Rabbit Creative, every logo is designed to be distinctive, versatile, and built to last — combining custom typography, considered color, and refined visual detail.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-10"
              >
                <Link
                  href="/work/monadnock-berries"
                  className="brc-hit group inline-flex items-center gap-2 text-base text-[#8869fd] hover:text-[#0B0B0B] transition-colors duration-300"
                >
                  See a Logo Case Study — Monadnock Berries
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            </div>

            {/* Right: slideshow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-base text-[#8869fd]">Selected Work</span>
                <span className="text-base">
                  {activeSlide + 1} / {logos.length}
                </span>
              </div>

              {/* Slideshow */}
              <div
                className="relative overflow-hidden bg-[#F4F1EA] select-none"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                {/* Logo stage */}
                <div className="relative flex items-center justify-center" style={{ minHeight: "320px" }}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeSlide}
                      className="absolute inset-0 flex items-center justify-center px-20 py-12"
                      initial={{ opacity: 0, x: slideDir * 60 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: slideDir * -60 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <img
                        src={typeof logos[activeSlide].src === "string" ? logos[activeSlide].src : logos[activeSlide].src.src}
                        alt={logos[activeSlide].alt}
                        className="object-contain"
                        style={{ maxWidth: logos[activeSlide].maxW, maxHeight: logos[activeSlide].maxH, width: "100%", transform: `translateY(${logos[activeSlide].nudge})` }}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Prev / Next */}
                <button
                  onClick={prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center border border-[#0B0B0B] bg-white text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#F4F1EA] transition-colors duration-300"
                  aria-label="Previous"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center border border-[#0B0B0B] bg-white text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#F4F1EA] transition-colors duration-300"
                  aria-label="Next"
                >
                  <ChevronRight size={14} />
                </button>

                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0B0B0B]/6">
                  {!paused && (
                    <motion.div
                      key={`bar-${activeSlide}`}
                      className="h-full bg-[#0B0B0B]"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.5, ease: "linear" }}
                    />
                  )}
                </div>
              </div>

              {/* Caption bar */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`caption-${activeSlide}`}
                  className="flex items-center justify-between bg-[#0B0B0B] text-white px-5 py-3.5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-base">{logos[activeSlide].name}</span>
                  <span className="text-base">{logos[activeSlide].year}</span>
                </motion.div>
              </AnimatePresence>

              {/* Dot indicators */}
              {/* Eleven 44 px targets do not fit across a phone. There the arrows
                  (44 px) do the moving and this says where you are. */}
              <p className="lg:hidden mt-5 text-center text-[13px] uppercase" aria-hidden="true">
                {activeSlide + 1} / {logos.length}
              </p>
              <div className="hidden lg:flex flex-wrap items-center justify-center mt-5">
                {logos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setSlideDir(i > activeSlide ? 1 : -1); setActiveSlide(i); }}
                    /* The dot stays small; the button around it is the 44x44
                       tap target p41 asks for. */
                    className="flex items-center justify-center w-11 h-11"
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === activeSlide ? "true" : undefined}
                  >
                    <span
                      className={`block transition-all duration-300 ${
                        i === activeSlide
                          ? "w-5 h-1.5 bg-[#0B0B0B]"
                          : "w-1.5 h-1.5 bg-[#0B0B0B]/15 hover:bg-[#0B0B0B]/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── LOGO PACKAGE ─── */}
      <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1312px] mx-auto">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-12 lg:mb-16"
          >
            <div className="lg:col-span-5">
              <p className="text-lg mb-4">Logo Package</p>
              <h2
                className="font-black uppercase tracking-[0.07em] leading-[0.95]"
                style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
              >
                Your Brand's{" "}
                <em className="not-italic text-[#8869fd]">Starting Point.</em>
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-end gap-6">
              <p className="text-lg md:text-xl leading-[1.5]">
                A focused three-stage process to get you a strong, ownable logo — without a full brand
                rebuild. Same thinking we bring to comprehensive projects, scoped to fit a logo.
              </p>
              <div className="flex items-center gap-6 text-base">
                <span>
                  Total Timeframe:{" "}
                  <span className="text-white">5 weeks</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Three stages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-3 gap-y-10 mb-12 lg:mb-16">
            {[
              {
                title: "Mood Boards",
                weeks: "2 weeks",
                body:
                  "You choose from three directions before any logo sketches happen. Each one tells a different story about who you are, with the reasons behind it.",
              },
              {
                title: "Logo Design Presentation",
                weeks: "2 weeks",
                body:
                  "You'll receive 3 logo variations (full mark, icon, horizontal) in all file formats (AI, PNG, PDF), along with font pairings and color palette guidance. Each presentation includes 2 rounds of revisions.",
              },
              {
                title: "Offboarding",
                weeks: "1 week",
                body:
                  "Final files, a usage sheet and a handover call.",
              },
            ].map((stage, i) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-t-[3px] border-[#F4F1EA] pt-4 pr-5 flex flex-col gap-4"
              >
                <h3 className="text-[2rem] lg:text-[2.5rem] font-black uppercase">
                  {stage.title}
                </h3>
                <p className="text-lg font-bold">{stage.weeks}</p>
                <p className="text-base leading-[1.5]">
                  {stage.body}
                </p>
              </motion.div>
            ))}
          </div>

          {/* What you get + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <h3 className="font-black uppercase text-[2.5rem] mb-6">What you get</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {[
                  "3 logo variations (full, icon, horizontal)",
                  "All file formats (AI, PNG, PDF)",
                  "Font pairings & color palette",
                  "2 rounds of revisions",
                  "Usage sheet: clear space, smallest size, what not to do",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm md:text-base text-lg leading-[1.5]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F4F1EA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 border-t-[3px] border-[#F4F1EA] pt-5 flex flex-col gap-5"
            >
              <p className="text-base leading-[1.5]">
                This package is perfect if you already know your brand direction and just need a
                strong, ownable mark. If you need deeper brand strategy first, consider our{" "}
                <Link
                  href="/services/brand-identity"
                  className="text-[#8869fd] hover:text-white underline underline-offset-4 decoration-[#5b3fd6]/40 hover:decoration-white transition-colors duration-300"
                >
                  full brand identity package
                </Link>.
              </p>
              <Link
                href="/contact"
                className="group brc-btn"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Inquire about this package <ArrowRight size={13} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <NameCheck />

      {/* ─── NINE TYPES OF LOGOS (interactive) ─── */}
      <LogoTypes />

      {/* ─── OTHER SERVICES ─── */}
      <OtherServices
        items={[
          { label: "Brand Identity Design", to: "/services/brand-identity" },
          { label: "Packaging Design", to: "/services/packaging-design" },
          { label: "Graphic Design & Illustration", to: "/services/graphic-design" },
        ]}
      />
    </div>
  );
}