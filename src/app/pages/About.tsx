'use client'
import Link from 'next/link';
import { useSEO } from "../components/useSEO";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Photo, Scratch } from "../components/GuidePage";
/**
 * The same portrait from the studio's B&W library. Guide p38: photography is
 * black and white. Self-hosted, never hotlinked.
 */
const danyaImg = "/assets/brand/photo/danya-headshot.webp";
const beliefs = [
  {
    statement: "Design should be felt, not just seen.",
    detail:
      "People decide how they feel about a label before they read it. I work on that first look, then make sure the words back it up.",
  },
  {
    statement: "Simplicity is the hardest thing to get right.",
    detail:
      "I test every mark at 16 pixels, at 1 inch, in one color and reversed. If a detail doesn't survive, it goes.",
  },
  {
    statement: "Your brand should hold its ground.",
    detail:
      "Blending in costs more than branding does. I find out what your competitors all say, so you can say something else.",
  },
];

const stats = [
  {
    value: "10+",
    label: "Years",
    sub: "Experience across branding, packaging, and identity systems.",
  },
  {
    value: "50+",
    label: "Projects",
    sub: "Strategic work delivered for product-based and growing brands.",
  },
  {
    value: "GDUSA",
    label: "National Recognition",
    sub: "GDUSA awards in 2025 and 2026.",
  },
  {
    value: "100%",
    label: "Independent",
    sub: "Boutique by design. Every project receives focused attention.",
  },
];

