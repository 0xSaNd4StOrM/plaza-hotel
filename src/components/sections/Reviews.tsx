"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PiArrowLeft, PiArrowRight, PiStarFill } from "react-icons/pi";
import SectionHeading from "@/components/ui-custom/SectionHeading";
import { testimonials } from "@/lib/content/testimonials";
import { cn } from "@/lib/utils";

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [go]);

  const t = testimonials[index];

  return (
    <section id="reviews" className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0">
        <Image
          src="/images/view-pyramids-clear.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-espresso/80" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 md:px-10">
        <SectionHeading
          light
          eyebrow="Guest Reviews"
          title="What Guests Remember Most"
          subtitle="A handful of the notes we've kept from recent stays."
        />

        <div className="relative mt-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.name}
              custom={direction}
              initial={{ opacity: 0, x: 60 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 * direction }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl sm:p-12"
            >
              <div className="flex gap-1 text-gold-light">
                {Array.from({ length: 5 }).map((_, i) => (
                  <PiStarFill
                    key={i}
                    className={cn(i >= t.rating && "text-sand-light/25")}
                  />
                ))}
              </div>
              <p className="mt-6 font-heading text-2xl italic leading-snug text-sand-light sm:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/20 font-heading text-lg text-gold-light">
                  {t.initials}
                </div>
                <div>
                  <p className="font-medium text-sand-light">{t.name}</p>
                  <p className="text-sm text-sand-light/60">
                    {t.origin} · {t.stayType}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => go(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-sand-light transition-colors hover:bg-white/10"
            >
              <PiArrowLeft />
            </button>
            <div className="flex gap-1">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  aria-label={`Show review from ${item.name}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className="grid h-6 min-w-6 place-items-center"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-7 bg-gold-light" : "w-2.5 bg-sand-light/30"
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => go(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-sand-light transition-colors hover:bg-white/10"
            >
              <PiArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
