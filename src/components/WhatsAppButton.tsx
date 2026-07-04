"use client";

import { motion } from "framer-motion";
import { PiWhatsappLogoFill } from "react-icons/pi";
import { defaultWhatsappMessage, whatsappHref } from "@/lib/content/site";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappHref(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-3xl text-white shadow-xl shadow-black/20 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/60 motion-reduce:hidden" />
      <PiWhatsappLogoFill />
    </motion.a>
  );
}
