"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PiWhatsappLogoFill } from "react-icons/pi";
import { gsap } from "@/lib/gsap";
import SplitText from "@/components/ui-custom/SplitText";
import MagneticButton from "@/components/ui-custom/MagneticButton";
import { defaultWhatsappMessage, site, whatsappHref } from "@/lib/content/site";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !parallaxRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-espresso"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div ref={parallaxRef} className="absolute inset-0">
          <div className="absolute inset-0 animate-hero-zoom">
            <Image
              src="/images/hero-room-view.jpg"
              alt="Bedroom at Skyline Pyramids & GEM View with a window looking directly onto the Great Pyramids of Giza and the Grand Egyptian Museum"
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/35 to-espresso/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/50 via-transparent to-transparent" />
      </div>

      <div
        aria-hidden
        className="animate-drift absolute right-[8%] top-[22%] hidden h-16 w-16 rounded-full border border-gold-light/40 sm:block"
      />
      <div
        aria-hidden
        className="animate-drift absolute left-[10%] top-[38%] hidden h-2 w-2 rounded-full bg-gold-light/70 sm:block"
        style={{ animationDelay: "2.5s" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 md:px-10 md:pb-32">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-gold-light"
        >
          Al Haram · Giza, Egypt
        </motion.span>

        <SplitText
          as="h1"
          text={site.tagline}
          delay={0.3}
          className="max-w-4xl font-heading text-[13vw] font-medium leading-[0.98] text-sand-light sm:text-6xl lg:text-[5.5rem]"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-7 max-w-lg text-balance text-base leading-relaxed text-sand-light/80 sm:text-lg"
        >
          {site.description} Rose-petal turndowns and breakfast served in
          your room with the Giza Plateau on the horizon.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <MagneticButton>
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-espresso shadow-xl shadow-black/20 transition-transform hover:scale-[1.03]"
            >
              <PiWhatsappLogoFill className="text-lg" />
              Check Availability
            </a>
          </MagneticButton>
          <a
            href="#rooms"
            className="text-sm font-medium uppercase tracking-wide text-sand-light/80 underline decoration-gold-light/50 underline-offset-8 transition-colors hover:text-sand-light"
          >
            View Rooms
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.35em] text-sand-light/70">
          Scroll
        </span>
        <div className="relative h-12 w-px overflow-hidden bg-sand-light/25">
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-gold-light"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
