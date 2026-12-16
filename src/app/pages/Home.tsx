'use client'
const rabbitEars = "/assets/black-rabbit-ears.webp";
const graniteRootsImg = "/assets/50e23837cf920f2e5faee0e0a19273c2909f747d.png";
const kapiloffLogoMark = "/assets/813500a7323a190b78d4a353bedbc57a5d5c1fd1.png";
const basicBalanceThumb = "/assets/c2966b48a7c59fc377cbe7b0bbefc3111f13f42b.png";
const novaDermThumb = "/assets/e70fdcb5ccc84272667c059482c68732ec2f27a7.png";
const hendricksThumb = "/assets/ce45cde349dc30f5f89c11e2c69e3ff0a5d834c7.png";
const cheshireThumb = "/assets/8dc83a7b88b02077a8109e5054207db15a94c7bb.png";
const keenePrideThumb = "/assets/80d637756726e86dd3d855c41a7fac9b5da2473a.png";
const printMaterialsThumb = "/assets/27b429ff9bf6ae77c400a58d4198a2382953e9e5.png";
const sequoiaThumb = "/assets/6a9e50f522155b75baf5e7ef9d9c159116527921.png";
const badgerBalmThumb = "/assets/85a36a7ad55f5acc16c3a8894ea9483780e2fd8f.png";
const lobsterLabThumb = "/assets/eb19e6f509c3380dcf33a87840d5d7aad8341860.png";
const booksThumb = "/assets/d722827696a730f2c261adcfc080ff1dde43c556.png";
const elmCityThumb = "/assets/dc05ed0777eabfe2a20f4c9e9b1782312618c371.png";
const fortifiedMotherhoodThumb = "/assets/fortified-motherhood/thumb.webp";
import monadnockBerriesThumb from "../../imports/Untitled-8.png";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from 'next/link';
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ReviewsMarquee } from "../components/ReviewsMarquee";
import { ClientLogoMarquee } from "../components/ClientLogoMarquee";
import { TagWord } from "../components/TagWord";
import { Numeral, PageFoot, Photo, RunningHead, Scratch } from "../components/GuidePage";
import { useSEO } from "../components/useSEO";

// Animated WebP is served to browsers that support it (~776KB); the original
// GIF stays as the <picture> fallback. Identical 8s loop, 100 frames of motion.
const RABBIT_IMG = "/assets/homepage-rabbit.gif";
const RABBIT_WEBP = "/assets/homepage-rabbit.webp";
const RABBIT_WEBP_SM = "/assets/black-rabbit-ears.webp";
const services = [
  {
    name: "Full Brand Identity",
    num: "01",
    desc: "Strategic brand systems built from insight to execution — positioning, voice, and visual identity",
  },
  {
    name: "Logo Design",
    num: "02",
    desc: "Distinctive, precise marks engineered to become lasting icons",
  },
  {
    name: "Packaging Design",
    num: "03",
    desc: "Shelf-stopping packaging with strategic intent and premium craft",
  },
  {
    name: "Graphic Design & Illustration",
    num: "04",
    desc: "High-impact print and digital design with clarity and character",
  },
];

