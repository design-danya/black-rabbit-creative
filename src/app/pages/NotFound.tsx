'use client'
import Link from 'next/link';
import { useSEO } from "../components/useSEO";

export default function NotFound() {
  useSEO({
    title: "Page Not Found | Black Rabbit Creative",
    description: "The page you're looking for doesn't exist. Return to Black Rabbit Creative — branding and design studio in Portsmouth, NH.",
  });
  return (
    <section className="bg-white text-[#0B0B0B] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <h1 className="font-black uppercase" style={{ fontSize: 'clamp(3.5rem, 11vw, 10rem)', lineHeight: 0.88 }}>
            Page not found
          </h1>
          <p className="text-xl leading-[1.4] max-w-[28em] mt-8 mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link href="/" className="brc-btn">Return home</Link>
        </div>
        <img
          src="/assets/brand/nola-117.webp"
          alt="Nola, the studio's rabbit, looking out from under a starfish"
          className="lg:col-span-5 w-full max-w-[300px] lg:max-w-[440px] h-auto mx-auto"
        />
      </div>
    </section>
  );
}
