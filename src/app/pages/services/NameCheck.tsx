import Link from 'next/link';

/**
 * Where a trademark attorney fits in a project. An introduction only: legal
 * work is never part of a package, the client hires and pays the attorney
 * directly, no referral fee moves either way, and they can choose anyone or
 * no one. Keep the copy inside those lines. The Collaborators page names who.
 */
const steps = [
  {
    title: "Before I draw",
    body: "We look at your name together while it's still easy to change. A mark built on a name you can't use is an expensive mistake.",
  },
  {
    title: "If you want legal advice",
    body: "I'm a designer, not a lawyer. A trademark attorney can search the name and tell you what they find. I can introduce you to one, or you can choose your own.",
  },
  {
    title: "Once the mark is final",
    body: "A name and a logo are separate trademark applications. I bring that up early, because filing both changes your budget.",
  },
];

export function NameCheck() {
  return (
    <section className="bg-white text-[#0B0B0B] px-6 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-[#0B0B0B]">
      <div className="max-w-[1312px] mx-auto">
        <h2
          className="font-black uppercase max-w-[12em] mb-12 lg:mb-16"
          style={{ fontSize: "clamp(2.75rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}
        >
          Check the name <em className="not-italic brc-mark">first.</em>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
          {steps.map((s) => (
            <div key={s.title} className="border-t-[3px] border-[#0B0B0B] pt-4">
              <h3 className="font-black uppercase text-[2rem] leading-none mb-4">{s.title}</h3>
              <p className="text-lg leading-[1.5]">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="text-lg leading-[1.5] max-w-[38em] mt-12 lg:mt-16">
          Legal work isn't part of my packages. You'd hire and pay the attorney directly, and I don't take a referral fee.
        </p>
        <Link href="/about/collaborators" className="brc-hit inline-block text-lg underline underline-offset-4 mt-6">
          Meet my collaborators
        </Link>
      </div>
    </section>
  );
}
