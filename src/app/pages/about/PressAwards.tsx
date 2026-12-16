'use client'
import { TagWord } from "../../components/TagWord";
import Link from 'next/link';
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSEO } from "../../components/useSEO";

/**
 * The award row showed a hotlinked stock trophy while its alt text described
 * the Granite Roots label. Same image the case study and portfolio use, so it
 * is the actual winning work rather than a photograph of someone's trophy.
 */
const awardImage = "/assets/50e23837cf920f2e5faee0e0a19273c2909f747d.png";
/** Latest recognition: the Fortified Motherhood collateral that won in 2026. */
const latestAwardImage = "/assets/fortified-motherhood/hero-flatlay.webp";
// The official GDUSA winners symbol, as supplied by the awards office. It is
// black-on-white artwork and must not be recoloured, so it sits on its own
// white plate rather than being knocked out to suit the dark page.
const gdusaBadge = "/assets/awards/gdusa-health-wellness-2026.webp";

interface AwardRow {
  year: string;
  award: string;
  org: string;
  desc?: string;
}

interface PressRow {
  year: string;
  publication: string;
  title: string;
  desc: string;
}

const majorAwards: AwardRow[] = [
  { year: "2024", award: "Advanced Achievement Award", org: "Full Sail University", desc: "Awarded for exceptional mastery and leadership; only one per cohort." },
  { year: "2024", award: "Course Director Award", org: "Full Sail University", desc: "Recognized for leadership and mastery in the Copywriting course." },
  { year: "2021", award: "Goldman Sachs 10,000 Small Businesses", org: "Goldman Sachs", desc: "Participation in a prestigious business program to enhance strategic planning." },
];

const professionalRecognition: AwardRow[] = [
  { year: "2026", award: "Health+Wellness Design Award", org: "Graphic Design USA (for Fortified Motherhood)" },
  { year: "2025", award: "American Package Design Award", org: "Graphic Design USA (for Granite Roots Beer Label)" },
  { year: "2024", award: "Course Director Award — Copywriting", org: "Full Sail University" },
  { year: "2024", award: "Advanced Achievement Award", org: "Full Sail University" },
  { year: "2023", award: "Best Rebranding Campaign", org: "Local Business Awards (for Cheshire Children's Museum)" },
  { year: "2022", award: "Excellence in Visual Identity", org: "New England Design Awards" },
  { year: "2021", award: "Outstanding Community Art Leadership", org: "Arts Alive Monadnock" },
  { year: "2020–2022", award: "Multiple Awards (Machina Kitchen & ArtBar)", org: 'Including "Best & Brightest Companies to Work For" and "Best Cocktails in NH"' },
  { year: "2017–2019", award: "NH Governor's Millennial Advisory Council", org: "Governor Chris Sununu Appointment" },
  { year: "2018", award: "Keene Sentinel Trendsetter Award", org: "Keene Sentinel" },
  { year: "2017", award: "TEDx Keene Co-Founder Recognition", org: "TEDx Organization" },
];

const pressItems: PressRow[] = [
  { year: "2025", publication: "The Keene Sentinel", title: "Creative Can Beauty for the Eye of the Beer-holder", desc: "Feature on the award-winning beer label design." },
  { year: "2024", publication: "My Keene Now Radio", title: "Monadtalk with Luca Paris, Black Rabbit Creative", desc: "Radio interview discussing design philosophy and business approach." },
  { year: "2023", publication: "Only In Your State", title: "Dine In An Art Gallery At This Farm-To-Table Restaurant", desc: "Feature on restaurant design and branding." },
  { year: "2022", publication: "NH Business Review", title: "Local Entrepreneur Makes National Impact", desc: "Profile on business leadership and community development." },
  { year: "2021", publication: "New Hampshire Magazine", title: "Rising Stars in New Hampshire Business", desc: "Recognition as an emerging business leader." },
  { year: "2020", publication: "Restaurant Business Magazine", title: "Art Meets Hospitality: A Unique Concept", desc: "National feature on an innovative restaurant concept." },
];

const sectionLabel = "block text-base text-[#8869fd] mb-12";

