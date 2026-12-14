"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { motionEase } from "@animations";
import { roofitReviews } from "@data/roofit";

export function ClientReviews() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const review = roofitReviews[active];

  return (
    <section className="bg-surface-soft py-18 sm:py-24">
      <div className="mx-auto max-w-4xl px-[var(--page-padding-mobile)] text-center sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-primary sm:text-sm">
          <Quote size={16} className="text-accent" />
          Trusted Across Zimbabwe
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            key={review.name}
            transition={{ duration: reduced ? 0.12 : 0.42, ease: motionEase }}
          >
            <p className="mt-7 font-serif text-[clamp(1.45rem,3.1vw,2.6rem)] font-bold leading-snug text-charcoal">
              &ldquo;{review.quote}&rdquo;
            </p>
            <p className="mt-7 text-lg font-black text-primary">{review.name}</p>
            <p className="mt-1 text-sm font-semibold text-muted">
              {review.role} • {review.location}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-9 flex items-center justify-center gap-3">
          <button
            aria-label="Previous client review"
            className="grid size-12 place-items-center rounded-full border border-border bg-white text-charcoal transition hover:border-primary hover:text-primary active:scale-95"
            onClick={() => setActive((active - 1 + roofitReviews.length) % roofitReviews.length)}
            type="button"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="text-xs font-black tracking-[0.16em] text-muted">
            0{active + 1} / 0{roofitReviews.length}
          </span>
          <button
            aria-label="Next client review"
            className="grid size-12 place-items-center rounded-full border border-border bg-white text-charcoal transition hover:border-primary hover:text-primary active:scale-95"
            onClick={() => setActive((active + 1) % roofitReviews.length)}
            type="button"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
