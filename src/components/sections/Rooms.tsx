import Image from "next/image";
import SectionHeading from "@/components/ui-custom/SectionHeading";
import Reveal from "@/components/ui-custom/Reveal";
import { rooms } from "@/lib/content/rooms";
import { whatsappHref } from "@/lib/content/site";

export default function Rooms() {
  return (
    <section id="rooms" className="relative bg-muted/60 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Featured Rooms"
          title="A Room For Every Kind Of View"
          subtitle="Three rooms, each looking out toward the Pyramids or the Grand Egyptian Museum. One also includes a private balcony."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <Reveal key={room.id} delay={(i % 3) * 0.1}>
              <article className="group h-full overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-espresso/10">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                </div>

                <div className="p-7 sm:p-8">
                  <h3 className="font-heading text-2xl font-medium text-espresso">
                    {room.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {room.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {room.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-border bg-sand/50 px-3 py-1 text-xs text-espresso/80"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappHref(
                      `Hello! I'd like to ask about availability and pricing for the ${room.name} at Skyline Pyramids & GEM View.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gold-dark underline decoration-gold/40 underline-offset-4 transition-colors hover:text-espresso"
                  >
                    Enquire on WhatsApp →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
