"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SplitText({
  text,
  className,
  wordClassName,
  delay = 0,
  staggerDelay = 0.045,
  as = "span",
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  staggerDelay?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const Wrapper = as;

  return (
    <Wrapper className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom"
        >
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: shouldReduceMotion ? 0 : "110%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * staggerDelay,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Wrapper>
  );
}
