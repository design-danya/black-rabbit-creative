'use client'
import { TaggedPhoto } from "../../components/GuidePage";
import { motion } from "motion/react";
import Link from 'next/link';
import { useSEO } from "../../components/useSEO";
import { OtherServices, ServiceHero } from "../../components/ServiceParts";
import { NameCheck } from "./NameCheck";
import { SignsItsTime } from "./SignsItsTime";
import { BrandProcess } from "./BrandProcess";
import { TouchpointsWheel } from "./TouchpointsWheel";
import { StateOfBrandChart } from "./StateOfBrandChart";
import { ArrowRight, Check, Clock, DollarSign } from "lucide-react";
import { Accordion } from "../../components/Accordion";
const sketchbookImg = "/assets/64f24a4d091804c95a77a759ece275d2b4458b22.png";
const senseImg = "/assets/eb19e6f509c3380dcf33a87840d5d7aad8341860.png";
const lobsterMenuImg = "/assets/03f18bfe8e04d5774abf120d1f3fad955b9c299e.png";
const lobsterHoodieImg = "/assets/3600427455a05045405b90350f411e3023b4f419.png";

/**
 * Shared terms shown under both packages. Same words on each card on purpose —
 * they are conditions of the engagement, not differentiators.
 */
const packageNotes = [
  "You choose from three directions, each with its reasons. The one you pick gets drawn, tested and finished.",
  "Start dates are held by a signed agreement and a cleared first payment — a signature alone doesn\u2019t hold a slot.",
];

const SCOPE_NOTE =
  "Works whether you\u2019re starting from scratch or already have a brand.";

type ProcessStep = { num: string; title: string; when?: string; desc: string };

type Package = {
  id: string;
  label: string;
  tagline: string;
  timeline: string;
  investment: string;
  recommended: boolean;
  processLabel: string;
  process: ProcessStep[];
  scopeNote: string;
  deliverables: string[];
  notes: string[];
  example: { label: string; href: string };
};

const packages: Package[] = [
  {
    id: "comprehensive",
    label: "Comprehensive Branding",
    tagline:
      "Strategy and design for businesses ready to stop looking like their competitors",
    timeline: "12 weeks",
    investment: "Quoted per project",
    recommended: true,
    processLabel: "Process",
    process: [
      {
        num: "1",
        title: "Research, Strategy & Direction",
        when: "Weeks 1–3",
        desc: "Audience, competitors, messaging, and three directions to choose from",
      },
      {
        num: "2",
        title: "Design Production",
        when: "Weeks 4–6",
        desc: "The full visual system, built and tested",
      },
      {
        num: "3",
        title: "Brand Presentation",
        when: "Weeks 7–8",
        desc: "One direction, fully realized",
      },
      {
        num: "4",
        title: "Guidelines & Delivery",
        when: "Weeks 9–12",
        desc: "Guidelines, final files, handover",
      },
    ],
    scopeNote: SCOPE_NOTE,
    deliverables: [
      "Brand strategy and presentation",
      "Complete logo system — primary, secondary, submarks",
      "6–10 hand-drawn illustrations and a pattern",
      "Color and type systems",
      "22-page brand guidelines, plus a 4-page quick reference",
      "Final files in AI, PDF and PNG — EPS and SVG on request",
      "Handover call",
      "8 rounds of revisions, two per stage",
    ],
    notes: packageNotes,
    example: {
      label: "See Elm City Brewing",
      href: "/work/elm-city-brewing",
    },
  },
  {
    id: "streamlined",
    label: "Streamlined Branding",
    tagline: "A complete identity for businesses who need clarity fast",
    timeline: "6 weeks",
    investment: "Quoted per project",
    recommended: false,
    processLabel: "Process — 2 weeks each",
    process: [
      {
        num: "1",
        title: "Mini Strategy & Mood Boards",
        desc: "Positioning, competitors, and three directions to choose from",
      },
      {
        num: "2",
        title: "Design & Logo Suite",
        desc: "Logo system, illustrations or pattern, color and type",
      },
      {
        num: "3",
        title: "Guidelines & Wrap-Up",
        desc: "Brand Guide, final files, handover",
      },
    ],
    scopeNote: SCOPE_NOTE,
    deliverables: [
      "Mini strategy presentation",
      "Logo suite — primary, secondary, mark",
      "3–5 illustrations or one pattern set",
      "Color palette and font pairings",
      "4-page Brand Guide",
      "Final files in AI, PDF and PNG — EPS and SVG on request",
      "Handover call",
      "6 rounds of revisions, two per stage",
    ],
    notes: packageNotes,
    example: {
      label: "See Fortified Motherhood",
      href: "/work/fortified-motherhood",
    },
  },
];

