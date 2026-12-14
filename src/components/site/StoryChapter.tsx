"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { motionEase } from "@animations";
import { Button } from "@components/ui";
import type { StoryChapterItem } from "@data/roofit";
import { cn } from "@utils/cn";

const backgrounds = {
  light: "bg-[var(--light-section)] text-charcoal",
  dark: "bg-charcoal text-white",
  brand: "bg-primary text-white",
  muted: "bg-surface-soft text-charcoal",
};

const textItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: motionEase } },
};

export function StoryChapter({
  chapter,
  extraTopPadding = false,
}: {
  chapter: StoryChapterItem;
  extraTopPadding?: boolean;
}) {
  const reduced = useReducedMotion();
  const imageFirst = chapter.imagePosition === "left";
  const dark = chapter.background === "dark" || chapter.background === "brand";

  return (
    <section
      className={cn(
        "relative overflow-hidden lg:min-h-[72vh]",
        backgrounds[chapter.background],
        extraTopPadding && "lg:pt-16",
      )}
      id={chapter.id}
    >
      {chapter.accentWord ? (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute right-4 top-8 hidden select-none text-[15vw] font-black uppercase leading-none opacity-[0.055] lg:block",
            dark ? "text-white" : "text-charcoal",
          )}
        >
          {chapter.accentWord}
        </span>
      ) : null}

      {/* Mobile & Tablet Flow */}
      <motion.div
        className="mobile-container relative flex flex-col py-[var(--section-spacing-mobile)] lg:hidden"
        initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.52, ease: motionEase }}
        viewport={{ once: true, amount: 0.2 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <p className={cn("text-xs font-black uppercase tracking-[0.16em]", dark ? "text-accent" : "text-primary")}>
          {chapter.number} / {chapter.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-[var(--mobile-type-display)] font-black uppercase leading-[0.94] tracking-normal">
          <span className="block">{chapter.titlePrefix}</span>
          <span className="block text-accent">{chapter.titleHighlight}</span>
          {chapter.titleSuffix ? <span className="block">{chapter.titleSuffix}</span> : null}
        </h2>

        <div className="relative mt-6 aspect-square w-full overflow-hidden rounded-2xl border border-white/15 shadow-[var(--shadow-lifted)] sm:aspect-[16/10]">
          <Image
            alt={chapter.imageAlt}
            className="object-cover"
            fill
            sizes="94vw"
            src={chapter.image}
          />
        </div>

        <div className="mt-6">
          {chapter.quote ? (
            <p className={cn("text-base font-semibold leading-7", dark ? "text-white/90" : "text-charcoal-soft")}>
              {chapter.quote}
            </p>
          ) : null}
          <p className={cn("mt-3 text-sm leading-7 sm:text-base", dark ? "text-white/75" : "text-muted")}>
            {chapter.description}
          </p>
          <Button
            asChildLike
            className={cn("mt-6", dark && "border-accent bg-accent text-charcoal hover:bg-[var(--accent-soft)]")}
            href={chapter.href}
            rightIcon={<ArrowRight size={17} />}
            variant={dark ? "secondary" : "primary"}
          >
            {chapter.linkLabel}
          </Button>
        </div>
      </motion.div>

      {/* Desktop Alternating Editorial Flow */}
      <div className="relative mx-auto hidden min-h-[72vh] max-w-[var(--container-wide)] items-center gap-12 px-8 py-20 lg:grid lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className={cn("relative z-10 max-w-[35rem]", imageFirst && "lg:order-2")}
          initial="hidden"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          viewport={{ once: true, amount: 0.3 }}
          whileInView="visible"
        >
          <motion.p
            className={cn("text-sm font-black uppercase tracking-[0.18em]", dark ? "text-accent" : "text-primary")}
            variants={textItem}
          >
            {chapter.number} / {chapter.eyebrow}
          </motion.p>
          <h2 className="public-section-heading mt-4 text-[clamp(2.5rem,4.4vw,4.2rem)] leading-[0.94]">
            <motion.span className="block" variants={textItem}>
              {chapter.titlePrefix}
            </motion.span>
            <motion.span className={cn("block", dark ? "text-accent" : "text-primary")} variants={textItem}>
              {chapter.titleHighlight}
            </motion.span>
            {chapter.titleSuffix ? (
              <motion.span className="block" variants={textItem}>
                {chapter.titleSuffix}
              </motion.span>
            ) : null}
          </h2>
          {chapter.quote ? (
            <motion.p
              className={cn("mt-6 text-lg font-semibold leading-7", dark ? "text-white/88" : "text-charcoal-soft")}
              variants={textItem}
            >
              {chapter.quote}
            </motion.p>
          ) : null}
          <motion.p
            className={cn("mt-4 text-[0.98rem] leading-7", dark ? "text-white/74" : "text-muted")}
            variants={textItem}
          >
            {chapter.description}
          </motion.p>
          <motion.div className="mt-7" variants={textItem}>
            <Button
              asChildLike
              className={cn(dark && "border-accent bg-accent text-charcoal hover:bg-[var(--accent-soft)]")}
              href={chapter.href}
              rightIcon={<ArrowRight size={18} />}
              variant={dark ? "secondary" : "primary"}
            >
              {chapter.linkLabel}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className={cn("relative aspect-square max-h-[34rem] w-full", imageFirst ? "lg:order-1" : "lg:order-2")}
          initial={
            reduced
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: imageFirst ? -56 : 56, scale: 0.96 }
          }
          transition={{ duration: 0.52, ease: motionEase }}
          viewport={{ once: true, amount: 0.25 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
        >
          <div className="relative size-full overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_28px_70px_rgb(0_0_0_/_0.26)]">
            <Image
              alt={chapter.imageAlt}
              className="object-cover"
              fill
              sizes="(max-width: 1280px) 48vw, 38rem"
              src={chapter.image}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
