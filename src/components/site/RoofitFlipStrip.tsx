"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@hooks/use-prefers-reduced-motion";
import { cn } from "@utils/cn";

interface FlipCardData {
  id: string;
  name: string;
  tag?: string;
  swatchHex?: string;
  category: string;
  stat: string;
  statSmall?: boolean;
  subtitle: string;
  ctaLabel: string;
  href: string;
  autoFlipOrder?: number;
}

const FLIP_CARDS: FlipCardData[] = [
  {
    id: "ibr",
    name: "IBR Chromadek",
    tag: "In Stock",
    swatchHex: "#0B4DA2",
    category: "860mm Cover",
    stat: "$3.00/m",
    subtitle: "0.25mm – 0.50mm · All Colors",
    ctaLabel: "IBR Sheets",
    href: "/products?category=sheets",
    autoFlipOrder: 1,
  },
  {
    id: "frosted-blue",
    name: "Frosted Blue",
    tag: "New",
    swatchHex: "#1B63B8",
    category: "Stone-Coated",
    stat: "Smart & Shine",
    statSmall: true,
    subtitle: "Textured Q-Tile Finish",
    ctaLabel: "Frosted Range",
    href: "/products?category=frosted",
  },
  {
    id: "q-tile",
    name: "Q-Tile Sheets",
    tag: "Executive",
    swatchHex: "#B91C1C",
    category: "900mm Cover",
    stat: "$4.20/m",
    subtitle: "Sculpted Tile · 0.25–0.50mm",
    ctaLabel: "Q-Tile Sheets",
    href: "/products?category=sheets",
    autoFlipOrder: 2,
  },
  {
    id: "ridges",
    name: "Rolltop Ridges",
    swatchHex: "#374151",
    category: "Color-Matched",
    stat: "$5 – $9",
    subtitle: "Rolltop & Q-Tile Ridges",
    ctaLabel: "Ridges & Gutters",
    href: "/products?category=gutters",
    autoFlipOrder: 3,
  },
  {
    id: "frosted-charcoal",
    name: "Frosted Charcoal",
    tag: "New",
    swatchHex: "#475569",
    category: "Stone-Coated",
    stat: "Charcoal IBR",
    statSmall: true,
    subtitle: "Glare-Free Matte Finish",
    ctaLabel: "Frosted Range",
    href: "/products?category=frosted",
  },
  {
    id: "warranty",
    name: "10-Yr Warranty",
    tag: "Certified",
    swatchHex: "#00994D",
    category: "Paint Guarantee",
    stat: "10 Years",
    subtitle: "Anti-Fade UV Protection",
    ctaLabel: "About RoofiT",
    href: "/about",
    autoFlipOrder: 4,
  },
  {
    id: "s-tile",
    name: "S-Tile & Corrugated",
    swatchHex: "#146B3A",
    category: "920mm Cover",
    stat: "$3.00/m",
    subtitle: "Chromadek & Galvanized",
    ctaLabel: "View Profiles",
    href: "/products?category=sheets",
    autoFlipOrder: 5,
  },
  {
    id: "frosted-maroon",
    name: "Frosted Maroon",
    tag: "New",
    swatchHex: "#7C2D3D",
    category: "Stone-Coated",
    stat: "Maroon IBR",
    statSmall: true,
    subtitle: "Heritage Stone-Coated",
    ctaLabel: "Frosted Range",
    href: "/products?category=frosted",
  },
  {
    id: "gutters",
    name: "Valley Gutters",
    swatchHex: "#0E4DA4",
    category: "Drainage",
    stat: "$5 – $9",
    subtitle: "Valley & Side Flashings",
    ctaLabel: "Ridges & Gutters",
    href: "/products?category=gutters",
  },
  {
    id: "accessories",
    name: "Alucushion & Nails",
    tag: "One-Stop",
    swatchHex: "#6B1D2A",
    category: "Accessories",
    stat: "Full Stock",
    statSmall: true,
    subtitle: "Safetop, U, Clout & Wire",
    ctaLabel: "Accessories",
    href: "/products?category=accessories",
    autoFlipOrder: 6,
  },
  {
    id: "charter-rd",
    name: "7 Charter Rd",
    tag: "Harare",
    swatchHex: "#0B4DA2",
    category: "Factory Direct",
    stat: "Same-Day",
    statSmall: true,
    subtitle: "Opp. Zuva, Mbare Flyover",
    ctaLabel: "Get Directions",
    href: "/contact",
  },
  {
    id: "coils",
    name: "Steel Coils",
    swatchHex: "#374151",
    category: "Wholesale",
    stat: "0.25–0.50",
    subtitle: "Bulk Chromadek & Galv.",
    ctaLabel: "Cost Estimator",
    href: "/estimator",
  },
];

