"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { defaultViewport, motionEase } from "@animations";
import { roofitGallery, type GalleryItem } from "@data/roofit";
import { cn } from "@utils/cn";

const categories = ["All", "Profiles", "Frosted Range", "Residential", "Factory & Pricing"] as const;

export function GalleryShowcase({
  limit,
  showFilters = true,
  showViewAll = false,
}: {
  limit?: number;
  showFilters?: boolean;
  showViewAll?: boolean;
}) {
  const reduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items =
    selectedCategory === "All"
      ? roofitGallery
      : roofitGallery.filter((item) => item.category === selectedCategory);

  const visibleItems = limit ? items.slice(0, limit) : items;

  return (
    <section className="bg-background py-14 sm:py-20" id="gallery">
      <div className="mobile-container">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary sm:text-sm">
              RoofiT Visual Showcase
            </p>
            <h2 className="public-section-heading mt-3 text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.96] text-charcoal">
              Sheets, Colours &amp; Factory Stock
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
              Explore curated highlights from RoofiT Chromadek Factory — including our Frosted Stone-Coated line, color profiles, Harare dispatch yard, and official reference pricelist.
            </p>
          </div>
          {showViewAll ? (
            <Link
              className="inline-flex items-center gap-2 self-start text-sm font-black text-primary transition hover:gap-3 lg:self-auto"
              href="/gallery"
            >
              View Full Gallery ({roofitGallery.length} Photos)
              <ArrowRight size={17} />
            </Link>
          ) : null}
        </div>

        {showFilters ? (
          <div className="mobile-scroll-row mt-7 lg:flex-wrap lg:overflow-visible">
            {categories.map((cat) => (
              <button
                className={cn(
                  "min-h-10 rounded-full border px-4 text-xs font-black uppercase tracking-[0.08em] transition sm:text-sm sm:normal-case sm:tracking-normal",
                  selectedCategory === cat
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-border bg-white text-muted hover:border-primary/40 hover:text-primary",
                )}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
              >
                {cat}
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <motion.button
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-lifted)]"
              initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              key={item.id}
              onClick={() => setLightboxItem(item)}
              transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : Math.min(idx * 0.04, 0.2), ease: motionEase }}
              type="button"
              viewport={defaultViewport}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-surface-soft">
                <Image
                  alt={item.title}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                  src={item.image}
                />
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-charcoal/75 text-white opacity-90 backdrop-blur-sm transition group-hover:bg-primary">
                  <Maximize2 size={15} />
                </span>
              </div>
              <div className="p-4">
                <span className="text-[0.68rem] font-black uppercase tracking-[0.14em] text-primary">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-base font-black leading-snug text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem ? (
          <motion.div
            animate={{ opacity: 1 }}
            aria-label={lightboxItem.title}
            aria-modal="true"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/88 p-4 backdrop-blur-md"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.28, ease: motionEase }}
            >
              <button
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-charcoal/80 text-white transition hover:bg-primary"
                onClick={() => setLightboxItem(null)}
                type="button"
              >
                <X size={20} />
              </button>
              <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-charcoal">
                <Image
                  alt={lightboxItem.title}
                  className="object-contain"
                  fill
                  sizes="(max-width: 1024px) 95vw, 48rem"
                  src={lightboxItem.image}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-1 font-serif text-xl font-black text-charcoal">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
