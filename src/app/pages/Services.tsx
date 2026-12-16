'use client'
import { motion } from "motion/react";
import Link from 'next/link';
import { ArrowUpRight } from "lucide-react";
import { PageFoot, Photo, RunningHead, Scratch } from "../components/GuidePage";
import { useSEO } from "../components/useSEO";

const services = [
  {
    num: "01",
    title: "Brand Identity Design",
    tagline: "Build a brand with clarity, cohesion, and presence.",
    description:
      "Brand identity design is more than a logo — it's the complete visual foundation of your business. At Black Rabbit Creative, we develop thoughtful identity systems that ensure your brand looks consistent, confident, and recognizable across every touchpoint.",
    listLabel: "Includes",
    items: [
      "Brand strategy foundations",
      "Primary and secondary logos",
      "Typography system",
      "Color palette",
      "Core brand assets",
      "Brand guidelines",
    ],
    bestFor: "Businesses ready to build or fully refresh their brand.",
    to: "/services/brand-identity",
  },
  {
    num: "02",
    title: "Logo Design",
    tagline: "Distinctive marks built with purpose.",
    description:
      "A strong logo should be simple, memorable, and built to last. Whether you need a focused standalone mark or a logo within a broader system, each design is crafted to work clearly across digital and print applications.",
    listLabel: "Focus areas",
    items: [
      "Custom logo design",
      "Wordmarks and brand marks",
      "Responsive logo variations",
      "File packages for real-world use",
    ],
    bestFor: "Businesses that need a professional, versatile logo solution.",
    to: "/services/logo-design",
  },
  {
    num: "03",
    title: "Packaging Design",
    tagline: "Designed to stand out on the shelf.",
    description:
      "In competitive retail environments, packaging has seconds to make an impression. Black Rabbit Creative creates packaging that captures attention, communicates clearly, and reflects the quality of what's inside.",
    listLabel: "Capabilities",
    items: [
      "Product packaging design",
      "Label systems",
      "Retail and shelf-ready layouts",
      "Print production setup",
      "Packaging line extensions",
    ],
    bestFor: "Product-based businesses ready to elevate their shelf presence.",
    to: "/services/packaging-design",
  },
  {
    num: "04",
    title: "Graphic Design & Illustration",
    tagline: "Strategic visuals with personality and purpose.",
    description:
      "Beyond core branding, consistent visual design keeps your brand cohesive across every touchpoint. Black Rabbit Creative provides thoughtful graphic design and custom illustration that support your brand while adding distinctive character where it matters.\n\nWhether you need polished marketing materials or bespoke illustrated assets, every piece is created to align with your brand system and communicate with clarity and confidence.",
    listLabel: "Common projects",
    items: [
      "Marketing and promotional materials",
      "Social and digital graphics",
      "Print collateral",
      "Custom illustrations and icons",
      "Event and campaign design",
      "Ongoing design support",
    ],
    bestFor: "Brands that want cohesive visuals with a distinctive edge.",
    to: "/services/graphic-design",
  },
  {
    num: "05",
    title: "Brewery Branding",
    tagline: "From taproom to tap handle.",
    description:
      "Craft breweries need brands that are as bold as their beers. We build complete brewery identity systems — from logo and label design to taproom signage, merchandise, and brand guidelines — creating cohesive visual ecosystems that build recognition on the shelf and loyalty at the bar.",
    listLabel: "Capabilities",
    items: [
      "Brewery brand identity systems",
      "Craft beer label design",
      "Can & bottle label systems",
      "Taproom signage & environmental design",
      "Merchandise design",
      "Seasonal & limited-release labels",
    ],
    bestFor: "Craft breweries and beverage brands launching or refreshing their identity.",
    to: "/services/brewery-branding",
  },
];

export default function Services() {
  useSEO({
    title: "Services | Brand Identity, Packaging, Logo & Graphic Design | Black Rabbit Creative, Portsmouth NH",
    description: "Design services from Black Rabbit Creative in Portsmouth, NH — brand identity design, logo design, packaging design, graphic design & illustration for product-based businesses and bold brands across New Hampshire and New England.",
    canonical: "/services",
  });
  return (
    <div className="bg-white text-[#0B0B0B] min-h-screen pt-28 lg:pt-32 pb-7 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Hero statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-14"
        >
          <h1 className="brc-display font-black uppercase" style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", lineHeight: 0.9 }}>
            What we{" "}
            <em className="not-italic text-[#8869fd]">do.</em>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg leading-[1.5] mt-6 max-w-[30em]"
          >
            We don't do everything. We do the right things — with precision,
            taste, and zero filler.
          </motion.p>
        </motion.div>

        {/* p38: a real place from the studio's own library, hard edges */}
        <div className="relative -mx-6 md:-mx-12 lg:-mx-16 mb-7">
          <Photo
            name="studio"
            alt="The Black Rabbit studio wall: framed art around a neon sign reading Distinct By Design"
            position="center 40%"
            className="h-[clamp(220px,34vw,480px)]"
          />
          <Scratch mark="04" className="w-[80px] lg:w-[130px] right-[5%] bottom-[10%]" />
        </div>
        <RunningHead n="01" title="Services" />

        {/* Services list */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group border-t-[3px] border-[#0B0B0B] mt-5 pt-5 pb-12 md:pb-16"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

                {/* Number */}
                <div className="md:col-span-2">
                  <span className="brc-numeral">
                    {service.num}
                  </span>
                </div>

                {/* Title + tagline */}
                <div className="md:col-span-3">
                  <h2 className="text-[2.5rem] lg:text-5xl font-black uppercase mb-3">
                    {service.title}
                  </h2>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                    {service.tagline}
                  </p>
                </div>

                {/* Description + best for */}
                <div className="md:col-span-4">
                  <p className="text-base leading-[1.5] mb-4 whitespace-pre-line">
                    {service.description}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                    <span className="text-[#0B0B0B] font-bold">Best for: </span>
                    {service.bestFor}
                  </p>
                </div>

                {/* List items + CTA */}
                <div className="md:col-span-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-3">
                    {service.listLabel}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-base"
                      >
                        <span className="w-1.5 h-1.5 bg-[#0B0B0B] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.to}
                    className="brc-hit inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#0B0B0B] hover:text-[#8869fd] transition-colors duration-300 font-bold group/link"
                  >
                    Learn more
                    <ArrowUpRight
                      size={13}
                      className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 mb-14 lg:mb-20 pt-5 border-t-[3px] border-[#0B0B0B]"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-4">
            Have something in mind?
          </p>
          <Link
            href="/contact"
            className="inline-block font-black uppercase underline-offset-[0.12em] decoration-[0.05em] hover:underline"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}
          >
            Let's talk about it
          </Link>
        </motion.div>
        <PageFoot n="01" />
      </div>
    </div>
  );
}