const DOUBLED_CARDS = [...FLIP_CARDS, ...FLIP_CARDS];

export function RoofitFlipStrip() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [flippedKey, setFlippedKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const nextOrderRef = useRef(1);

  // Observe visibility so auto-flip only runs when on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[entries.length - 1]?.isIntersecting));
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-flip one featured card in the middle of the viewport at a time (exact spectup rhythm)
  useEffect(() => {
    if (reduced || !inView || hoveredKey) return;

    let holdTimer: number | undefined;
    let tickTimer: number | undefined;

    const pickMiddleCard = () => {
      const win = windowRef.current;
      if (!win) return null;
      const wRect = win.getBoundingClientRect();
      const lo = wRect.left + wRect.width * 0.24;
      const hi = wRect.right - wRect.width * 0.18;

      const candidates: Array<{ key: string; order: number }> = [];
      tileRefs.current.forEach((node, idx) => {
        if (!node) return;
        const item = DOUBLED_CARDS[idx];
        if (!item?.autoFlipOrder) return;
        const r = node.getBoundingClientRect();
        const mid = (r.left + r.right) / 2;
        if (mid > lo && mid < hi) {
          candidates.push({ key: `${item.id}-${idx}`, order: item.autoFlipOrder });
        }
      });

      if (!candidates.length) return null;
      candidates.sort(
        (a, b) => ((a.order - nextOrderRef.current + 6) % 6) - ((b.order - nextOrderRef.current + 6) % 6),
      );
      return candidates[0];
    };

    const runTick = () => {
      if (document.hidden) return;
      const chosen = pickMiddleCard();
      if (chosen) {
        setFlippedKey(chosen.key);
        nextOrderRef.current = (chosen.order % 6) + 1;
        holdTimer = window.setTimeout(() => {
          setFlippedKey((cur) => (cur === chosen.key ? null : cur));
        }, 3200);
        tickTimer = window.setTimeout(runTick, 5200);
      } else {
        tickTimer = window.setTimeout(runTick, 1000);
      }
    };

    tickTimer = window.setTimeout(runTick, 1200);

    return () => {
      if (holdTimer) window.clearTimeout(holdTimer);
      if (tickTimer) window.clearTimeout(tickTimer);
    };
  }, [inView, hoveredKey, reduced]);

  return (
    <section
      aria-label="RoofiT Chromadek profiles, finishes and factory specifications"
      className="relative z-[3] border-b border-border/70 bg-[#fafafa] py-12 text-charcoal sm:py-16"
      ref={sectionRef}
    >
      <div className="mobile-container">
        <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-charcoal/75">
          Profiles, finishes &amp; factory specs in stock
        </p>
      </div>

      {/* Masked Horizontal Marquee Window */}
      <div
        className="rf-cf-win relative mt-4 overflow-hidden py-5"
        ref={windowRef}
      >
        <div
          className={cn(
            "rf-cf-track inline-flex gap-3.5 px-4",
            hoveredKey && "rf-cf-paused",
          )}
        >
          {DOUBLED_CARDS.map((card, idx) => {
            const tileKey = `${card.id}-${idx}`;
            const isDup = idx >= FLIP_CARDS.length;
            const isFlipped = hoveredKey === tileKey || (!hoveredKey && flippedKey === tileKey);

            return (
              <div
                aria-hidden={isDup || undefined}
                className={cn(
                  "rf-cf-tile relative shrink-0 [perspective:1000px]",
                  isFlipped && "z-10",
                )}
                key={tileKey}
                onClick={() => {
                  if (hoveredKey === tileKey) {
                    setHoveredKey(null);
                    setFlippedKey(null);
                  } else {
                    setFlippedKey((cur) => (cur === tileKey ? null : tileKey));
                  }
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHoveredKey(tileKey);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredKey((cur) => (cur === tileKey ? null : cur));
                  }
                }}
                ref={(el) => {
                  tileRefs.current[idx] = el;
                }}
              >
                {/* Dynamic Floor Shadow */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -bottom-2.5 left-[12%] right-[12%] h-4 rounded-full bg-[radial-gradient(closest-side,rgba(18,18,18,0.22),transparent)] transition-opacity duration-500",
                    isFlipped ? "opacity-80" : "opacity-0",
                  )}
                />

                {/* 3D Flip Card */}
                <div
                  className={cn(
                    "relative size-full transition-transform duration-[850ms] [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(0.5,0,0.2,1)]",
                    isFlipped
                      ? "[transform:rotateY(180deg)_scale(1.02)]"
                      : "[transform:rotateY(0deg)_scale(1)]",
                  )}
                >
                  {/* FRONT FACE (Crisp White Spectup-Style Tile) */}
                  <div className="absolute inset-0 grid place-items-center overflow-hidden rounded-xl bg-white p-4 text-charcoal shadow-[inset_0_0_0_1px_rgba(18,18,18,0.08)] [backface-visibility:hidden]">
                    {card.tag ? (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-md bg-charcoal/[0.06] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal">
                        <span className="size-1.5 rounded-full bg-charcoal" />
                        {card.tag}
                      </span>
                    ) : null}

                    <div className="flex items-center gap-2.5">
                      {card.swatchHex ? (
                        <span
                          aria-hidden="true"
                          className="size-5 shrink-0 rounded-md border border-black/10 shadow-inner sm:size-6"
                          style={{ backgroundColor: card.swatchHex }}
                        />
                      ) : null}
                      <span className="font-sans text-base font-extrabold tracking-tight text-charcoal/85 sm:text-xl">
                        {card.name}
                      </span>
                    </div>

                    <span className="absolute bottom-2.5 left-3 right-3 truncate text-center text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
                      {card.category}
                    </span>
                  </div>

                  {/* BACK FACE (Jet-Black Spectup-Style Stat Card with Yellow Arrow) */}
                  <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl bg-[#121212] p-3.5 text-[#fafafa] shadow-[0_20px_40px_-14px_rgba(18,18,18,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                        {card.category}
                      </span>
                      <span className="hidden truncate text-[10px] font-medium text-white/55 sm:inline">
                        {card.name}
                      </span>
                    </div>

                    <div>
                      <strong
                        className={cn(
                          "block font-sans font-semibold leading-none tracking-tight text-white",
                          card.statSmall
                            ? "text-lg sm:text-[1.45rem]"
                            : "text-2xl sm:text-[2.15rem]",
                        )}
                      >
                        {card.stat}
                      </strong>
                      <span className="mt-1.5 block truncate text-[11px] text-white/68 sm:text-xs">
                        {card.subtitle}
                      </span>
                    </div>

                    <Link
                      className="group/go inline-flex items-center gap-1.5 self-start text-[11px] font-semibold text-white/95 transition hover:text-accent sm:text-xs"
                      href={card.href}
                      onClick={(e) => e.stopPropagation()}
                      tabIndex={isFlipped ? 0 : -1}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight
                        className="text-accent transition duration-300 group-hover/go:-translate-y-0.5 group-hover/go:translate-x-0.5"
                        size={13}
                        strokeWidth={2.4}
                      />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
