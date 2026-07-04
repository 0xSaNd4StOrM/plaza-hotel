import Image from "next/image";
import Reveal from "@/components/ui-custom/Reveal";
import AnimatedCounter from "@/components/ui-custom/AnimatedCounter";
import { site, whatsappHref } from "@/lib/content/site";

const stats = [
  { value: 5, suffix: "+", label: "Years Welcoming Guests" },
  { value: 1000, suffix: "+", label: "Guests Hosted" },
  { value: 3, suffix: "", label: "Boutique Rooms" },
  { value: 4.9, suffix: "/5", label: "Average Rating", decimals: 1 },
];

export default function About() {
  return (
    <section id="about" className="relative bg-background py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <div className="absolute inset-0 animate-hero-zoom">
                <Image
                  src="/images/about-corridor-art.jpg"
                  alt="Hallway at Skyline Pyramids & GEM View with hand-cut gold pyramid and camel line art"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-espresso/10" />
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <span className="mb-4 inline-block font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
              About The Inn
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-heading text-4xl font-medium leading-[1.1] text-espresso sm:text-5xl">
              A Small Inn, Built Around One Extraordinary View
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                {site.name} sits quietly in Al Haram, a few minutes from the
                Giza Plateau, in a building we renovated room by room, with
                hand-finished wood joinery, marble en-suites, and gold line
                art inspired by the monuments just outside.
              </p>
              <p>
                We kept it small on purpose. Three rooms means we know your
                name by the second morning and your coffee order by the
                third, and can promise a view of the Pyramids or the Grand
                Egyptian Museum from every one of them.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                    className="font-heading text-4xl font-medium text-espresso"
                  />
                  <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href={whatsappHref(
                "Hello! I'd like to know more about Skyline Pyramids & GEM View before booking."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gold-dark underline decoration-gold/40 underline-offset-4 transition-colors hover:text-espresso"
            >
              Ask Us Anything on WhatsApp →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