export default function PressAwards() {
  useSEO({
    title: "Press & Awards | Black Rabbit Creative — Branding & Design Studio Portsmouth NH",
    description:
      "Awards, press coverage, and recognition for Black Rabbit Creative. GDUSA Package Design Award winner, Goldman Sachs 10KSB alumni, featured in NH Business Review, Keene Sentinel, and more.",
    canonical: "/about/press-awards",
  });

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">
      {/* ─── HERO ─── */}
      <section className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-28 lg:pt-32 pb-14 lg:pb-20">
        <div className="absolute hidden lg:block right-[7%] top-[8.5rem]">
          <TagWord word="Winner" marks={["burst"]} rotate={-5} style={{ fontSize: "clamp(4.5rem, 7.5vw, 7.5rem)" }} />
        </div>
        <Link
          href="/about"
          className="brc-hit inline-flex items-center gap-2 text-base hover:text-[#8869fd] transition-colors mb-10"
        >
          <ArrowLeft size={12} /> About
        </Link>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={sectionLabel}
        >
          Recognition & Coverage
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="brc-display font-black uppercase"
          style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", lineHeight: 0.9 }}
        >
          Press &{" "}
          <em className="not-italic text-[#8869fd]">Awards</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg leading-[1.5] max-w-[38em] mt-8"
        >
          Black Rabbit Creative has consistently been recognized for excellence in design, business leadership, and community involvement across New Hampshire and beyond.
        </motion.p>
      </section>

      {/* ─── LATEST RECOGNITION HIGHLIGHT ─── */}
      <section className="bg-white text-[#0B0B0B] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className=""
          >
            <div className="grid md:grid-cols-12 gap-8 md:gap-6 items-start">
              <div className="md:col-span-5 order-2 md:order-1 grid grid-cols-2 gap-3 items-start">
                <div className="bg-white p-3">
                  <img
                    src={gdusaBadge}
                    alt="Graphic Design USA Health + Wellness Design Award, 2026 Winner"
                    width={600}
                    height={747}
                    className="w-full h-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  src={latestAwardImage}
                  alt="2026 GDUSA Health+Wellness Design Award — Fortified Motherhood brand collateral designed by Black Rabbit Creative"
                  className="w-full h-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="md:col-span-7 order-1 md:order-2 md:pl-6">
                <div className="mb-6">
                  <div>
                    <p className="text-lg mb-3">Latest recognition, 2026</p>
                    <h2
                      className="font-black uppercase"
                      style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
                    >
                      Health+Wellness Design Award
                    </h2>
                  </div>
                </div>
                <p className="text-lg leading-[1.5]">
                  Fortified Motherhood won a 2026 Health+Wellness Design Award from Graphic Design USA, in the 25th annual edition of the program. The category spans traditional medicine, healthcare services, healthy lifestyles, self-care and public health, judged across design firms, agencies, corporations and institutions.
                </p>
                <p className="text-lg leading-[1.5] mt-4">
                  It is the studio&rsquo;s second GDUSA award, after the 2025 American Package Design Award for the Granite Roots <em className="not-italic font-bold">Cheshire Czech</em> beer label &mdash; two wins in two different disciplines.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── MAJOR AWARDS ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}>
            Major awards
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-3 gap-y-10 mb-12 lg:mb-14">
            {majorAwards.map((a, i) => (
              <motion.div
                key={a.award}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="border-t-[3px] border-[#F4F1EA] pt-4 pr-4 flex flex-col"
              >
                <span className="text-[#8869fd] text-sm font-mono mb-4">{a.year}</span>
                <h3 className="font-black uppercase text-[2rem] mb-3">
                  {a.award}
                </h3>
                <p className="text-base mb-4">{a.org}</p>
                {a.desc && (
                  <p className="text-base leading-[1.5]">{a.desc}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROFESSIONAL RECOGNITION TIMELINE ─── */}
      <section className="bg-white text-[#0B0B0B] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}>
            Professional recognition
          </h2>

          <div>
            {professionalRecognition.map((item, i) => (
              <motion.div
                key={`${item.year}-${item.award}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className="border-t border-[#0B0B0B] py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start"
              >
                <span className="md:col-span-2 text-[#8869fd] text-sm font-mono shrink-0">
                  {item.year}
                </span>
                <h3 className="md:col-span-5 font-bold text-lg leading-snug">
                  {item.award}
                </h3>
                <p className="md:col-span-5 text-base leading-[1.5]">
                  {item.org}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRESS COVERAGE ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase max-w-[10em] mb-12 lg:mb-16" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.9 }}>
            Recent press coverage
          </h2>

          <div className="space-y-0">
            {pressItems.map((item, i) => (
              <motion.div
                key={`${item.year}-${item.publication}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="border-t border-[#F4F1EA] py-6"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                  <div className="shrink-0 md:w-20">
                    <span className="text-[#8869fd] text-sm font-mono">{item.year}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-base mb-2">
                      {item.publication}
                    </p>
                    <h3 className="font-bold text-xl leading-snug mb-2">
                      "{item.title}"
                    </h3>
                    <p className="text-base leading-[1.5] max-w-[40em]">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative py-20 lg:py-28">
        <img
          src="/assets/brand/photo/gdusa-magazine.webp"
          alt="The GDUSA 2026 Health + Wellness annual, held open by hand in the studio"
          width={768}
          height={1024}
          loading="lazy"
          decoding="async"
          className="hidden lg:block absolute right-0 top-0 h-full w-[38%] object-cover"
        />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-black uppercase max-w-[9em] lg:max-w-[54%] mt-8 mb-8"
            style={{ fontSize: "clamp(3rem, 6.4vw, 6.25rem)", lineHeight: 0.9 }}
          >
            Ready to build something{" "}
            <em className="not-italic text-[#8869fd]">award-winning?</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg leading-[1.5] mb-8 max-w-[34em]"
          >
            Let's create work that gets noticed — and gets results.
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
                Start a project <ArrowRight size={14} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}