export default function About() {
  useSEO({
    title: "About Black Rabbit Creative | Boutique Branding Studio, Portsmouth NH",
    description: "Meet Danya Pugliese, founder of Black Rabbit Creative — a boutique brand identity and packaging design studio in Portsmouth, New Hampshire. Founder-to-founder collaboration for breweries, CPG brands, and businesses across New England.",
    canonical: "/about",
  });

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">

      {/* ─── HERO ─── */}
      <section className="relative pt-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-10 lg:pt-16 pb-12 lg:pb-16">
          <span className="block text-base text-[#8869fd] mb-14 lg:mb-24">
            About Black Rabbit Creative
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="brc-display font-black uppercase max-w-[8em]"
            style={{ fontSize: "clamp(3.5rem, max(13.4vw, min(19.2vw, 75px)), 12.5rem)", lineHeight: 0.9 }}
          >
            We make brands distinct.
          </motion.h1>
        </div>
        {/* p32: one ear tag over a B&W photo, in its quiet area. */}
        <div className="relative">
          <Photo
            name="night-walk"
            alt="A brick sidewalk at night, lit by a single street lamp"
            position="center 45%"
            className="h-[clamp(260px,40vw,600px)]"
          />
          <img
            src="/assets/brand/ear-tag-03-marker.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute h-auto w-[clamp(110px,15vw,220px)] left-[7%] bottom-[10%]"
            style={{ transform: "rotate(-7deg)" }}
          />
          <Scratch mark="01" className="w-[70px] lg:w-[120px] right-[6%] bottom-[12%]" style={{ transform: "rotate(6deg)" }} />
        </div>
      </section>

      {/* ─── STUDIO INTRO ─── */}
      <section className="bg-white text-[#0B0B0B] overflow-hidden py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="mb-8 lg:mb-10">
            <h2 className="font-black uppercase max-w-[10em]" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.92 }}>
              Boutique by design.
            </h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center mb-12 lg:mb-16">
            <img
              src="/assets/brand/nola-122.webp"
              alt="Nola, the studio's rabbit, lying down in a crown"
              className="lg:col-span-5 w-[280px] md:w-[360px] h-auto"
              loading="lazy"
              decoding="async"
            />
            <div className="lg:col-span-7 space-y-5 text-lg leading-[1.5] max-w-[38em]">
              <p>
                Black Rabbit Creative is a one-designer brand identity and packaging studio in Portsmouth, New Hampshire. When you hire the studio, you work with me.
              </p>
              <p>
                I work across industries, from breweries and farms to wellness, insurance and retail. What my clients share is that they're ready to invest in standing apart.
              </p>
              <p>
                I research first, draw by hand and build it as a system, so your brand holds up on a can, a sign and a phone screen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOUNDER ─── */}
      {/* No Ink class on these sections: the page is already Ink, and Pattern D
          stays out from under copy and the portrait. */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <p className="text-lg mb-6">Founded by a designer who understands business</p>
          <div className="mb-12 lg:mb-16">
            <h2 className="font-black uppercase" style={{ fontSize: "clamp(2.75rem, 6.5vw, 5.75rem)", lineHeight: 0.92 }}>
              Award-winning design.<br />
              Business-minded thinking.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">

            {/* Photo */}
            <motion.div
              className="lg:col-span-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative overflow-hidden bg-[#111] max-w-xs mx-auto sm:max-w-sm lg:max-w-none">
                <img
                  src={danyaImg}
                  alt="Danya Pugliese, founder of Black Rabbit Creative"
                  className="w-full h-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-4">
                <p className="text-white font-black uppercase text-2xl">Danya Pugliese</p>
                <p className="text-[#8869fd] text-base mt-1">Founder & Creative Director</p>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              className="lg:col-span-8 flex flex-col gap-5 text-lg leading-[1.5] max-w-[40em] lg:pl-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <p className="text-2xl leading-[1.3]">
                I spent eleven years building an art space and restaurant in Keene, from pop-up parties to a 90-seat venue. I know what it costs to put everything into a business. Now I design brands for people doing the same.
              </p>
              <p>
                I started out as a metal sculptor, with a BFA from Maine College of Art, and I still draw by hand. The illustrations in my clients' brands are mine. Later I earned a Master of Fine Arts in Media Design and graduated from Goldman Sachs 10,000 Small Businesses, so the research and the numbers get the same attention as the drawing.
              </p>
              <p>
                My work has won two Graphic Design USA awards: a 2025 American Package Design Award for a Granite Roots Brewing label, and a 2026 Health+Wellness Design Award for Fortified Motherhood.
              </p>
            </motion.div>
          </div>

          {/* Credentials, as the guide's ruled columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-12 lg:mt-16 mb-12 lg:mb-16">
            {[
              "MFA Media Design — 4.0 GPA",
              "Goldman Sachs 10KSB",
              "GDUSA Awards 2025 & 2026",
              "Entrepreneur",
            ].map((tag) => (
              <span key={tag} className="border-t-[3px] border-[#F4F1EA] pt-3 text-base">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT WE BELIEVE ─── */}
      <section className="bg-white text-[#0B0B0B] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}>
            What we believe
          </h2>

          <div className="space-y-0">
            {beliefs.map((belief, i) => (
              <motion.div
                key={belief.statement}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="border-t border-[#0B0B0B] py-8 md:py-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
                  <h3
                    className="md:col-span-6 font-black uppercase"
                    style={{ fontSize: "clamp(1.75rem, 3vw, 2.625rem)" }}
                  >
                    {belief.statement}
                  </h3>
                  <p className="md:col-span-6 text-lg leading-[1.5]">
                    {belief.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STUDIO SNAPSHOT ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}>
            Studio snapshot
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="border-t-[3px] border-[#F4F1EA] pt-4 pr-4"
              >
                <p
                  className="font-black text-white mb-4"
                  style={{ fontSize: "clamp(4rem, 7.5vw, 7rem)", lineHeight: 0.9 }}
                >
                  {stat.value}
                </p>
                <p className="text-base text-[#8869fd] mb-3">
                  {stat.label}
                </p>
                <p className="text-base leading-[1.5]">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COLLABORATORS ─── */}
      <section className="bg-white text-[#0B0B0B] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.92 }}>
            Collaborators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
            <div className="border-t-[3px] border-[#0B0B0B] pt-4">
              <h3 className="font-black uppercase text-[2rem] lg:text-[2.5rem] leading-none mb-4">When a project needs more</h3>
              <p className="text-lg leading-[1.5] max-w-[34em]">
                I design brands. I don't build websites, and some projects need one. When yours needs a skill I don't have, I can help you find the right person.
              </p>
            </div>
            <div className="border-t-[3px] border-[#0B0B0B] pt-4">
              <h3 className="font-black uppercase text-[2rem] lg:text-[2.5rem] leading-none mb-4">Join the collaboration</h3>
              <p className="text-lg leading-[1.5] max-w-[34em] mb-8">
                Web designers, developers, photographers, writers, printers: if you'd like to work on brands together, tell me what you do and show me something you're proud of.
              </p>
              <a href="mailto:hello@blackrabbit-creative.com?subject=Join%20the%20collaboration" className="brc-btn">
                Join the collaboration <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BOOK A CALL ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}>
            Get in touch
          </h2>

          <motion.div
            className="flex flex-col sm:flex-row gap-10 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div>
              <p className="text-base mb-2">Email</p>
              <a
                href="mailto:hello@blackrabbit-creative.com"
                className="brc-hit inline-block text-white hover:text-[#8869fd] transition-colors"
              >
                hello@blackrabbit-creative.com
              </a>
            </div>
            <div>
              <p className="text-base mb-2">Phone</p>
              <a
                href="tel:8024160905"
                className="brc-hit inline-block text-white hover:text-[#8869fd] transition-colors"
              >
                802-416-0905
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-black uppercase text-[2rem] mb-6">
              Book a Discovery Call
            </h3>
            <MoxieBooking />
          </motion.div>
        </div>
      </section>

      {/* ─── LOOKING AHEAD / CTA ─── */}
      <section className="bg-white text-[#0B0B0B] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="mb-12 lg:mb-16">
            <h2 className="font-black uppercase max-w-[10em]" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.92 }}>
              Distinct by design.
            </h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-7 lg:col-start-6 flex flex-col items-start gap-8 max-w-[38em]">
              <p className="text-lg leading-[1.5]">
                Tell me what you make and why you're doing this now. I'll tell you honestly if I'm the right person for it.
              </p>
              <Link href="/contact" className="brc-btn">
                Start a project <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

function MoxieBooking() {
  const didInit = useRef(false);

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;

    const existingScript = document.querySelector(
      'script[src*="iframeResizer.min.js"]'
    );

    const initResizer = () => {
      setTimeout(() => {
        if (typeof (window as any).iFrameResize === "function") {
          (window as any).iFrameResize(
            { heightCalculationMethod: "min", sizeWidth: true, sizeHeight: true, log: false, checkOrigin: false },
            "#moxie-discovery-call"
          );
        }
      }, 200);
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.10/iframeResizer.min.js";
      script.onload = initResizer;
      document.head.appendChild(script);
    } else {
      initResizer();
    }

    const handleMessage = (event: MessageEvent) => {
      if (
        event.origin === "https://hello.withmoxie.com" &&
        event.data &&
        typeof event.data === "string" &&
        event.data.startsWith("[Redirect]")
      ) {
        window.location.href = event.data.slice(10);
      }
    };
    window.addEventListener("message", handleMessage, false);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div style={{ width: "100%", minHeight: "300px" }}>
      <iframe
        src="https://hello.withmoxie.com/01/danya-designs/discovery-call?inFrame=true"
        id="moxie-discovery-call"
        title="Book a Discovery Call"
        style={{
          display: "block",
          padding: 0,
          margin: 0,
          border: "none",
          width: "100%",
          minWidth: "100%",
          height: "500px",
        }}
      />
    </div>
  );
}