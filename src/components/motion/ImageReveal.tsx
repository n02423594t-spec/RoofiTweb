"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { motionEase } from "@animations";
import { cn } from "@utils/cn";

export function ImageReveal({
  alt,
  className,
  imageClassName,
  ...props
}: ImageProps & { imageClassName?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: "inset(0 0 14% 0)" }}
      viewport={{ once: true, amount: 0.25 }}
      whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.72, ease: motionEase }}
    >
      <motion.div
        className="relative size-full"
        initial={reduced ? { scale: 1 } : { scale: 1.06 }}
        viewport={{ once: true, amount: 0.25 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, ease: motionEase }}
      >
        <Image alt={alt} className={imageClassName} {...props} />
      </motion.div>
    </motion.div>
  );
}
