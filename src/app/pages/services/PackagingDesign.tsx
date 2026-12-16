'use client'
import { TaggedPhoto } from "../../components/GuidePage";
import { motion, AnimatePresence } from "motion/react";
import Link from 'next/link';
import { useSEO } from "../../components/useSEO";
import { OtherServices, ServiceHero } from "../../components/ServiceParts";
import { ArrowLeft, ArrowRight, Check, X, ZoomIn } from "lucide-react";
const canImg = "/assets/50e23837cf920f2e5faee0e0a19273c2909f747d.png";
const sequoiaFlatImg = "/assets/b7de3e886507c7e33eb8252454dbcec51cdc2204.png";
const sequoiaPeachBoxImg = "/assets/7cc4ef53f0c695cab640f42b7d8c6b0c3607ef03.png";
const wetBoxImg = "/assets/6a9e50f522155b75baf5e7ef9d9c159116527921.png";
const sequoiaStickerImg = "/assets/1c758d31953945aeec19b258d4bc1d6a7e3c4bf5.png";
const sequoiaCardsImg = "/assets/7bc99b336cbc03d7e4369c8cef3f7082af1b991e.png";
const sequoiaEnvelopeImg = "/assets/e59bd461e7a2b9e94bf8ac62572f7930d054b830.png";
const peachBoxImg = "/assets/c623085a0fa6b8d6f06c6c8a1164e462be62b41c.png";
const staySafeImg = "/assets/9224ae1519040450d99ad7ef61a74d4a48844b14.png";
import React from "react";

const focusPoints = [
  "Distinctive on shelf",
  "Aligned with your brand identity",
  "Clear and easy to navigate",
  "Print-ready and production-aware",
  "Built to scale across product lines",
];

const services = [
  "Product packaging design",
  "Label systems",
  "Can and bottle labels",
  "Retail box design",
  "Packaging line extensions",
  "Print production setup",
  "Prepress and file preparation",
];

const bestFit = [
  "Breweries and beverage brands",
  "Food and specialty product businesses",
  "Beauty and wellness products",
  "Boutique retail brands",
  "Businesses preparing for retail placement",
];

const workItems = [
  {
    src: "/assets/work/elm-city-cans/peachy-keene-set.webp",
    alt: "Elm City Brewing Peachy Keene peach kölsch cans, front and back, with illustrated peaches",
    name: "Elm City Brewing",
    label: "Peachy Keene Can Label",
    bg: "bg-[#0B0B0B]",
    award: false,
  },
  {
    src: "/assets/work/elm-city-cans/keene-kolsch.webp",
    alt: "Elm City Brewing Keene Kölsch can with hand-drawn lettering",
    name: "Elm City Brewing",
    label: "Keene Kölsch Can Label",
    bg: "bg-[#0B0B0B]",
    award: false,
  },
  {
    src: "/assets/work/elm-city-cans/peachy-keene.webp",
    alt: "Elm City Brewing Peachy Keene can, two illustrated peaches on a branch",
    name: "Elm City Brewing",
    label: "Peachy Keene, Front",
    bg: "bg-[#0B0B0B]",
    award: false,
  },
  {
    src: "/assets/work/elm-city-cans/keene-kolsch-set.webp",
    alt: "Elm City Brewing Keene Kölsch cans, front and back, with an illustrated squirrel",
    name: "Elm City Brewing",
    label: "Keene Kölsch, Front and Back",
    bg: "bg-[#0B0B0B]",
    award: false,
  },
  {
    src: sequoiaFlatImg,
    alt: "Sequoia Sex Toys – box flat design with floral pattern",
    name: "Sequoia Sex Toys",
    label: "Retail Box Design",
    bg: "bg-[#5a2d82]",
    award: false,
  },
  {
    src: sequoiaPeachBoxImg,
    alt: "Sequoia – For Your Peach gift box packaging",
    name: "Sequoia Sex Toys",
    label: "Gift Box Packaging",
    bg: "bg-[#3a2a52]",
    award: false,
  },
  {
    src: wetBoxImg,
    alt: "WET & Tame the Beast Personal Lubricant – full product box line",
    name: "Sequoia Sex Toys",
    label: "Product Box Design",
    bg: "bg-[#4a2060]",
    award: false,
  },
  {
    src: sequoiaStickerImg,
    alt: "Sequoia – branded box with sticker roll",
    name: "Sequoia Sex Toys",
    label: "Packaging & Stickers",
    bg: "bg-[#5a2d82]",
    award: false,
  },
  {
    src: sequoiaCardsImg,
    alt: "Sequoia – thank you card suite spread",
    name: "Sequoia Sex Toys",
    label: "Insert Card Suite",
    bg: "bg-[#3a2a52]",
    award: false,
  },
  {
    src: sequoiaEnvelopeImg,
    alt: "Sequoia – branded envelope with illustrated liner",
    name: "Sequoia Sex Toys",
    label: "Branded Envelope",
    bg: "bg-[#4a2060]",
    award: false,
  },
  {
    src: peachBoxImg,
    alt: "Sequoia – For Your Peach gift box open with tissue paper",
    name: "Sequoia Sex Toys",
    label: "Gift Box Mockup",
    bg: "bg-[#3a1f5a]",
    award: false,
  },
  {
    src: staySafeImg,
    alt: "Sequoia – Stay Safe condom wrapper duo",
    name: "Sequoia Sex Toys",
    label: "Condom Packaging",
    bg: "bg-[#3a1a5c]",
    award: false,
  },
];

