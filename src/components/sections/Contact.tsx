import { PiMapPin, PiPhone, PiWhatsappLogoFill } from "react-icons/pi";
import SectionHeading from "@/components/ui-custom/SectionHeading";
import Reveal from "@/components/ui-custom/Reveal";
import MagneticButton from "@/components/ui-custom/MagneticButton";
import { defaultWhatsappMessage, site, whatsappHref } from "@/lib/content/site";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Contact"
          title="Come Find Us In Al Haram"
          subtitle="No booking portal, no forms. A message on WhatsApp is the fastest way to reach us."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-border bg-card p-8 sm:p-10">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <PiMapPin className="mt-1 shrink-0 text-2xl text-gold-dark" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Address
                    </p>
                    <a
                      href={site.mapsLinkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-base text-espresso hover:text-gold-dark"
                    >
                      {site.address}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <PiPhone className="mt-1 shrink-0 text-2xl text-gold-dark" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={site.phoneHref}
                      className="mt-1 block text-base text-espresso hover:text-gold-dark"
                    >
                      {site.phone}
                    </a>
                  </div>
                </li>
              </ul>

              <MagneticButton className="mt-10 self-start">
                <a
                  href={whatsappHref(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-sand-light shadow-lg shadow-espresso/20 transition-transform hover:scale-[1.03]"
                >
                  <PiWhatsappLogoFill className="text-lg text-gold-light" />
                  Message Us Now
                </a>
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[22rem] overflow-hidden rounded-[2rem] border border-border">
              <iframe
                src={site.mapsEmbedSrc}
                title={`${site.name} location map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[15%]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
