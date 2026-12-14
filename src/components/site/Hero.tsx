"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { usePrefersReducedMotion } from "@hooks/use-prefers-reduced-motion";
import { roofitCompany } from "@data/roofit";
import { cn } from "@utils/cn";

const LINE_1 = "Perfect";
const LINE_2 = "roofing sheets";

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

function seg(p: number, a: number, b: number) {
  return clamp((p - a) / (b - a), 0, 1);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const kickRef = useRef<HTMLSpanElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  // Trigger staggered letter-by-letter masked reveal on mount
  useEffect(() => {
    let f1 = 0;
    let f2 = 0;
    f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(() => setReady(true));
    });
    const fallback = window.setTimeout(() => setReady(true), 400);
    return () => {
      cancelAnimationFrame(f1);
      cancelAnimationFrame(f2);
      window.clearTimeout(fallback);
    };
  }, []);

  // Exact spectup-style scroll-scrubbed split effect
  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    const setOp = (el: HTMLElement | null, o: number) => {
      if (!el) return;
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o <= 0.002 ? "hidden" : "visible";
    };

    const scrub = () => {
      raf = 0;
      const hero = heroRef.current;
      const stage = stageRef.current;
      if (!hero || !stage) return;

      const heroRect = hero.getBoundingClientRect();
      const vh = stage.clientHeight || window.innerHeight;
      const run = Math.max(1, hero.offsetHeight - vh);
      const end = run + vh * 0.45;
      const d = clamp(-heroRect.top, 0, end);

      // Bottom footer fades & drifts down
      const f = seg(d, 0, vh * 0.16);
      setOp(footRef.current, 1 - f);
      if (footRef.current) {
        footRef.current.style.transform = f ? `translate3d(0, ${(f * 28).toFixed(1)}px, 0)` : "";
        footRef.current.style.pointerEvents = f > 0.35 ? "none" : "";
      }

      // Kicker fades quickly
      setOp(kickRef.current, 1 - seg(d, 0, vh * 0.1));

      // Two headline lines split apart vertically (Line 1 up, Line 2 down) and fade out
      const split = easeInOutCubic(seg(d, vh * 0.02, end));
      const opacity = 1 - seg(d, vh * 0.18, end);
      const travel = Math.min(vh * 0.2, 160);

      if (line1Ref.current) {
        line1Ref.current.style.transform = split
          ? `translate3d(0, ${(-split * travel).toFixed(1)}px, 0)`
          : "";
        setOp(line1Ref.current, opacity);
      }

      if (line2Ref.current) {
        line2Ref.current.style.transform = split
          ? `translate3d(0, ${(split * travel).toFixed(1)}px, 0)`
          : "";
        setOp(line2Ref.current, opacity);
      }

      // Background darkens smoothly as user scrolls past
      setOp(dimRef.current, seg(d, vh * 0.04, run));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(scrub);
    };

    scrub();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  let charIndex = 0;

  return (
    <section
      className={cn(
        "relative z-[2] bg-[#121212] text-[#fafafa]",
        reduced ? "h-auto" : "h-[135svh] md:h-[160svh]",
        ready && "kh-ready",
      )}
      id="hero"
      ref={heroRef}
    >
      <div
        className={cn(
          "flex overflow-hidden",
          reduced ? "relative min-h-[100svh]" : "sticky top-0 h-[100svh]",
        )}
        ref={stageRef}
      >
        {/* Full-bleed Atmospheric Background Visual */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#121212]">
          <Image
            alt=""
            className="kh-film-img hidden object-cover object-center opacity-75 md:block"
            fill
            priority
            sizes="100vw"
            src={roofitCompany.heroBanner}
          />
          <Image
            alt=""
            className="kh-film-img block object-cover object-center opacity-70 md:hidden"
            fill
            priority
            sizes="100vw"
            src="/images/roofit/modern-home.jpg"
          />
        </div>

        {/* Dark Gradient Scrim + Scroll Dim + Architectural 6-Column Lattice */}
        <div aria-hidden="true" className="kh-scrim" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#080a0e]/75 opacity-0"
          ref={dimRef}
        />
        <div aria-hidden="true" className="kh-lat" />

        {/* Foreground Content */}
        <div className="mobile-container relative z-10 flex min-h-full flex-1 flex-col justify-between pb-[calc(var(--mobile-bottom-action-bar-height)+1.1rem)] pt-[clamp(84px,12svh,148px)] md:pb-[clamp(28px,5vh,56px)]">
          {/* Center Giant Letter-Revealed Display Headline */}
          <div className="grid flex-1 items-center">
            <h1
              aria-label="Chromadek roofing factory: Perfect roofing sheets."
              className="m-0 font-sans font-semibold leading-[0.94] tracking-[-0.04em] text-[#fafafa] text-[clamp(2.15rem,9.5vw,9.8rem)]"
            >
              {/* Kicker */}
              <span
                aria-hidden="true"
                className={cn(
                  "mb-3.5 block font-sans text-[clamp(0.62rem,2.3vw,0.82rem)] font-bold uppercase tracking-[0.14em] text-white/80 transition-all duration-1000 sm:mb-5 sm:tracking-[0.2em]",
                  ready ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                ref={kickRef}
                style={{ transitionDelay: "650ms" }}
              >
                <span className="inline-flex flex-wrap items-center gap-2 sm:gap-3">
                  <i className="inline-block h-px w-5 shrink-0 bg-accent sm:w-6" />
                  <span>RoofiT Chromadek Factory · Shasha dzeMarata</span>
                </span>
              </span>

              {/* Line 1 */}
              <span aria-hidden="true" className="block will-change-transform" ref={line1Ref}>
                {LINE_1.split("").map((ch, idx) => {
                  const i = charIndex++;
                  return (
                    <span className="kh-char-wrap" key={`l1-${idx}`}>
                      <span className="kh-char" style={{ ["--i" as string]: i }}>
                        {ch === " " ? "\u00A0" : ch}
                      </span>
                    </span>
                  );
                })}
              </span>

              {/* Line 2 with Signature Yellow Period */}
              <span aria-hidden="true" className="block will-change-transform" ref={line2Ref}>
                {LINE_2.split(" ").map((word, wIdx) => (
                  <span className="inline-block whitespace-nowrap" key={`w-${wIdx}`}>
                    {word.split("").map((ch, cIdx) => {
                      const i = charIndex++;
                      return (
                        <span className="kh-char-wrap" key={`l2-${wIdx}-${cIdx}`}>
                          <span className="kh-char" style={{ ["--i" as string]: i }}>
                            {ch}
                          </span>
                        </span>
                      );
                    })}
                    {wIdx === 0 ? (
                      <span className="inline-block w-[0.24em]">&nbsp;</span>
                    ) : (
                      <span className="kh-char-wrap">
                        <b
                          className="kh-char font-inherit text-accent"
                          style={{ ["--i" as string]: charIndex++ }}
                        >
                          .
                        </b>
                      </span>
                    )}
                  </span>
                ))}
              </span>
            </h1>
          </div>

          {/* Bottom Bar: Lede Copy + Warranty Badge + Get a Quote CTA */}
          <div
            className={cn(
              "mt-4 grid items-end gap-4 transition-all duration-1000 sm:mt-6 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_auto]",
              ready ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            ref={footRef}
            style={{ transitionDelay: "780ms" }}
          >
            <p className="m-0 max-w-[46ch] text-[0.82rem] leading-5 text-white/82 sm:text-base sm:leading-7">
              Zimbabwe&apos;s direct Chromadek roofing factory at 7 Charter Road, Harare — manufacturing cut-to-length IBR, Q-Tile, S-Tile, Frosted Stone-Coated sheets, ridges, gutters, and fixings.
            </p>

            <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-4 lg:justify-end">
              <Link
                className="inline-flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/6 px-3.5 py-2 text-left backdrop-blur-md transition hover:border-accent/60 hover:bg-white/10 sm:justify-start sm:px-4 sm:py-2.5"
                href="/estimator"
              >
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-black text-accent sm:text-sm">
                  <ShieldCheck size={16} />
                  10 Years
                </span>
                <span className="text-[0.7rem] leading-4 text-white/78 sm:text-[0.72rem]">
                  Paint Warranty · All Gauges
                  <br />
                  <strong className="text-white">IBR from $3.00/m</strong>
                </span>
              </Link>

              <Link
                className="group inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-full bg-accent px-5 text-sm font-black text-charcoal shadow-[0_14px_32px_rgb(249_228_0_/_0.26)] transition hover:-translate-y-0.5 hover:bg-[var(--accent-soft)] sm:min-h-12 sm:w-auto sm:px-6"
                href="/products"
              >
                <span>Explore Catalog</span>
                <ArrowUpRight
                  className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  size={17}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