export default function PackagingDesign() {
  useSEO({
    title: "Packaging Design | Craft Beer Labels & CPG Packaging | Black Rabbit Creative, Portsmouth NH",
    description: "Award-winning packaging design by Black Rabbit Creative in Portsmouth, New Hampshire — craft beer labels, CPG product packaging, retail box design, and label systems for brands across New England. GDUSA 2025 award winner.",
    canonical: "/services/packaging-design",
  });

  const [lightbox, setLightbox] = React.useState<number | null>(null);

  const closeLightbox = () => setLightbox(null);

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">

      {/* ─── HERO ─── */}
      <ServiceHero
        title={<>Packaging<br />Design</>}
        lead="Packaging designed to stand out — and sell."
        actions={<><Link href="/contact" className="brc-btn">Start a project <ArrowRight size={14} /></Link></>}
        photo="pool"
        alt="A lit fountain in an empty square at night"
        position="center 52%"
      >
        <img
          src="/assets/brand/ear-tag-11-marker.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute h-auto w-[clamp(100px,13vw,190px)] right-[8%] bottom-[8%]"
          style={{ transform: "rotate(7deg)" }}
        />
      </ServiceHero>

      {/* ─── INTRO ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

          {/* Left: copy */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[1.0] mb-8"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Seconds to{" "}
              <em className="not-italic brc-mark">impress.</em>
            </h2>
            <p className="text-lg leading-[1.5] mb-6">
              In competitive retail environments, packaging has seconds to make an impression. Strong packaging doesn't just look good — it communicates clearly, builds trust, and helps your product stand apart on crowded shelves.
            </p>
            <p className="text-lg leading-[1.5]">
              At Black Rabbit Creative, packaging is approached strategically and thoughtfully. Every design balances visual impact with real-world functionality, ensuring your product not only catches attention but holds it.
            </p>
          </motion.div>

          {/* Right: featured work — beer can with award badge */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="relative flex justify-center">
              <div className="w-4/5">
                <div className="relative overflow-hidden bg-[#1a2a1a]" style={{ aspectRatio: "1/1" }}>
                  <img
                    src={canImg}
                    alt="Granite Roots Brewing Cheshire Czech Lager — award-winning packaging design by Black Rabbit Creative"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Caption */}
                <div className="flex items-center justify-between bg-[#0B0B0B] text-white px-5 py-3.5">
                  <span className="text-base">Granite Roots Brewing</span>
                  <span className="text-base text-white">GDUSA 2025</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOCUS + SERVICES INCLUDE ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* What We Focus On */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3
              className="font-black uppercase tracking-[0.07em] leading-[1.0] mb-10"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Design that{" "}
              <em className="not-italic brc-mark">works.</em>
            </h3>
            <p className="text-lg leading-[1.5] mb-8">
              We design packaging that is:
            </p>
            <ul className="space-y-4 mb-8">
              {focusPoints.map((point, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                >
                  <Check size={13} className="text-[#8869fd] shrink-0 mt-0.5" />
                  <span className="text-[#0B0B0B] text-base leading-[1.5]">{point}</span>
                </motion.li>
              ))}
            </ul>
            <p className="text-lg leading-[1.5]">
              Whether you're launching a new product or refining an existing line, the goal is the same: packaging that works as hard as your product does.
            </p>
          </motion.div>

          {/* Right column: Services + Best Fit */}
          <div className="flex flex-col gap-14">

            {/* Services Include */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h3 className="font-black uppercase text-[2.5rem] mb-6">Services Include</h3>
              <div className="space-y-0 border-t border-[#0B0B0B]">
                {services.map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-4 py-4 border-b border-[#0B0B0B]"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                  >
                    <span className="text-lg leading-snug">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Best Fit */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 className="font-black uppercase text-[2.5rem] mb-6">Best Fit Clients</h3>
              <ul className="">
              {bestFit.map((item) => (
                <li key={item} className="border-t border-[#0B0B0B] py-3 text-lg leading-snug">{item}</li>
              ))}
            </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── SELECTED WORK ─── */}
      <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1312px] mx-auto">

          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[0.95]"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Packaging in{" "}
              <em className="not-italic text-[#8869fd]">the wild.</em>
            </h2>
          </motion.div>

          {/* Work grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {workItems.map((item, i) => (
              <motion.div
                key={i}
                className="relative overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.7 }}
                onClick={() => setLightbox(i)}
              >
                <div className={`${item.bg} relative overflow-hidden`} style={{ aspectRatio: "4/3" }}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/40 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  {item.award && (
                    <div className="absolute top-2 left-2 bg-[#0B0B0B]/90  px-2 py-1 border border-[#0B0B0B]/50">
                      <span className="text-base text-white">GDUSA 2025</span>
                    </div>
                  )}
                </div>
                <div className="py-2.5 border-t border-[#F4F1EA] text-white">
                  <span className="block text-base font-bold">{item.name}</span>
                  <span className="block text-base">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-12">
            <Link href="/work/granite-roots-brewing" className="brc-btn">See the award-winning label <ArrowRight size={14} /></Link>
            <Link href="/work" className="brc-btn-2">See all work</Link>
          </div>
        </div>
      </section>

      {/* ─── LIGHTBOX ─── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#0B0B0B]/95 backdrop-blur-md" />

            {/* Close button */}
            <button
              className="absolute top-5 right-5 z-10 w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Close"
              onClick={closeLightbox}
            >
              <X size={22} />
            </button>

            {/* Prev / Next */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Previous"
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + workItems.length) % workItems.length); }}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Next"
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % workItems.length); }}
            >
              <ArrowRight size={20} />
            </button>

            {/* Image */}
            <motion.div
              key={lightbox}
              className="relative z-10 flex flex-col items-center max-h-full"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="max-h-[80vh] max-w-[90vw] md:max-w-[60vw]">
                <img
                  src={workItems[lightbox].src}
                  alt={workItems[lightbox].alt}
                  className="max-h-[80vh] max-w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between w-full bg-[#0B0B0B] px-5 py-3 border-t border-[#F4F1EA] mt-0">
                <span className="text-base">{workItems[lightbox].name}</span>
                <span className="text-base text-[#8869fd]">{workItems[lightbox].label}</span>
              </div>
              <div className="hidden lg:flex flex-wrap justify-center mt-2">
                {workItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(i)}
                    className="group flex items-center justify-center w-11 h-11"
                    aria-label={`Go to image ${i + 1}`}
                    aria-current={i === lightbox ? "true" : undefined}
                  >
                    <span className={`block h-1.5 transition-all duration-200 ${i === lightbox ? "w-4 bg-white" : "w-1.5 bg-white/40 group-hover:bg-white/70"}`} />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── OUR APPROACH ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[1.0] mb-8"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Strategy first,{" "}
              <em className="not-italic brc-mark">always.</em>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="space-y-0 border-t border-[#0B0B0B] mt-2">
              {[
                {
                  title: "Understand",
                  desc: "Every packaging project begins with understanding your product, audience, and retail environment.",
                },
                {
                  title: "Concept",
                  desc: "We develop design concepts that balance shelf impact with clarity and brand cohesion.",
                },
                {
                  title: "Refine",
                  desc: "Iterative refinement ensures the design works at every scale — from thumbnail to shelf.",
                },
                {
                  title: "Deliver",
                  desc: "Print-ready files, prepress checks, and production support — ready for the real world.",
                },
              ].map((step, i) => (
                <motion.div
                  key={step.title}
                  className="flex gap-8 py-8 border-b border-[#0B0B0B]"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div>
                    <h3 className="text-[2rem] font-black uppercase mb-2">{step.title}</h3>
                    <p className="text-sm text-lg leading-[1.5]">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-lg leading-[1.5] mt-8">
              The result is packaging that feels intentional, distinctive, and ready for the real world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-6 md:px-12 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1312px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-12"
          >
            <div>
              <p className="text-lg mb-4">Ready to begin?</p>
              <h2
                className="font-black uppercase tracking-[0.07em] leading-[0.92]"
                style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}
              >
                Elevate your<br />
                <em className="not-italic text-[#8869fd]">packaging.</em>
              </h2>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
              <p className="text-lg leading-[1.5] max-w-sm lg:text-right">
                Let's create something your customers can't ignore.
              </p>
              <Link
                href="/contact"
                className="group brc-btn"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start a project <ArrowRight size={13} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <TaggedPhoto name="sunset" alt="Low sun over a quiet path, with long shadows" position="center 70%" word="Pick me" marks={["burst", "dots"]} rotate={-6} place="left-[9%] bottom-[14%]" />

      {/* ─── OTHER SERVICES ─── */}
      <OtherServices
        items={[
          { label: "Brand Identity Design", to: "/services/brand-identity" },
          { label: "Logo Design", to: "/services/logo-design" },
          { label: "Graphic Design & Illustration", to: "/services/graphic-design" },
        ]}
      />
    </div>
  );
}