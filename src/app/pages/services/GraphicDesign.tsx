'use client'
import { TaggedPhoto } from "../../components/GuidePage";
import Link from 'next/link';
// build-cache-bust-v2
import { useSEO } from "../../components/useSEO";
import { OtherServices, ServiceHero } from "../../components/ServiceParts";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { IllustrationGallery } from "../../components/IllustrationGallery";
import { WorkMarquee } from "../../components/WorkMarquee";
import { designInPracticeCount } from "../../data/designInPractice";
import { illustrationCount } from "../../data/illustrations";
const studioImg = "/assets/0073d227197a2d11078c48ed4c9955c144069439.png";
const touchpointImg = "/assets/5d310534f3e3a5364f6b09941e1e6a7aeb24ea11.png";

const capabilities = [
  "Marketing and promotional materials",
  "Social and digital graphics",
  "Print collateral and editorial layouts",
  "Campaign and event design",
  "Custom illustration and icon systems",
  "Ongoing brand support",
];

const bestFit = [
  "Product-based brands expanding their visual system",
  "Breweries and specialty brands",
  "Businesses launching campaigns or promotions",
  "Brands needing cohesive ongoing design support",
  "Companies ready to elevate everyday brand materials",
];


export default function GraphicDesign() {
  useSEO({
    title: "Graphic Design & Illustration | Black Rabbit Creative, Portsmouth NH",
    description: "Graphic design and custom illustration services from Black Rabbit Creative in Portsmouth, New Hampshire — event posters, marketing materials, social graphics, and print collateral for New England brands.",
    canonical: "/services/graphic-design",
  });
  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">

      {/* ─── HERO ─── */}
      <ServiceHero
        title={<>Graphic Design &amp; Illustration</>}
        lead="Strategic visuals that extend your brand."
        actions={<><Link href="/contact" className="brc-btn">Start a project <ArrowRight size={14} /></Link></>}
        titleSize="clamp(min(4rem, 16vw), 8vw, 7.75rem)"
        nola="/assets/brand/nola-117.webp"
        alt="Nola, the studio's rabbit, drawn by hand with a starfish on her head"
      />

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
              Every touchpoint,{" "}
              <em className="not-italic brc-mark">intentional.</em>
            </h2>
            <p className="text-lg leading-[1.5] mb-6">
              Strong brands require more than a logo and packaging. Every touchpoint — from marketing materials to digital graphics — should feel cohesive, intentional, and unmistakably yours.
            </p>
            <p className="text-lg leading-[1.5]">
              Black Rabbit Creative provides graphic design and custom illustration that build on your brand foundation, ensuring your visual presence remains clear, consistent, and distinctive wherever it appears.
            </p>
          </motion.div>

          {/* Right: featured image */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="relative overflow-hidden bg-[#0a0a14] flex items-center justify-center mx-auto" style={{ aspectRatio: "4/5", maxHeight: "560px" }}>
              <img
                src={touchpointImg}
                alt="DJ Chris Hamilton 'Get Down' event poster — graphic design by Black Rabbit Creative"
                className="h-full w-auto object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── DESIGNED TO SUPPORT ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-black uppercase text-[2.5rem] mb-6">Capabilities</h3>
            <div className="space-y-0 border-t border-[#0B0B0B]">
              {capabilities.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-5 py-5 border-b border-[#0B0B0B]"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                >
                  <Check size={11} className="text-[#8869fd] shrink-0" />
                  <span className="text-lg leading-snug">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Philosophy copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[1.0] mb-8"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Designed to support the{" "}
              <em className="not-italic brc-mark">whole brand.</em>
            </h2>
            <p className="text-lg leading-[1.5] mb-6">
              This work is never treated as one-off decoration. Every piece is developed within the context of your brand system, reinforcing the visual language we've established and maintaining consistency across platforms.
            </p>
            <p className="text-lg leading-[1.5]">
              The result is design that strengthens recognition, supports marketing efforts, and keeps your brand looking polished in the real world.
            </p>
          </motion.div>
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
              className="font-black uppercase tracking-[0.07em] leading-[0.95] mb-6"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Design in{" "}
              <em className="not-italic text-[#8869fd]">practice.</em>
            </h2>
            <p className="text-lg leading-[1.5] max-w-2xl">
              {designInPracticeCount} pieces of finished client work — packaging, signage,
              stationery, merch and campaigns, off the screen and in the world.
            </p>
          </motion.div>

          <WorkMarquee />
        </div>
      </section>


      {/* ─── CUSTOM ILLUSTRATION ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

          {/* Image */}
          <motion.div
            className="lg:col-span-5 order-2 lg:order-1"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden bg-[#0d2e1a]" style={{ aspectRatio: "1/1" }}>
              <img
                src={studioImg}
                alt="Design studio workspace with Adobe Illustrator on drawing tablet — Black Rabbit Creative"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-8 lg:pt-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-lg mb-4">Custom Illustration</p>
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[1.0]"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              Depth and personality,{" "}
              <em className="not-italic brc-mark">with intention.</em>
            </h2>
            <p className="text-lg leading-[1.5]">
              Illustration can add depth and personality when used with intention. At Black Rabbit Creative, illustration is approached as a strategic extension of the brand — not surface decoration.
            </p>
            <p className="text-lg leading-[1.5]">
              Whether developing icons, packaging elements, or bespoke illustrated assets, the focus remains on clarity, cohesion, and long-term usability.
            </p>
            <p className="text-lg leading-[1.5]">
              Our illustration style favors clean vector forms, strong silhouettes, and refined detail that integrates seamlessly with your visual identity.
            </p>

            {/* Illustration traits */}
            <ul className="grid sm:grid-cols-2 gap-x-3 pt-2">
              {["Clean Vector Forms", "Strong Silhouettes", "Refined Detail", "Brand-Integrated"].map((item) => (
                <li key={item} className="border-t border-[#0B0B0B] py-3 text-lg leading-snug">{item}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ─── ILLUSTRATION ARCHIVE ─── */}
      <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1312px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 max-w-3xl"
          >
            <h2
              className="font-black uppercase tracking-[0.07em] leading-[1.0] mb-6"
              style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
            >
              {illustrationCount} illustrations,{" "}
              <em className="not-italic text-[#8869fd]">one hand.</em>
            </h2>
            <p className="text-lg leading-[1.5]">
              Personal work, studies, and characters built over years. Filter by kind — Nola,
              ink and line work, character, and creature.
            </p>
          </motion.div>

          <IllustrationGallery />
        </div>
      </section>

      {/* ─── BEST FIT + APPROACH ─── */}
      <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
        <div className="max-w-[1312px] mx-auto flex flex-col gap-16 md:gap-20">

          {/* Best Fit — full width, tags wrap horizontally */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex flex-col md:flex-row md:items-baseline gap-6 md:gap-16 mb-8">
              <h3
                className="font-black uppercase tracking-[0.07em] leading-[1.0]"
                style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
              >
                This service is{" "}
                <em className="not-italic brc-mark">ideal for:</em>
              </h3>
            </div>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-3">
              {bestFit.map((item) => (
                <li key={item} className="border-t border-[#0B0B0B] py-3 text-lg leading-snug">{item}</li>
              ))}
            </ul>
          </motion.div>

          {/* Divider */}
          <div className="border-t border-[#0B0B0B]" />

          {/* Our Approach — full width, 2-col step grid on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex flex-col md:flex-row md:items-baseline gap-6 md:gap-16 mb-12">
              <h3
                className="font-black uppercase tracking-[0.07em] leading-[1.0]"
                style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
              >
                Brand first,{" "}
                <em className="not-italic brc-mark">always.</em>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-10">
              {[
                {
                  title: "Brand Foundation",
                  desc: "Every project begins with the brand foundation — understanding the visual language, tone, and goals already established.",
                },
                {
                  title: "Concept & Direction",
                  desc: "We develop visual concepts aligned with your brand system, ensuring every new piece feels cohesive and intentional.",
                },
                {
                  title: "Design & Illustration",
                  desc: "Execution with precision — graphics, layouts, and illustrated assets built for real-world use.",
                },
                {
                  title: "Delivery & Support",
                  desc: "Print-ready and screen-ready files, organized and ready for deployment across every platform.",
                },
              ].map((step, i) => (
                <motion.div
                  key={step.title}
                  className="border-t-[3px] border-[#0B0B0B] pt-4 pr-6"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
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
              Strong brands aren't built through isolated pieces — they're built through consistency.
            </p>
          </motion.div>

        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-6 md:px-12 lg:px-16 py-20 lg:py-28">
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
                Strengthen your<br />
                <em className="not-italic text-[#8869fd]">visual presence.</em>
              </h2>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
              <p className="text-lg leading-[1.5] max-w-sm lg:text-right">
                Let's build what comes next.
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

      <TaggedPhoto name="scooters" alt="Four scooters parked under a blank billboard at dusk" position="center 85%" word="Make a mark" marks={["drips"]} rotate={-4} place="left-[6%] bottom-[14%]" />

      {/* ─── OTHER SERVICES ─── */}
      <OtherServices
        items={[
          { label: "Brand Identity Design", to: "/services/brand-identity" },
          { label: "Logo Design", to: "/services/logo-design" },
          { label: "Packaging Design", to: "/services/packaging-design" },
        ]}
      />

    </div>
  );
}