"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { defaultViewport, motionEase } from "@animations";
import {
  roofitCompany,
  roofitProducts,
  type ProductCategory,
  type RoofingProduct,
} from "@data/roofit";
import { cn } from "@utils/cn";

const categoryTabs: Array<{ id: ProductCategory; label: string }> = [
  { id: "all", label: "All Products" },
  { id: "sheets", label: "Chromadek & Galvanized" },
  { id: "frosted", label: "Frosted Stone-Coated" },
  { id: "gutters", label: "Ridges & Gutters" },
  { id: "accessories", label: "Alucushion, Nails & Coils" },
];

export function ProductShowcase({
  initialCategory = "all",
  showHeading = true,
  limit,
}: {
  initialCategory?: ProductCategory;
  showHeading?: boolean;
  limit?: number;
}) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>(initialCategory);
  const reduced = useReducedMotion();

  const filtered =
    activeCategory === "all"
      ? roofitProducts
      : roofitProducts.filter((p) => p.category === activeCategory);

  const visibleProducts = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="bg-background py-14 sm:py-18 lg:pt-28 lg:pb-20" id="products">
      <div className="mobile-container">
        {showHeading ? (
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-primary sm:text-sm">
                Steel-Grade Factory Catalog
              </p>
              <h2 className="public-section-heading mt-3 text-[clamp(2rem,4.2vw,3.5rem)] leading-[0.96] text-charcoal">
                Complete Roofing &amp; Hardware Range
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
                From cut-to-length IBR, Q-Tile, and S-Tile sheets to luxury Frosted Stone-Coated profiles, color-matched ridges, valley gutters, Alucushion insulation, and roofing nails.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-2 self-start text-sm font-black text-primary transition hover:gap-3 lg:self-auto"
              href="/estimator"
            >
              Open Full Pricelist &amp; Estimator
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : null}

        {/* Filter Pills (Mobile scrollable row -> Desktop wrap) */}
        <div className="mobile-scroll-row mt-8 lg:flex-wrap lg:overflow-visible">
          {categoryTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                className={cn(
                  "min-h-10 rounded-full border px-4 text-xs font-black uppercase tracking-[0.08em] transition sm:text-sm sm:normal-case sm:tracking-normal",
                  active
                    ? "border-primary bg-primary text-white shadow-[var(--shadow-soft)]"
                    : "border-border bg-white text-muted hover:border-primary/40 hover:text-primary",
                )}
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                type="button"
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <motion.div
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          layout={!reduced}
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, index) => (
              <ProductCard index={index} key={product.id} product={product} reduced={Boolean(reduced)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
  reduced,
}: {
  product: RoofingProduct;
  index: number;
  reduced: boolean;
}) {
  const whatsappUrl = `https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
    `Hello RoofiT Chromadek Factory, I would like to enquire about ${product.name}.`,
  )}`;

  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-lifted)]"
      exit={{ opacity: 0, scale: 0.96 }}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      layout={!reduced}
      transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : Math.min(index * 0.04, 0.2), ease: motionEase }}
      viewport={defaultViewport}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="relative aspect-[4/3.6] overflow-hidden bg-surface-soft">
        <Image
          alt={product.name}
          className="object-cover transition duration-500 group-hover:scale-105"
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
          src={product.image}
        />
        <span className="absolute left-3 top-3 rounded-full bg-charcoal/88 px-3 py-1 text-[0.68rem] font-black uppercase tracking-[0.12em] text-accent backdrop-blur-sm">
          {product.badge}
        </span>
        {product.startingPrice ? (
          <span className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-black text-primary shadow-sm backdrop-blur-sm">
            {product.startingPrice === "Quote" || product.startingPrice === "Factory Rates"
              ? product.startingPrice
              : `From ${product.startingPrice}`}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">
          <span>{product.width ?? "Custom Spec"}</span>
          <span>{product.unit}</span>
        </div>

        <h3 className="mt-2 font-serif text-xl font-black leading-snug text-charcoal group-hover:text-primary">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-muted">{product.summary}</p>

        <ul className="mt-4 grid gap-1.5 text-xs text-charcoal-soft">
          {product.highlights.slice(0, 2).map((h) => (
            <li className="flex items-start gap-2" key={h}>
              <Check className="mt-0.5 shrink-0 text-[var(--emerald)]" size={14} strokeWidth={2.6} />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <a
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--emerald)] px-3 text-xs font-black text-white transition hover:bg-[var(--emerald-strong)]"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <MessageCircle size={15} />
            Order / Enquire
          </a>
          <Link
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-surface-soft px-3 text-xs font-black text-primary transition hover:border-primary hover:bg-white"
            href="/estimator"
          >
            Price
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