const projects = [
  {
    title: "Fortified Motherhood",
    category: "Brand Identity",
    image: fortifiedMotherhoodThumb,
    year: "2026",
    href: "/work/fortified-motherhood",
    award: "GDUSA 2026",
  },
  {
    title: "Monadnock Berries",
    category: "Logo Design",
    image: monadnockBerriesThumb,
    year: "2026",
    href: "/work/monadnock-berries",
    tag: "New",
  },
  {
    title: "Elm City Brewing",
    category: "Brand Identity",
    image: elmCityThumb,
    year: "2026",
    href: "/work/elm-city-brewing",
    tag: "New",
  },
  {
    title: "Granite Roots Brewing",
    category: "Packaging",
    image: graniteRootsImg,
    year: "2025",
    href: "/work/granite-roots-brewing",
    award: "GDUSA 2025",
  },
  {
    title: "Kapiloff Insurance",
    category: "Brand Identity",
    image: kapiloffLogoMark,
    year: "2025",
    href: "/work/kapiloff-insurance",
  },
  {
    title: "Basic Balance Acupuncture",
    category: "Brand Identity",
    image: basicBalanceThumb,
    year: "2025",
    href: "/work/basic-balance-acupuncture",
  },
  {
    title: "Nova Dermatology",
    category: "Brand Identity",
    image: novaDermThumb,
    year: "2024",
    href: "/work/nova-dermatology",
  },
  {
    title: "Hendrick's Lutherie",
    category: "Brand Identity",
    image: hendricksThumb,
    year: "2024",
    href: "/work/hendricks-lutherie",
  },
  {
    title: "Cheshire Children's Museum",
    category: "Brand Identity",
    image: cheshireThumb,
    year: "2024",
    href: "/work/cheshire-childrens-museum",
  },
  {
    title: "Keene Pride Festival",
    category: "Graphic Design",
    image: keenePrideThumb,
    year: "2024",
    href: "/work/keene-pride-festival",
  },
  {
    title: "Print Materials",
    category: "Graphic Design",
    image: printMaterialsThumb,
    year: "2023 — 2025",
    href: "/work/print-materials",
  },
  {
    title: "Sequoia Sex Toys",
    category: "Branding",
    image: sequoiaThumb,
    year: "2024",
    href: "/work/sequoia-sex-toys",
  },
  {
    title: "Badger Balm",
    category: "Packaging",
    image: badgerBalmThumb,
    year: "2025",
    href: "/work/badger-balm",
  },
  {
    title: "Case Studies",
    category: "Case Study",
    image: lobsterLabThumb,
    year: "2024",
    href: "/work/case-studies",
  },
  {
    title: "Books",
    category: "Book Design",
    image: booksThumb,
    year: "2025",
    href: "/work/books",
  },
  // Meridian Co. entry removed
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Home() {
  // Metadata is set by the route's `metadata` export (src/app/page.tsx).
  // useSEO is a no-op kept only so this component keeps compiling.
  useSEO({ canonical: "/" });

  return (
    <div className="relative bg-white selection:bg-white selection:text-black">
      {/* ─── HERO ─── */}
      {/* Guide p42, built from the mock it pictures: "Paper top bar, ears as the
          only hero image." Sizes and offsets are the mock's own. The ears are
          the one yellow thing here, and they sit behind the type. The ghosted
          words come from the same mock; TagWord leaves them out if the real
          Subway face is missing. */}
      <section
        className="relative overflow-hidden bg-black text-white pt-20"
      >
        <TagWord
          word="Black"
          rotate={-8}
          className="absolute hidden lg:block whitespace-nowrap"
          style={{ color: "#1d1c1a", fontSize: "240px", left: "52%", top: "50px" }}
        />
        <TagWord
          word="by hand"
          rotate={-6}
          className="absolute hidden lg:block whitespace-nowrap"
          style={{ color: "#1d1c1a", fontSize: "150px", right: "-40px", top: "330px" }}
        />
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-7 sm:pt-10 lg:pt-16 pb-10 flex flex-col justify-between min-h-0 sm:min-h-[min(820px,calc(92vh-5rem))]">
          <img
            src="/assets/brand/signature-ears-flop-marker.webp"
            alt=""
            width={900}
            height={879}
            className="pointer-events-none absolute z-0 h-auto w-[190px] -right-2.5 top-2 sm:w-[clamp(260px,29vw,420px)] sm:right-12 lg:right-[74px] sm:top-[clamp(80px,9vw,140px)]"
            style={{ transform: "rotate(-6deg)" }}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />

          <div className="relative z-[2] hidden sm:flex justify-between gap-4 font-mono text-[13px]">
            <span>Black Rabbit Creative</span>
            <span>Portsmouth, NH</span>
          </div>

          <div className="relative z-[2]">
            <h1
              className="brc-display font-black uppercase mt-[110px] sm:mt-10"
              style={{ fontSize: "clamp(3.5rem, max(13.4vw, min(19.2vw, 75px)), 12.5rem)", lineHeight: 0.9 }}
            >
              Distinct by <br />design.
            </h1>
            <div className="mt-10 sm:mt-12 grid gap-8 lg:grid-cols-2 lg:gap-6 items-end">
              <p className="text-xl sm:text-2xl leading-[1.35] max-w-[24em]">
                Branding and packaging for products that refuse to blend in. Researched first, drawn by hand, built as a system.
              </p>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link href="/work" className="brc-btn">See the work</Link>
                <Link href="/contact" className="brc-btn-2">Start a project</Link>
              </div>
            </div>
          </div>

          <div className="relative z-[2] mt-12 flex flex-col sm:flex-row sm:flex-wrap justify-between gap-x-4 gap-y-2 border-t border-white/15 pt-3.5 font-mono text-[13px]">
            <span>Brand identity / Packaging / Illustration</span>
            <span>GDUSA 2025 / GDUSA 2026</span>
            <span>5.0 from 9 Google reviews</span>
          </div>
        </div>
      </section>

      {/* ─── THE RABBIT ─── */}
      {/* Moved down from the hero so the ears can be the only image up there,
          with the paragraph that sat beside it. A div, not a section: Pattern D
          goes on Ink sections and would put ears behind the rabbit. */}
      <div className="bg-black text-white overflow-hidden border-t border-white/15 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-x-16 items-center pb-14 lg:pb-0">
          <motion.div
            animate={{ opacity: [0, 1, 1, 0.3, 0] }}
            initial={{ opacity: 0 }}
            transition={{
              duration: 12,
              times: [0, 0.1, 0.75, 0.9, 1],
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto w-full max-w-[560px] will-change-opacity mix-blend-lighten"
          >
            <div className="brc-grained relative w-full aspect-square flex items-center justify-center" style={{ maskImage: "radial-gradient(ellipse 60% 60% at center, black 35%, transparent 65%)", WebkitMaskImage: "radial-gradient(ellipse 60% 60% at center, black 35%, transparent 65%)" }}>
              <picture>
                <source srcSet={RABBIT_WEBP} type="image/webp" />
                <img
                  src={RABBIT_IMG}
                  alt="Animated black rabbit mascot illustration"
                  className="w-full h-full object-contain mix-blend-lighten"
                  loading="lazy"
                  width={800}
                  height={800}
                  decoding="async"
                />
              </picture>
            </div>
          </motion.div>
          <p className="text-xl md:text-2xl leading-[1.35] max-w-[24em]">
            Black Rabbit Creative is a brand identity, logo, and packaging design studio in Portsmouth, NH — building visual identity systems for product-based businesses across New England.
          </p>
        </div>
      </div>

      {/* ─── CLIENT LOGOS ─── */}
      <ClientLogoMarquee />

      {/* ─── SECTION 2: BRAND PHILOSOPHY ─── */}
      <section className="bg-white text-[#0B0B0B] pt-7 pb-7">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <RunningHead n="01" title="Studio Philosophy" />

          <div className="flex items-start justify-between gap-6 mt-5 mb-12 lg:mb-16">
            <h2
              className="font-black uppercase leading-[0.95] max-w-[13em]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Blending in{" "}
              <em className="not-italic brc-mark">costs more</em>{" "}
              than branding does.
            </h2>
            <span className="hidden sm:block"><Numeral n="01" /></span>
          </div>

          {/* ── Nola and the argument ── p36: one Nola per layout, Ink on Paper */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 mb-14 md:mb-20 items-end">
            <div className="lg:col-span-5 flex items-end gap-8 order-2 lg:order-1">
              <img
                src="/assets/brand/nola-121.webp"
                alt="Nola, the studio's rabbit, wearing a white moustache"
                className="h-[220px] md:h-[300px] w-auto"
                loading="lazy"
                decoding="async"
              />
              <Link href="/contact" className="brc-btn">Enquire</Link>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5 text-lg leading-[1.5] max-w-[38em]">
              <p>
                More businesses are competing for the same attention than ever. A good product isn't enough — if your brand doesn't register, it doesn't get remembered, and it{" "}
                <strong className="font-bold">doesn't get chosen.</strong>
              </p>
              <p>
                Distinctive brands aren't accidents. Like the black rabbit — curious, quick, impossible to miss — they stand out because every decision behind them was deliberate.
              </p>
              <p>
                That means going past surface-level design. It means identity and packaging with enough clarity and presence to hold attention on a shelf, in a feed, and in someone's memory a week later.
              </p>
            </div>
          </div>

          {/* ── Services, as the guide's ruled columns ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12 lg:mb-14">
            {[
              {
                num: "01",
                label: "Brand Identity Design",
                desc: "Full brand systems — strategy, positioning, voice, and visual identity built to last.",
                to: "/services/brand-identity",
              },
              {
                num: "02",
                label: "Logo Design",
                desc: "Precise, distinctive marks engineered to become the lasting face of your brand.",
                to: "/services/logo-design",
              },
              {
                num: "03",
                label: "Packaging",
                desc: "Shelf-stopping packaging that commands attention and earns trust at first glance.",
                to: "/services/packaging-design",
              },
              {
                num: "04",
                label: "Graphic Design & Illustration",
                desc: "High-impact print and digital design — clarity and character in every deliverable.",
                to: "/services/graphic-design",
              },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <Link
                  href={item.to}
                  className="group relative overflow-hidden flex flex-col justify-between border-t-[3px] border-[#0B0B0B] hover:bg-[#0B0B0B] transition-all duration-300 pt-3 pb-6 pr-5 hover:pl-5 focus-visible:pl-5 h-full min-h-[220px]"
                >
                  <picture className="contents">
                    <source srcSet={RABBIT_WEBP_SM} type="image/webp" />
                    <img
                      src={rabbitEars}
                      alt=""
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-[55%] opacity-0 group-hover:opacity-[0.15] group-hover:translate-y-[30%] transition-all duration-1000 ease-out invert pointer-events-none select-none"
                      width={400}
                      height={470}
                      loading="lazy"
                    />
                  </picture>
                  <div className="flex items-start justify-between mb-8">
                    <span className="text-[11px] uppercase text-[#4A4844] group-hover:text-white transition-colors">
                      {item.num}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-[#0B0B0B] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <p
                      className="brc-h3 font-black uppercase leading-none text-[#0B0B0B] group-hover:text-white transition-colors duration-300 mb-3"
                      style={{ fontSize: "clamp(1.5rem, 2.2vw, 2rem)", fontFamily: "var(--font-display)" }}
                    >
                      {item.label}
                    </p>
                    <p className="text-[0.8rem] text-[#0B0B0B] group-hover:text-white transition-colors duration-300">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <Photo
          name="studio"
          alt="The Black Rabbit studio in Portsmouth: a wall of framed art around a neon sign reading Distinct By Design"
          position="center 24%"
          className="h-[clamp(220px,32vw,460px)]"
        />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-7">
          <PageFoot n="01" />
        </div>
      </section>

      {/* ─── SELECTED WORKS ─── */}
      {/* The Ink is on a div so Pattern D, which goes on Ink sections, stays
          out from behind client work. */}
      <section>
        <div className="bg-black text-white">
          {/* The mock's divider: photo on the right, ear tag over it (p32), the
              heading on open Ink. Upright pair, because p33 rotates the pairs
              and the hero already has the flop. */}
          <div className="relative overflow-hidden">
            <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%]">
              <Photo
                name="skee-ball"
                alt="Two skee-ball lanes lit up in a dark arcade"
                position="center 60%"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-[300px] sm:h-[420px] lg:h-full"
              />
              <img
                src="/assets/brand/signature-ears-upright-marker.webp"
                alt=""
                width={700}
                height={958}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute h-auto w-[clamp(96px,12vw,180px)] right-[5%] bottom-[8%]"
                style={{ transform: "rotate(7deg)" }}
              />
              <Scratch mark="06" className="w-[110px] lg:w-[170px] left-[5%] top-[9%]" style={{ transform: "rotate(8deg)" }} />
              <Scratch mark="04" className="w-[52px] lg:w-[80px] left-[9%] bottom-[10%]" style={{ transform: "rotate(-14deg)" }} />
            </div>
            <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-7 pb-10 lg:pb-12 flex flex-col justify-between gap-10 lg:min-h-[min(680px,78vh)]">
              <div className="lg:w-[38%]"><RunningHead n="02" title="Portfolio" /></div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:w-[38%]"
              >
                <h2
                  className="brc-display font-black uppercase"
                  style={{ fontSize: "clamp(4rem, 9vw, 8.25rem)", lineHeight: 0.9 }}
                >
                  Selected Works
                </h2>
                <Link href="/work" className="brc-btn mt-8 hidden! md:inline-flex!">
                  View All <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-3 pb-7">
          {/* 4-square uniform grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
              >
                <Link href={project.href ?? "/work"} className="group block relative overflow-hidden aspect-square">
                  {/* Image — greyscale → color */}
                  <ImageWithFallback
                    src={typeof project.image === "string" ? project.image : project.image.src}
                    alt={`${project.title} — portfolio project by Black Rabbit Creative`}
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    width={600}
                    height={600}
                    loading="lazy"
                  />

                  {/* Permanent dark vignette at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Info — sits at bottom, slides up slightly on hover */}
                  <div className="absolute bottom-0 left-0 right-0 px-5 py-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                    <span className="block text-[10px] uppercase tracking-[0.3em] text-[#8869fd] mb-1">
                      {project.category}
                    </span>
                    <div className="flex items-end justify-between">
                      <h3 className="uppercase tracking-[0.06em] text-white leading-tight text-[0.75rem] sm:text-[0.85rem] lg:text-[0.95rem]">
                        {project.title}
                      </h3>
                      <span className="text-[10px] text-white/30 ml-3 flex-shrink-0">{project.year}</span>
                    </div>
                  </div>

                  {/* Corner arrow — appears on hover */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                  {/* Award badge */}
                  {"award" in project && (project as any).award && (
                    <div className="absolute top-4 left-4 bg-[#0B0B0B]/90 backdrop-blur-sm px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-white">
                      ★ {(project as any).award}
                    </div>
                  )}
                  {/* Tag badge */}
                  {"tag" in project && (project as any).tag && (
                    <div className="absolute top-4 left-4 bg-[#0B0B0B]/90 backdrop-blur-sm px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-white">
                      {(project as any).tag}
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="md:hidden mt-8">
            <Link href="/work" className="brc-btn">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 lg:mt-16"><PageFoot n="02" /></div>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section className="relative overflow-hidden bg-[#0B0B0B] text-white pt-7 border-t border-white/15">
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-14 lg:pb-20">
          <RunningHead n="03" title="What clients say" />
          <div className="flex items-start justify-between gap-6 mt-5 mb-12 lg:mb-16">
            <h2
              className="font-black uppercase leading-[0.95] max-w-[11em]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Trusted by New England brands
            </h2>
            <span className="hidden sm:block"><Numeral n="03" /></span>
          </div>
          {/* THE TAG LAYER - one Subway Berlin word, Marker Yellow, on open Ink.
              p29: "One Subway word per layout, on Ink or a dark photo. Full
              strength." It sits in the empty right half of the rating row, so
              it crosses no type. The scratch travels with it (p35). */}
          <div className="relative">
            <div aria-hidden className="absolute hidden lg:block right-[3%] top-[-0.5rem]">
              <TagWord word="Distinct" rotate={-5} style={{ fontSize: "clamp(4.5rem, 8vw, 8rem)" }} />
              <Scratch mark="00" className="w-[70px] -left-[90px] top-0" />
            </div>
            <ReviewsMarquee />
          </div>
        </div>

        <Photo
          name="street"
          alt="A downtown street at night, its trees wrapped in lights"
          position="center 62%"
          className="h-[clamp(220px,32vw,460px)]"
        />
        {/* Its own Ink ground: the foot carries the ear mark, and Pattern D
            never goes under a logo. */}
        <div className="bg-[#0B0B0B]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-7">
            <PageFoot n="03" />
          </div>
        </div>
      </section>

    </div>
  );
}
