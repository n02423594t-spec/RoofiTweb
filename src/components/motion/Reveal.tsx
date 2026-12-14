"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { defaultViewport, fadeUp, reducedMotionVariants } from "@animations";

export function Reveal({
  children,
  className,
  delay = 0,
  variants = fadeUp,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
}) {
  const reduced = useReducedMotion();
  const selected = reduced ? reducedMotionVariants : variants;

  return (
    <motion.div
      className={className}
      initial="hidden"
      transition={{ delay }}
      variants={selected}
      viewport={defaultViewport}
      whileInView="visible"
    >
      {children}
    </motion.div>
  );
}