const starts = [
  {
    title: "From zero",
    body: "You only launch once. Start with research, choose from three directions with reasons, and launch looking like you've been here for years.",
    link: "See Fortified Motherhood",
    href: "/work/fortified-motherhood",
  },
  {
    title: "Grown past it",
    body: "You don't need a new logo. You need the one you have to work everywhere. I keep what people know, fix what fails and write down the rules.",
    link: "See Elm City Brewing",
    href: "/work/elm-city-brewing",
  },
  {
    title: "Outgrown it",
    body: "Your business changed. Catch up without losing the people who got you here. First we reposition the brand, then we roll it out in steps.",
    link: "See Monadnock Berries",
    href: "/work/monadnock-berries",
  },
];

const faqs = [
  {
    q: "What's the difference between Comprehensive and Streamlined?",
    a: "Comprehensive Branding runs 12 weeks and builds the whole system — strategy, a full logo system, custom illustration and pattern, and 22 pages of guidelines. Streamlined Branding runs 6 weeks and delivers a complete identity with a short brand guide. The question that decides it is who else will use the brand. If it's mostly you, choose Streamlined. If staff, printers and developers will use it too, choose Comprehensive.",
  },
  {
    q: "How long does each stage take?",
    a: "Streamlined runs three stages of two weeks each. Comprehensive is weighted differently — three weeks on research and direction, three on design production, two on presentation and four on guidelines and delivery. Either way you have time to review it properly.",
  },
  {
    q: "How many revisions do I get?",
    a: "Six rounds on Streamlined and eight on Comprehensive, two at each stage. You choose from three directions early on, then I develop the one you picked. If you need more rounds, I quote them first.",
  },
  {
    q: "How is pricing determined?",
    a: "Both packages are quoted per project, based on scope and complexity. Reach out and you will get a proposal with the work and the price written down. Payments are split by stage. A signed agreement and the first payment hold your start date.",
  },
  {
    q: "What do I need to prepare before we start?",
    a: "Not much. A brief overview of your business, your goals, and any brands you admire is a great starting point. I'll walk you through the rest at the start of the project.",
  },
];

