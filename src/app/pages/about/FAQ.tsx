'use client'
import { motion } from "motion/react";
import Link from 'next/link';
import { useSEO } from "../../components/useSEO";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Accordion } from "../../components/Accordion";
import { Numeral, PageFoot, RunningHead } from "../../components/GuidePage";
import { faqData } from "../../data/faq";

export default function FAQ() {
  useSEO({
    title: "FAQ | Black Rabbit Creative — Branding & Design Studio Portsmouth NH",
    description:
      "Frequently asked questions about Black Rabbit Creative's branding, packaging design, logo design, creative direction, pricing, and project process. A studio in Portsmouth, NH.",
    canonical: "/about/faq",
  });

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">
      {/* ─── HERO ─── */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-28 lg:pt-32 pb-14 lg:pb-20">
        <Link
          href="/about"
          className="brc-hit inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/40 hover:text-[#8869fd] transition-colors mb-10"
        >
          <ArrowLeft size={12} /> About
        </Link>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="block text-[11px] uppercase tracking-[0.35em] text-[#8869fd] mb-10"
        >
          Frequently Asked Questions
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="brc-display font-black uppercase"
          style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", lineHeight: 0.9 }}
        >
          Got <em className="not-italic text-[#8869fd]">questions?</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg leading-[1.5] max-w-[38em] mt-8"
        >
          Everything you need to know about working with Black Rabbit Creative — from our process and pricing to getting started on your next project.
        </motion.p>
      </section>

      {/* ─── FAQ CATEGORIES ─── */}
      {faqData.map((category, catIdx) => (
        <section
          key={category.title}
          className={`py-7 ${catIdx % 2 === 0 ? "bg-white text-[#0B0B0B]" : ""}`}
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
            <RunningHead n={String(catIdx + 1).padStart(2, "0")} title="Frequently Asked Questions" />
            <div className="grid lg:grid-cols-12 gap-x-6 gap-y-8 mt-5 mb-12 lg:mb-14">
              <div className="lg:col-span-5 flex lg:flex-col items-start justify-between gap-8">
                <h2 className="font-black uppercase" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
                  {category.title}
                </h2>
                <span className="hidden sm:block"><Numeral n={String(catIdx + 1).padStart(2, "0")} /></span>
              </div>
              <div className="lg:col-span-7">
                <Accordion items={category.items} idPrefix={`faq-${catIdx}`} />
              </div>
            </div>
            <PageFoot n={String(catIdx + 1).padStart(2, "0")} />
          </div>
        </section>
      ))}

      {/* ─── CTA ─── */}
      <section className="py-7">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <RunningHead n={String(faqData.length + 1).padStart(2, "0")} title="Get in touch" />
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-black uppercase max-w-[9em] mt-8 mb-8"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}
          >
            Still have <em className="not-italic text-[#8869fd]">questions?</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg leading-[1.5] mb-8 max-w-[34em]"
          >
            Reach out directly — we're happy to answer anything about our services, process, or how we can help your brand.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="group brc-btn"
            >
              <span className="relative z-10 flex items-center gap-3">
                Get in touch <ArrowRight size={14} />
              </span>
            </Link>
          </motion.div>
          <div className="mt-12 lg:mt-16"><PageFoot n={String(faqData.length + 1).padStart(2, "0")} /></div>
        </div>
      </section>
    </div>
  );
}