"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PiList, PiX, PiWhatsappLogoFill } from "react-icons/pi";
import { cn } from "@/lib/utils";
import { navLinks, whatsappHref, defaultWhatsappMessage } from "@/lib/content/site";
import { useLenis } from "./SmoothScrollProvider";
import MagneticButton from "./ui-custom/MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -88 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid
          ? "bg-sand-light/90 shadow-[0_1px_0_0_var(--border)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="flex flex-col leading-none"
        >
          <span
            className={cn(
              "font-heading text-2xl font-medium tracking-tight transition-colors",
              solid ? "text-espresso" : "text-sand-light"
            )}
          >
            Skyline
          </span>
          <span
            className={cn(
              "text-[0.6rem] font-sans uppercase tracking-[0.35em] transition-colors",
              solid ? "text-gold-dark" : "text-gold-light"
            )}
          >
            Pyramids &amp; GEM View
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "group relative font-sans text-sm tracking-wide transition-colors",
                  solid ? "text-espresso/80 hover:text-espresso" : "text-sand-light/85 hover:text-sand-light"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
                    solid ? "bg-gold-dark" : "bg-gold-light"
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <MagneticButton>
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-medium text-sand-light shadow-lg shadow-espresso/20 transition-transform hover:scale-[1.03]"
            >
              <PiWhatsappLogoFill className="text-lg text-gold-light" />
              Book on WhatsApp
            </a>
          </MagneticButton>
        </div>

        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
          className={cn(
            "grid h-10 w-10 place-items-center rounded-full transition-colors lg:hidden",
            solid ? "text-espresso" : "text-sand-light"
          )}
        >
          {menuOpen ? <PiX className="text-2xl" /> : <PiList className="text-2xl" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-sand-light lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 pb-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block border-b border-border/60 py-3 font-heading text-xl text-espresso"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * navLinks.length, duration: 0.4 }}
                className="mt-3"
              >
                <a
                  href={whatsappHref(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-medium text-sand-light"
                >
                  <PiWhatsappLogoFill className="text-lg text-gold-light" />
                  Book on WhatsApp
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
