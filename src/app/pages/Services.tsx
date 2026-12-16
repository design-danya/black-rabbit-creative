'use client'
import { TagWord } from "../components/TagWord";
import { motion } from "motion/react";
import Link from 'next/link';
import { ArrowUpRight } from "lucide-react";
import { Photo } from "../components/GuidePage";
import { useSEO } from "../components/useSEO";

const services = [
  {
    title: "Brand Identity Design",
    tagline: "A whole brand, drawn to work together.",
    description:
      "Brand identity design covers the logo and everything around it: type, color, illustration and the rules for using them. Your sign, your label and your website look like they came from the same place, and people know it's you.",
    listLabel: "Includes",
    items: [
      "Brand strategy foundations",
      "Primary and secondary logos",
      "Typography system",
      "Color palette",
      "Core brand assets",
      "Brand guidelines",
    ],
    bestFor: "A new business, or one that has outgrown its first logo.",
    to: "/services/brand-identity",
  },
  {
    title: "Logo Design",
    tagline: "One mark nobody else could use.",
    description:
      "A good logo is simple enough to remember and specific enough that it could only be yours. I draw it by hand, then test it small, large and in one color, so it holds up on a business card and on a truck.",
    listLabel: "Focus areas",
    items: [
      "Custom logo design",
      "Wordmarks and brand marks",
      "Responsive logo variations",
      "File packages for real-world use",
    ],
    bestFor: "A business that needs the mark now and the rest later.",
    to: "/services/logo-design",
  },
  {
    title: "Packaging Design",
    tagline: "Made to be picked up.",
    description:
      "A shopper gives your package a few seconds, next to ten others. Packaging design has to stop them, say what it is and make them want it. I design the label or box, then set up the files for your printer.",
    listLabel: "Capabilities",
    items: [
      "Product packaging design",
      "Label systems",
      "Retail and shelf-ready layouts",
      "Print production setup",
      "Packaging line extensions",
    ],
    bestFor: "A product that's better than its package.",
    to: "/services/packaging-design",
  },
  {
    title: "Graphic Design & Illustration",
    tagline: "Everything else your brand has to show up on.",
    description:
      "Menus, posters, postcards, social graphics, event signs. Once you have a brand, every piece should look like it belongs to it.\n\nI also draw custom illustrations and icons: a plant, an animal, a building, whatever tells people it's you.",
    listLabel: "Common projects",
    items: [
      "Marketing and promotional materials",
      "Social and digital graphics",
      "Print collateral",
      "Custom illustrations and icons",
      "Event and campaign design",
      "Ongoing design support",
    ],
    bestFor: "A business with a brand already, and a list of things that need designing.",
    to: "/services/graphic-design",
  },
  {
    title: "Brewery Branding",
    tagline: "From taproom to tap handle.",
    description:
      "Brewery branding has to work on a can in a cold case and on a sign across a dark room. I design the logo, the beer labels, the taproom signs, the merchandise and the brand guidelines, so a new release still looks like your brewery.",
    listLabel: "Capabilities",
    items: [
      "Brewery brand identity systems",
      "Craft beer label design",
      "Can & bottle label systems",
      "Taproom signage & environmental design",
      "Merchandise design",
      "Seasonal & limited-release labels",
    ],
    bestFor: "A craft brewery or drinks brand that's opening, or due for a new look.",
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
          className="mb-12 lg:mb-16"
        >
          <h1 className="brc-display font-black uppercase" style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", lineHeight: 0.9 }}>
            What I{" "}
            <em className="not-italic brc-mark">do.</em>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg leading-[1.5] mt-6 max-w-[30em]"
          >
            I draw brands by hand, for businesses that don't want to look like
            everyone else in their category. Start with the one you need.
          </motion.p>
        </motion.div>

        {/* p38: a real place from the studio's own library, hard edges */}
        <div className="relative -mx-6 md:-mx-12 lg:-mx-16 mb-16 lg:mb-24">
          <Photo
            name="candlelit"
            alt="A table set for dinner in a dark, wood-paneled room, lit by one small lamp"
            position="center 52%"
            className="h-[clamp(220px,34vw,480px)]"
          />
          <div className="absolute left-[6%] bottom-[14%]">
            <TagWord word="Drawn" marks={["burst"]} rotate={-5} style={{ fontSize: "clamp(3.25rem, 9vw, 8.5rem)" }} />
          </div>
        </div>

        {/* Services list */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group border-t-[3px] border-[#0B0B0B] mt-5 pt-5 pb-12 md:pb-16"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

                {/* Title + tagline */}
                <div className="md:col-span-5 md:pr-6">
                  <h2 className="font-black uppercase mb-4" style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.9 }}>
                    {service.title}
                  </h2>
                  <p className="text-base">
                    {service.tagline}
                  </p>
                </div>

                {/* Description + best for */}
                <div className="md:col-span-4">
                  <p className="text-base leading-[1.5] mb-4 whitespace-pre-line">
                    {service.description}
                  </p>
                  <p className="text-base">
                    <span className="text-[#0B0B0B] font-bold">Best for: </span>
                    {service.bestFor}
                  </p>
                </div>

                {/* List items + CTA */}
                <div className="md:col-span-3">
                  <p className="text-base mb-3">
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
                    className="brc-hit inline-flex items-center gap-2 text-base text-[#0B0B0B] hover:text-[#8869fd] transition-colors duration-300 font-bold group/link"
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
          className="mt-6 mb-12 lg:mb-16 pt-5 border-t-[3px] border-[#0B0B0B]"
        >
          <p className="text-base mb-4">
            Have something in mind?
          </p>
          <Link
            href="/contact"
            className="inline-block font-black uppercase underline-offset-[0.12em] decoration-[0.05em] hover:underline"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}
          >
            Start a project
          </Link>
        </motion.div>
      </div>
    </div>
  );
}