'use client'

import { TagWord } from "../components/TagWord";
import { Photo } from "../components/GuidePage";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { useSEO } from "../components/useSEO";

function JotForm() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://form.jotform.com/jsform/242897098538072";
    script.async = true;
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return <div ref={containerRef} />;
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

export default function Contact() {
  useSEO({
    title: "Contact Black Rabbit Creative | Brand Identity & Packaging Design, Portsmouth NH",
    description: "Get in touch with Black Rabbit Creative — a brand identity, logo design, graphic design, and packaging design studio in Portsmouth, New Hampshire. Request a quote for branding, packaging, or visual identity projects for product-based businesses.",
    canonical: "/contact",
  });
  return (
    <div className="bg-[#0B0B0B] text-[#F4F1EA] min-h-screen pt-28 lg:pt-32 pb-7">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-10"
        >
          <div className="absolute hidden lg:block right-[5%] top-2">
            <TagWord word="Say hello" marks={["burst", "swirl"]} rotate={-5} style={{ fontSize: "clamp(4.5rem, 7.5vw, 7.5rem)" }} />
          </div>
          <h1 className="brc-display font-black uppercase mb-6" style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", lineHeight: 0.9 }}>Let's Talk</h1>
          <p className="text-lg leading-[1.5] max-w-[34em]">
            Ready to start your next project? Fill out the form below or reach us directly.
          </p>
        </motion.div>

        {/* Contact details — compact inline row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid sm:grid-cols-2 gap-x-3 gap-y-6 mb-14"
        >
          <div className="border-t-[3px] border-[#F4F1EA] pt-3">
            <span className="block text-base font-bold text-[#8869fd] mb-1">Email</span>
            <a href="mailto:hello@blackrabbit-creative.com" className="brc-hit inline-block text-xl font-bold hover:underline">
              hello@blackrabbit-creative.com
            </a>
          </div>
          <div className="border-t-[3px] border-[#F4F1EA] pt-3">
            <span className="block text-base font-bold text-[#8869fd] mb-1">Phone</span>
            <a href="tel:8024160905" className="brc-hit inline-block text-xl font-bold hover:underline">802-416-0905</a>
          </div>
        </motion.div>

        {/* JotForm — full width */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-20 lg:mb-28"
        >
          <h2 className="font-black uppercase mb-8" style={{ fontSize: "clamp(2.5rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>Start a project</h2>
          <JotForm />
        </motion.div>

        <div className="-mx-6 md:-mx-12 lg:-mx-16 mb-20 lg:mb-28">
          <Photo name="tugboats" alt="Tugboats and the bridge on the Portsmouth waterfront at dusk" position="center 55%" className="h-[clamp(240px,36vw,520px)]" />
        </div>

        {/* Moxie booking — full width */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h2 className="font-black uppercase mb-8" style={{ fontSize: "clamp(2.5rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>Book a discovery call</h2>
          <MoxieBooking />
          <div className="h-20" />
        </motion.div>

        {/* Reviews Widget */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <h2 className="font-black uppercase mb-8" style={{ fontSize: "clamp(2.5rem, 5.8vw, 5.25rem)", lineHeight: 0.92 }}>Reviews</h2>
          <div className="bg-[#F4F1EA] text-[#0B0B0B] p-6 md:p-10 mb-12">
            <div className="flex items-center gap-1 text-[#0B0B0B] text-xl mb-4" aria-label="5 star reviews">
              ★★★★★
            </div>

            <p className="text-lg md:text-xl font-semibold leading-relaxed text-black mb-3">
              Worked with Black Rabbit Creative?
            </p>

            <p className="text-sm md:text-base text-black/60 leading-relaxed mb-6 max-w-xl">
              Your feedback helps future clients feel confident choosing a creative partner.
            </p>

            <a
              href="https://g.page/r/CVgPQVm1INAxEAE/review"
              target="_blank"
              rel="noopener noreferrer"
              className="brc-btn"
            >
              Leave a Google review
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}