import Link from 'next/link';
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * People I can introduce a client to. Every listing is an introduction, not a
 * partnership: each person is hired and paid directly. Kristy's terms: never
 * suggest a partnership, never limit the client's choice, no referral fees.
 * Leave legal prices off the page. Add a person by adding a block to the list.
 */
const mail = "mailto:hello@blackrabbit-creative.com?subject=";

export default function Collaborators() {
  return (
    <div className="bg-white text-[#0B0B0B]">
      {/* ─── HERO ─── */}
      <section className="bg-[#0B0B0B] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-28 lg:pt-32 pb-14 lg:pb-20">
          <Link href="/about" className="brc-hit inline-flex items-center gap-2 text-base mb-10">
            <ArrowLeft size={12} /> About
          </Link>
          <h1 className="brc-display font-black uppercase" style={{ fontSize: "clamp(3.25rem, 12vw, 10rem)", lineHeight: 0.9 }}>
            Collaborators
          </h1>
          <p className="text-lg leading-[1.5] max-w-[34em] mt-8">
            I design brands. Some projects also need a skill I don&rsquo;t have. These are people I can introduce you to when yours does.
          </p>
        </div>
      </section>

      {/* ─── KRISTY LEGOAS ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-10">
          <div className="lg:col-span-5">
            <img
              src="/assets/collaborators/kristy-legoas.webp"
              alt="Kristy Legoas, attorney at Boynton Waldron Doleac Woodman & Scott"
              width={1100}
              height={1210}
              className="w-full h-auto"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-black uppercase mb-4" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.92 }}>
              Kristy Legoas
            </h2>
            <p className="text-lg leading-[1.5] mb-10">
              Attorney, trademark and copyright
              <br />
              Boynton Waldron Doleac Woodman &amp; Scott, P.A.
            </p>
            <div className="border-t-[3px] border-[#0B0B0B] pt-4 mb-8">
              <h3 className="font-black uppercase text-[2rem] leading-none mb-3">What Kristy does</h3>
              <p className="text-lg leading-[1.5]">
                Kristy&rsquo;s practice focuses on trademark, copyright and intellectual property: helping businesses, entrepreneurs and creators protect their names, logos and creative work.
              </p>
            </div>
            <div className="border-t-[3px] border-[#0B0B0B] pt-4 mb-8">
              <h3 className="font-black uppercase text-[2rem] leading-none mb-3">When to talk</h3>
              <p className="text-lg leading-[1.5]">
                Ideally before I start drawing, while your name is still easy to change. Then again when the mark is final and ready to file.
              </p>
            </div>
            <div className="border-t-[3px] border-[#0B0B0B] pt-4 mb-10">
              <h3 className="font-black uppercase text-[2rem] leading-none mb-3">How it works</h3>
              <p className="text-lg leading-[1.5]">
                Tell me you&rsquo;d like to talk and I&rsquo;ll introduce you by email. Kristy works independently of my studio. You&rsquo;d hire and pay Kristy directly, no referral fee changes hands, and you&rsquo;re free to choose any attorney, or none.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-8">
              <a href={`${mail}Introduction%20to%20Kristy%20Legoas`} className="brc-btn">
                Ask for an introduction <ArrowRight size={16} />
              </a>
              <img
                src="/assets/collaborators/boynton-waldron.webp"
                alt="Boynton Waldron Doleac Woodman & Scott, P.A."
                width={600}
                height={400}
                className="w-[174px] h-auto bg-[#FFFFFF] p-3"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── JOIN ─── */}
      <section className="bg-[#0B0B0B] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <h2 className="font-black uppercase mb-8" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 0.92 }}>
            Join the <em className="not-italic brc-mark">collaboration</em>
          </h2>
          <p className="text-lg leading-[1.5] max-w-[34em] mb-8">
            Web designers, developers, photographers, writers, printers: if you&rsquo;d like to work on brands together, tell me what you do and show me something you&rsquo;re proud of.
          </p>
          <a href={`${mail}Join%20the%20collaboration`} className="brc-btn">
            Join the collaboration <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
