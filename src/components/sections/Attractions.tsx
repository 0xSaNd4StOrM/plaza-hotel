"use client";

import { useEffect, useRef, useState } from "react";
import { PiCarSimple, PiCompassRose, PiMapPinLine } from "react-icons/pi";
import { gsap } from "@/lib/gsap";
import SectionHeading from "@/components/ui-custom/SectionHeading";
import { attractions } from "@/lib/content/attractions";
import { cn } from "@/lib/utils";

export default function Attractions() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [desktopPin, setDesktopPin] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const enablePin = mq.matches && !reduceMotion;
    setDesktopPin(enablePin);
    if (!enablePin) return;

    const track = trackRef.current;
    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="attractions"
      ref={sectionRef}
      className="relative overflow-hidden bg-sand-light py-28 md:py-32 lg:min-h-screen lg:py-0"
    >
      <div className="flex h-full w-full flex-col justify-center gap-10 lg:gap-14">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
          <SectionHeading
            align="left"
            eyebrow="Nearby Attractions"
            title="The Plateau Is Just The Start"
            subtitle="A short drive from the inn, Giza opens onto five thousand years of history."
          />
        </div>

        <div
          ref={trackRef}
          className={cn(
            "flex gap-6 pb-4",
            desktopPin
              ? "overflow-visible pl-6 md:pl-10"
              : "snap-x snap-mandatory overflow-x-auto px-6 md:px-10"
          )}
        >
          {attractions.map((attraction) => (
            <div
              key={attraction.name}
              className="w-[80vw] shrink-0 snap-start rounded-3xl border border-border bg-card p-8 shadow-sm sm:w-[45vw] lg:w-[24vw]"
            >
              <PiCompassRose className="text-3xl text-gold-dark" />
              <h3 className="mt-5 font-heading text-xl font-medium text-espresso">
                {attraction.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {attraction.description}
              </p>
              <div className="mt-6 flex items-center gap-4 border-t border-border pt-4 text-xs font-medium uppercase tracking-wide text-espresso/70">
                <span className="inline-flex items-center gap-1.5">
                  <PiMapPinLine className="text-gold-dark" />
                  {attraction.distance}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PiCarSimple className="text-gold-dark" />
                  {attraction.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
