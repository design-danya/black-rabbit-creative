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
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from 'next/link';
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ReviewsMarquee } from "../components/ReviewsMarquee";
import { ClientLogoMarquee } from "../components/ClientLogoMarquee";
import { TagWord } from "../components/TagWord";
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

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [heroHeight, setHeroHeight] = useState(1);

  useEffect(() => {
    const updateHeight = () => {
      if (heroRef.current) {
        setHeroHeight(heroRef.current.offsetHeight || 1);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const scrollYProgress = useTransform(scrollY, [0, heroHeight], [0, 1]);

  // Ears for next section - connected to overall page scroll or hero visibility
  const earsY = useTransform(scrollYProgress, [0.8, 1], [60, 0]);
  const earsOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

  return (
    <div className="relative bg-white selection:bg-white selection:text-black">
      {/* ─── HERO ─── */}
      {/* Guide p42, built from the mock it pictures: "Paper top bar, ears as the
          only hero image." Sizes and offsets are the mock's own. The ears are
          the one yellow thing here, and they sit behind the type. The ghosted
          words come from the same mock; TagWord leaves them out if the real
          Subway face is missing. */}
      <section
        ref={heroRef}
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
            className="mx-auto w-full max-w-[560px] will-change-opacity"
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
      <section className="bg-white text-[#0B0B0B] px-6 md:px-16 lg:px-24 pt-16 pb-14 md:pt-[5.5rem] md:pb-20">
        <div className="max-w-7xl mx-auto">

          {/* Eyebrow — visible on load; no scroll-gated fade so the section
              never shows as a blank white block before it animates in. */}
          <span className="block text-[10px] uppercase tracking-[0.35em] text-[#8869fd] mb-12">
            Studio Philosophy
          </span>

          {/* ── Two-column editorial block ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-14 md:mb-20">

            {/* LEFT — Headline */}
            <div className="lg:col-span-5">
              <h2
                className="font-black uppercase tracking-[0.07em] leading-[1.05] mb-8"
                style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.8rem)" }}
              >
                Blending in{" "}
                <em className="not-italic brc-mark">costs more</em>{" "}
                than branding does.
              </h2>
              <Link
                href="/contact"
                className="group brc-btn"
              >
                <span className="relative z-10">Enquire</span>
              </Link>
            </div>

            {/* RIGHT — Body copy */}
            <div className="lg:col-span-7 space-y-6 text-gray-500 text-[0.95rem] leading-[1.9]">
              <p>
                More businesses are competing for the same attention than ever. A good product isn't enough — if your brand doesn't register, it doesn't get remembered, and it{" "}
                <span className="text-[#0B0B0B] font-semibold">doesn't get chosen.</span>
              </p>
              <p>
                Distinctive brands aren't accidents. Like the black rabbit — curious, quick, impossible to miss — they stand out because every decision behind them was deliberate.
              </p>
              <p>
                That means going past surface-level design. It means identity and packaging with enough clarity and presence to hold attention on a shelf, in a feed, and in someone's memory a week later.
              </p>
            </div>
          </div>

          {/* ── Services grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10 mb-14">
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
                  className="group relative overflow-hidden flex flex-col justify-between bg-white hover:bg-[#0B0B0B] transition-colors duration-400 p-8 md:p-10 h-full min-h-[200px]"
                >
                  <picture>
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
                    <span className="text-[11px] uppercase tracking-[0.3em] text-[#8869fd] group-hover:text-[#8869fd] transition-colors">
                      {item.num}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-black/20 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <p
                      className="font-black uppercase tracking-[0.07em] text-[#0B0B0B] group-hover:text-white transition-colors duration-300 mb-3"
                      style={{ fontSize: "clamp(1rem, 1.4vw, 1.25rem)" }}
                    >
                      {item.label}
                    </p>
                    <p className="text-[0.8rem] text-gray-400 group-hover:text-white/50 leading-relaxed transition-colors duration-300">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── SELECTED WORKS ─── */}
      <section className="bg-neutral-950 text-white py-[5.5rem] md:py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-[#8869fd] block mb-4">
                Portfolio
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-[0.07em]">
                Selected Works
              </h2>
            </motion.div>
            <Link
              href="/work"
              className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8869fd] hover:text-white transition-colors"
            >
              View All <ArrowRight size={12} />
            </Link>
          </div>

          {/* 4-square uniform grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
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

          <div className="md:hidden mt-12 text-center">
            <Link
              href="/work"
              className="brc-hit inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border-b border-white pb-1"
            >
              View All Projects <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section className="relative bg-[#0B0B0B] text-white px-6 md:px-14 lg:px-20 py-20 md:py-28 border-t border-white/5">
        {/* THE TAG LAYER - one Subway Berlin word, Marker Yellow, on open Ink.
            p29: "One Subway word per layout, on Ink or a dark photo. Full
            strength... Used twice, it's decoration." So there is exactly one
            on this page, and it sits in the open Ink to the right of the
            heading rather than crossing it. Size is >= the H2 beside it, per
            p26, and it is rotated 5 deg, inside the guide's 3-8 deg.
            This is the one yellow thing in this frame: Pattern D behind the
            section is Paper on Ink, not yellow. */}
        <TagWord
          word="Distinct"
          rotate={-5}
          className="absolute hidden lg:block"
          style={{ top: "2.6rem", right: "4.5rem", fontSize: "clamp(3.5rem, 7vw, 7rem)" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <span className="block text-[10px] uppercase tracking-[0.35em] text-[#8869fd] mb-6">
            What clients say
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-[0.07em] leading-[1.02] mb-12 max-w-3xl">
            Trusted by New England brands
          </h2>
          <ReviewsMarquee />
        </div>
      </section>

    </div>
  );
}