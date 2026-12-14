"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { motionEase } from "@animations";

export default function Template({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      initial={reduced ? false : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.24, ease: motionEase }}
    >
      {children}
    </motion.div>
  );
}
