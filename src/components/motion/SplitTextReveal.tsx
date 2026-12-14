"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionEase } from "@animations";

export function SplitTextReveal({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span className="block overflow-hidden" key={line}>
          <motion.span
            className="block"
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
            viewport={{ once: true, amount: 0.4 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + index * 0.08, duration: 0.64, ease: motionEase }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