export default function BrandIdentity() {
  useSEO({
    title: "Brand Identity Design | Black Rabbit Creative, Portsmouth NH",
    description: "Full brand identity design services from Black Rabbit Creative in Portsmouth, New Hampshire — strategy, logo systems, typography, color palettes, and comprehensive brand guidelines for businesses across New England.",
    canonical: "/services/brand-identity",
  });

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">

      {/* ─── HERO ─── */}
      <ServiceHero
        title={<>Brand<br />Identity<br />Design</>}
        lead="A complete brand system built from insight to execution — the strategic foundation and visual language your business needs to own its space."
        actions={<><Link href="/contact" className="brc-btn">Start a project <ArrowRight size={14} /></Link></>}
        photo="fountain"
        alt="A granite sculpture on the waterfront at night, under a full moon"
        position="62% 45%"
      >
        <img
          src="/assets/brand/ear-tag-08-marker.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute h-auto w-[clamp(100px,13vw,190px)] left-[7%] bottom-[8%]"
          style={{ transform: "rotate(-8deg)" }}
        />
      </ServiceHero>

      {/* ─── WHAT IT IS ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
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
              More than a logo.
              <br />A complete{" "}
              <em className="not-italic brc-mark">system.</em>
            </h2>
            <p className="text-lg leading-[1.5] mb-6">
              Your brand identity is the sum of every visual and verbal signal
              your business sends to the world. Done well, it works quietly and
              powerfully — building recognition, trust, and desirability over
              time.
            </p>
            <p className="text-lg leading-[1.5]">
              We create brand identities that are not just beautiful, but
              strategically engineered — designed to communicate the right
              things to the right people, and to endure.
            </p>
          </motion.div>

          <motion.div
            className="lg:col-span-7 overflow-hidden flex items-center justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {/* ── Lobster Lab editorial collage ── */}
            <div className="w-full flex flex-col gap-3">
              {/* Top row: large packaging shot + portrait hoodie side by side */}
              <div className="grid grid-cols-5 gap-3">
                {/* Packaging / menu spread — wide */}
                <motion.div
                  className="col-span-3 overflow-hidden"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <img
                    src={lobsterMenuImg}
                    alt="Lobster Lab menu design — restaurant branding by Black Rabbit Creative"
                    className="w-full h-full object-cover"
                    style={{ aspectRatio: "4/3" }}
                  />
                </motion.div>

                {/* Hoodie model — portrait */}
                <motion.div
                  className="col-span-2 overflow-hidden"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.32 }}
                >
                  <img
                    src={lobsterHoodieImg}
                    alt="Lobster Lab branded hoodie — merchandise design by Black Rabbit Creative"
                    className="w-full h-full object-cover object-top"
                    style={{ aspectRatio: "2/3" }}
                  />
                </motion.div>
              </div>

              {/* Bottom row: brand identity mockup full width */}
              <motion.div
                className="overflow-hidden"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.44 }}
              >
                <img
                  src={senseImg}
                  alt="Lobster Lab complete brand identity system — designed by Black Rabbit Creative"
                  className="w-full object-cover"
                  style={{ aspectRatio: "16/7" }}
                />
              </motion.div>

              {/* Label */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-base text-[#8869fd]">
                  Lobster Lab 2025
                </span>
                <span className="text-base">
                  Brand Identity
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── WHERE ARE YOU STARTING ─── the guide's three audiences, so a
          visitor can place themselves before comparing packages */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto">
          <h2 className="font-black uppercase mb-12 lg:mb-16" style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>
            Where are you starting?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-3 gap-y-12">
            {starts.map((s) => (
              <div key={s.title} className="border-t-[3px] border-[#0B0B0B] pt-4 pr-5 flex flex-col items-start gap-4">
                <h3 className="font-black uppercase text-[2rem] lg:text-[2.5rem] leading-none">{s.title}</h3>
                <p className="text-lg leading-[1.5]">{s.body}</p>
                <Link href={s.href} className="brc-hit mt-auto inline-flex items-center gap-2 text-base font-bold underline underline-offset-4">
                  {s.link} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS / PACKAGES ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto">

          {/* Header */}
          <motion.div
            className="mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[0.95] max-w-2xl"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              How we{" "}
              <em className="not-italic brc-mark">get there.</em>
            </h2>
          </motion.div>

          {/* Two package columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {packages.map((pkg, pi) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: pi * 0.12, duration: 0.7 }}
                className="relative flex flex-col bg-[#0B0B0B] text-white p-8 md:p-12"
              >
                {/* Recommended badge */}
                {pkg.recommended && (
                  <span className="absolute top-8 right-8 md:top-12 md:right-12 text-[13px] uppercase border border-[#F4F1EA] px-3 py-1">
                    Most Popular
                  </span>
                )}

                {/* Package name */}
                <div className="mb-8 pr-0 md:pr-28">
                  <h3
                    className="font-black uppercase tracking-[0.07em] leading-[1.0] mb-3"
                    style={{ fontSize: "clamp(2.25rem, 3.6vw, 3.25rem)", lineHeight: 0.95 }}
                  >
                    {pkg.label}
                  </h3>
                  <p className="text-base leading-[1.5]">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Meta: timeline + investment */}
                <div className="flex gap-6 mb-10 pb-10 border-b border-[#F4F1EA]">
                  <div className="flex items-center gap-2">
                    <Clock size={13} className="text-[#8869fd] shrink-0" />
                    <div>
                      <p className="text-base mb-0.5">
                        Timeline
                      </p>
                      <p className="text-sm font-bold uppercase tracking-[0.04em] text-white">
                        {pkg.timeline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign size={13} className="text-[#8869fd] shrink-0" />
                    <div>
                      <p className="text-base mb-0.5">
                        Investment
                      </p>
                      <p className="text-sm font-bold uppercase tracking-[0.04em] text-white">
                        {pkg.investment}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Process steps */}
                <div className="mb-10">
                  <p className="text-base mb-6">
                    {pkg.processLabel}
                  </p>
                  <div className="space-y-0">
                    {pkg.process.map((step) => (
                      <div
                        key={step.num}
                        className="flex gap-5 py-5 border-t border-[#F4F1EA]"
                      >
                        <div>
                          <p className="text-sm font-bold uppercase tracking-[0.06em] mb-1 text-white">
                            {step.title}
                            {step.when ? (
                              <span className="ml-2 font-normal normal-case text-base">
                                {step.when}
                              </span>
                            ) : null}
                          </p>
                          <p className="text-base leading-[1.5]">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="border-t border-[#F4F1EA]" />
                  </div>
                  <p className="text-base leading-[1.5] mt-5">
                    {pkg.scopeNote}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="mb-10 flex-grow">
                  <p className="text-base mb-6">
                    What You Get
                  </p>
                  <ul className="space-y-3">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check size={13} className="text-[#8869fd] shrink-0 mt-0.5" />
                        <span className="text-base leading-[1.5]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-[#F4F1EA] space-y-3">
                    {pkg.notes.map((note) => (
                      <p key={note} className="text-base leading-[1.5]">
                        {note}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Example project link */}
                {pkg.example && (
                  <Link
                    href={pkg.example.href}
                    className="brc-hit group inline-flex items-center gap-2 text-base text-[#8869fd] hover:text-white transition-colors duration-300 mb-4 mt-auto"
                  >
                    {pkg.example.label}
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </Link>
                )}

                {/* CTA */}
                <Link
                  href="/contact"
                  className="group brc-btn"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Inquire about this package <ArrowRight size={13} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      <NameCheck />

      {/* ─── FAQ ─── */}
      <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[1.0]"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Common{" "}
              <em className="not-italic text-[#8869fd]">questions.</em>
            </h2>
          </motion.div>

          <div className="lg:col-span-8">
            <Accordion items={faqs} idPrefix="brand-identity-faq" />
          </div>
        </div>
      </section>

      {/* ─── BRANDING CONCEPTS (interactive) ─── */}
      <SignsItsTime />
      <BrandProcess />
      <TouchpointsWheel />
      <StateOfBrandChart />

      <TaggedPhoto name="music-hall" alt="A full concert hall seen from the balcony, the stage lit in the distance" position="center 70%" word="Stand apart" marks={["swirl"]} rotate={-4} place="left-[6%] bottom-[16%]" />

      {/* ─── OTHER SERVICES ─── */}
      <OtherServices
        items={[
          { label: "Logo Design", to: "/services/logo-design" },
          { label: "Packaging Design", to: "/services/packaging-design" },
          { label: "Graphic Design & Illustration", to: "/services/graphic-design" },
        ]}
      />
    </div>
  );
}