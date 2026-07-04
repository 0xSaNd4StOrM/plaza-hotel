import { SiFacebook, SiInstagram, SiTripadvisor } from "react-icons/si";
import { navLinks, site } from "@/lib/content/site";

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: SiInstagram },
  { label: "Facebook", href: "https://facebook.com", Icon: SiFacebook },
  { label: "TripAdvisor", href: "https://tripadvisor.com", Icon: SiTripadvisor },
];

export default function Footer() {
  return (
    <footer className="relative bg-espresso pb-10 pt-20 text-sand-light">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-heading text-3xl font-medium">{site.shortName}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-gold-light">
              Pyramids &amp; GEM View
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-light/65">
              {site.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-lg transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-light">
              Quick Links
            </p>
            <ul className="mt-5 space-y-3 text-sm text-sand-light/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-sand-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-light">
              Get In Touch
            </p>
            <ul className="mt-5 space-y-3 text-sm text-sand-light/70">
              <li>{site.address}</li>
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-sand-light">
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-sand-light/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Al Haram, Giza Governorate, Egypt</p>
        </div>
      </div>
    </footer>
  );
}
