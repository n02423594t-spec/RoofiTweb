"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@utils/cn";

export function ParallaxMedia({
  alt,
  className,
  imageClassName,
  distance = 40,
  ...props
}: ImageProps & { imageClassName?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-distance, distance]);

  return (
    <div className={cn("relative overflow-hidden", className)} ref={ref}>
      <motion.div className="relative size-full scale-[1.12]" style={{ y }}>
        <Image alt={alt} className={cn("size-full object-cover", imageClassName)} {...props} />
      </motion.div>
    </div>
  );
}
