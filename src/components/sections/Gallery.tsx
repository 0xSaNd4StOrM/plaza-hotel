"use client";

import { useState } from "react";
import Image from "next/image";
import { PiArrowLeft, PiArrowRight, PiMagnifyingGlassPlus } from "react-icons/pi";
import SectionHeading from "@/components/ui-custom/SectionHeading";
import Reveal from "@/components/ui-custom/Reveal";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { gallery } from "@/lib/content/gallery";
import { cn } from "@/lib/utils";

const spanClass: Record<(typeof gallery)[number]["span"], string> = {
  tall: "aspect-[3/4.2]",
  normal: "aspect-square",
  wide: "aspect-[4/3.1]",
};

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? gallery[activeIndex] : null;

  function go(delta: number) {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + delta + gallery.length) % gallery.length);
  }

  return (
    <section id="gallery" className="relative bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Hotel Gallery"
          title="Every Corner, In Its Best Light"
          subtitle="Rooms, marble en-suites, breakfast with a view, and the hand-cut gold line art that greets you in every corridor."
        />

        <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((image, i) => (
            <Reveal key={image.src} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-2xl bg-muted",
                  spanClass[image.span]
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/30">
                  <PiMagnifyingGlassPlus className="scale-75 text-3xl text-sand-light opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
      >
        <DialogContent
          showCloseButton
          className="max-w-[92vw] border-none bg-transparent p-0 ring-0 sm:max-w-4xl"
        >
          <DialogTitle className="sr-only">{active?.alt ?? "Gallery image"}</DialogTitle>
          {active && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-espresso">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="92vw"
                className="object-contain"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-sand-light/90 text-espresso transition-transform hover:scale-105"
              >
                <PiArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-sand-light/90 text-espresso transition-transform hover:scale-105"
              >
                <PiArrowRight />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
