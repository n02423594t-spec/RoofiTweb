"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Facebook, Phone } from "lucide-react";
import { roofitCompany } from "@data/roofit";
import { cn } from "@utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export function PublicHeader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [harareTime, setHarareTime] = useState("--:--");
  const [quickQuery, setQuickQuery] = useState("");
  const menuBgRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Live Harare time (CAT / UTC+2)
  useEffect(() => {
    const tick = () => {
      try {
        const t = new Date().toLocaleTimeString("en-GB", {
          timeZone: "Africa/Harare",
          hour: "2-digit",
          minute: "2-digit",
        });
        setHarareTime(t);
      } catch {
        setHarareTime("CAT");
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Scroll progress bar & compact nav state
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Body scroll lock, Escape key, and custom event for MobileBottomActionBar
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("roofit-mobile-menu", { detail: { open: menuOpen } }));
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Pointer-tracking yellow spotlight lens inside open menu
  useEffect(() => {
    if (!menuOpen || reduced) return;
    const onMove = (e: PointerEvent) => {
      if (!menuBgRef.current) return;
      const mx = (e.clientX / window.innerWidth) * 100;
      const my = (e.clientY / window.innerHeight) * 100;
      menuBgRef.current.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      menuBgRef.current.style.setProperty("--my", `${my.toFixed(1)}%`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [menuOpen, reduced]);

  function handleCubeMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || !cubeRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cubeRef.current.style.transform = `perspective(900px) rotateX(${(-8 - y * 16).toFixed(2)}deg) rotateY(${(-12 + x * 20).toFixed(2)}deg)`;
  }

  function handleCubeLeave() {
    if (!cubeRef.current) return;
    cubeRef.current.style.transform = "perspective(900px) rotateX(-8deg) rotateY(-12deg)";
  }

  function handleQuickWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const msg = quickQuery.trim()
      ? `Hello RoofiT Chromadek Factory! ${quickQuery.trim()}`
      : "Hello RoofiT Chromadek Factory, I would like a roofing quotation.";
    window.open(
      `https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <>
      {/* Top Scroll Progress Bar (Spectup yellow hairline) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110] h-[2.5px] bg-accent transition-[width] duration-75"
        style={{ width: `${scrollPct}%` }}
      />

      {/* Floating Minimal Top Nav Bar */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] pt-[var(--safe-area-top)] transition-all duration-300",
          scrolled && !menuOpen
            ? "border-b border-white/10 bg-[#0d1117]/86 py-2.5 backdrop-blur-md sm:py-3"
            : "bg-transparent py-3 sm:py-5",
        )}
      >
        <div className="mobile-container flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Left: Big Crisp RoofiT Brand Logo */}
          <Link
            aria-label="RoofiT Chromadek Factory Home"
            className="group relative inline-flex shrink-0 items-center rounded-xl bg-white/96 px-2.5 py-1.5 shadow-[0_8px_28px_rgb(0_0_0_/_0.28)] ring-1 ring-white/20 transition hover:bg-white sm:px-4 sm:py-2.5"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <div className="relative h-8 w-28 sm:h-12 sm:w-40 lg:h-14 lg:w-48">
              <Image
                alt="RoofiT Chromadek Factory"
                className="object-contain object-left"
                fill
                priority
                sizes="(max-width: 640px) 136px, 200px"
                src={roofitCompany.logo}
              />
            </div>
          </Link>

          {/* Right: Live Harare Clock + Spectup-Style Menu / Close Toggle Pill */}
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="hidden items-center gap-2 text-xs font-semibold tracking-[0.06em] text-white/80 sm:inline-flex">
              <span className="sp-pulse size-2 rounded-full bg-[var(--emerald)]" />
              <span>Harare</span>
              <span className="font-mono text-white">{harareTime}</span>
            </span>

            <button
              aria-controls="roofit-fullscreen-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={cn(
                "group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.12em] backdrop-blur-md transition duration-300 active:scale-95 sm:min-h-12 sm:gap-3 sm:px-5 sm:py-2 sm:text-xs sm:tracking-[0.14em]",
                menuOpen
                  ? "border-white/35 bg-white/10 text-white hover:border-accent hover:text-accent"
                  : "border-white/25 bg-[#121212]/72 text-white hover:border-accent hover:bg-[#121212]",
              )}
              onClick={() => setMenuOpen((v) => !v)}
              ref={btnRef}
              type="button"
            >
              {/* Animated Menu <-> Close vertical word swap */}
              <span className="relative block h-4 w-[3.2rem] overflow-hidden text-left">
                <span
                  className={cn(
                    "block transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
                    menuOpen ? "-translate-y-full" : "translate-y-0",
                  )}
                >
                  <span className="block h-4 leading-4">Menu</span>
                  <span className="block h-4 leading-4 text-accent">Close</span>
                </span>
              </span>

              {/* Morphing Spectup-style Chevron-to-X Icon */}
              <svg
                aria-hidden="true"
                className="size-4 stroke-current transition-transform duration-300"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.1"
                viewBox="0 0 24 24"
              >
                <path
                  className={cn(
                    "origin-center transition-all duration-300",
                    menuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100",
                  )}
                  d="M9.6 12H14.4"
                />
                <path
                  className={cn(
                    "origin-center transition-transform duration-300",
                    menuOpen ? "translate-x-[1px]" : "-translate-x-[1px]",
                  )}
                  d="M5.6 5.6 12 12 5.6 18.4"
                />
                <path
                  className={cn(
                    "origin-center transition-transform duration-300",
                    menuOpen ? "-translate-x-[1px]" : "translate-x-[1px]",
                  )}
                  d="M18.4 5.6 12 12 18.4 18.4"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Spectup-Style Full-Screen Split-Sheet Curtain Menu */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            animate="open"
            aria-label="Site menu"
            aria-modal="true"
            className="fixed inset-0 z-[90] overflow-hidden text-[#fafafa]"
            exit="closed"
            id="roofit-fullscreen-menu"
            initial="closed"
            role="dialog"
          >
            {/* Left Split Curtain Sheet */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#111214]"
              transition={{ duration: reduced ? 0 : 0.62, ease: EASE }}
              variants={{
                closed: { x: "-100%" },
                open: { x: "0%" },
              }}
            />

            {/* Right Split Curtain Sheet */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#111214]"
              transition={{ duration: reduced ? 0 : 0.62, ease: EASE }}
              variants={{
                closed: { x: "100%" },
                open: { x: "0%" },
              }}
            />

            {/* Center Seam Flash in RoofiT Yellow */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-accent/70"
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
              variants={{
                closed: { scaleY: 0, opacity: 0 },
                open: { scaleY: [0, 1, 1], opacity: [0, 0.9, 0.14] },
              }}
            />

            {/* Interactive Pointer-Tracking Yellow Spotlight + Dotted Lens */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              ref={menuBgRef}
              transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.18 }}
              variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
            >
              <div className="sp-menu-glow absolute inset-0" />
              <div className="sp-menu-dots absolute inset-0" />
            </motion.div>

            {/* Menu Content Grid */}
            <motion.div
              className="relative z-10 h-dvh overflow-y-auto px-[var(--page-padding-mobile)] pb-[calc(var(--mobile-bottom-action-bar-height)+2rem)] pt-24 sm:px-8 sm:pb-12 sm:pt-32 lg:px-14 lg:pt-36"
              transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : 0.2, ease: EASE }}
              variants={{
                closed: { opacity: 0, y: 14 },
                open: { opacity: 1, y: 0 },
              }}
            >
              <div className="mx-auto grid max-w-[84rem] gap-10 lg:grid-cols-[1fr_1fr_0.82fr] lg:gap-x-14">
                {/* Left + Middle Span: Top Lead Link (About RoofiT) */}
                <div className="lg:col-span-2">
                  <Link
                    className="group block border-b border-white/14 pb-7 transition hover:border-accent/60"
                    href="/about"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                      <span className="size-1.5 rounded-full bg-accent" />
                      The Factory
                    </span>
                    <span className="mt-3 flex items-center gap-3 text-[clamp(2rem,4vw,3.35rem)] font-semibold tracking-tight text-white transition group-hover:text-accent">
                      <span>About RoofiT</span>
                      <ArrowUpRight
                        className="text-white/45 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                        size={30}
                      />
                    </span>
                  </Link>

                  {/* Two Columns under Lead Link (matching spectup screenshot) */}
                  <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-12">
                    {/* Column 1: Roofing Sheets */}
                    <div>
                      <p className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                        <span className="size-1.5 rounded-full bg-white/40" />
                        Roofing Sheets
                      </p>

                      <div className="mt-5 grid">
                        <MenuRow
                          href="/products"
                          label="All Roofing Products"
                          onClick={() => setMenuOpen(false)}
                        />
                        <MenuRow
                          href="/products?category=sheets"
                          label="IBR & Q-Tile Sheets"
                          onClick={() => setMenuOpen(false)}
                        />
                        <div className="grid gap-2.5 border-b border-white/10 py-4 pl-5 text-sm text-white/55">
                          <Link
                            className="transition hover:text-white"
                            href="/products?category=sheets"
                            onClick={() => setMenuOpen(false)}
                          >
                            0.21mm – 0.35mm Chromadek
                          </Link>
                          <Link
                            className="transition hover:text-white"
                            href="/products?category=sheets"
                            onClick={() => setMenuOpen(false)}
                          >
                            0.40mm – 0.50mm Heavy Duty
                          </Link>
                        </div>
                        <MenuRow
                          href="/products?category=frosted"
                          label="Frosted Stone-Coated"
                          onClick={() => setMenuOpen(false)}
                        />

                        <div className="border-b border-white/10 py-5">
                          <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/40">
                            Popular Finishes
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <Link
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white/80 transition hover:border-accent hover:text-accent"
                              href="/products?category=frosted"
                              onClick={() => setMenuOpen(false)}
                            >
                              Frosted Blue <ArrowUpRight size={13} />
                            </Link>
                            <Link
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white/80 transition hover:border-accent hover:text-accent"
                              href="/products?category=frosted"
                              onClick={() => setMenuOpen(false)}
                            >
                              Charcoal Grey <ArrowUpRight size={13} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Gutters, Fixings & Tools */}
                    <div className="sm:border-l sm:border-white/10 sm:pl-10">
                      <p className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                        <span className="size-1.5 rounded-full bg-white/40" />
                        Gutters &amp; Accessories
                      </p>

                      <div className="mt-5 grid">
                        <MenuRow
                          href="/products?category=gutters"
                          label="Ridges & Valley Gutters"
                          onClick={() => setMenuOpen(false)}
                        />
                        <div className="grid gap-2.5 border-b border-white/10 py-4 pl-5 text-sm text-white/55">
                          <Link
                            className="transition hover:text-white"
                            href="/products?category=gutters"
                            onClick={() => setMenuOpen(false)}
                          >
                            Rolltop &amp; Q-Tile Ridges
                          </Link>
                          <Link
                            className="transition hover:text-white"
                            href="/products?category=accessories"
                            onClick={() => setMenuOpen(false)}
                          >
                            Alucushion Insulation
                          </Link>
                          <Link
                            className="transition hover:text-white"
                            href="/products?category=accessories"
                            onClick={() => setMenuOpen(false)}
                          >
                            Safetop, U &amp; Wire Nails
                          </Link>
                        </div>
                      </div>

                      <p className="mt-7 inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                        <span className="size-1.5 rounded-full bg-accent" />
                        Pricing &amp; Tools
                      </p>

                      <div className="mt-4 grid">
                        <MenuRow
                          href="/estimator"
                          label="Roof Cost Estimator"
                          onClick={() => setMenuOpen(false)}
                        />
                        <MenuRow
                          href="/"
                          label="Home"
                          onClick={() => setMenuOpen(false)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Sidebar Column (matching spectup right rail) */}
                <div className="grid content-start gap-7 border-t border-white/12 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div>
                    <p className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                      <span className="size-1.5 rounded-full bg-accent" />
                      Request a Quote
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <Link
                        aria-label="Request a quote"
                        className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-accent hover:bg-accent hover:text-charcoal"
                        href="/contact"
                        onClick={() => setMenuOpen(false)}
                      >
                        <Calendar size={19} />
                      </Link>
                      <span className="text-xs leading-5 text-white/60">
                        7 Charter Rd, Harare
                        <br />
                        <strong className="text-white/85">{roofitCompany.phones[0].display}</strong>
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                      <span className="size-1.5 rounded-full bg-white/40" />
                      Visual Showcase
                    </p>
                    <Link
                      className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:bg-accent hover:text-charcoal"
                      href="/gallery"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>RoofiT Gallery</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                      <span className="size-1.5 rounded-full bg-[var(--emerald)]" />
                      Direct WhatsApp Desk
                    </p>
                    <p className="mt-2.5 text-xs leading-5 text-white/55">
                      Send your roof gauge or sheet length straight to our Harare sales team.
                    </p>
                    <form className="mt-3 flex" onSubmit={handleQuickWhatsApp}>
                      <input
                        aria-label="Quick WhatsApp roofing enquiry"
                        className="min-h-10 min-w-0 flex-1 border border-white/20 bg-white/5 px-3 text-xs text-white placeholder:text-white/40 focus:border-accent"
                        onChange={(e) => setQuickQuery(e.target.value)}
                        placeholder="e.g. 0.40mm Charcoal Q-Tile..."
                        type="text"
                        value={quickQuery}
                      />
                      <button
                        aria-label="Send WhatsApp enquiry"
                        className="grid size-10 shrink-0 place-items-center border border-l-0 border-white/20 bg-white/8 text-white transition hover:bg-accent hover:text-charcoal"
                        type="submit"
                      >
                        <ArrowUpRight size={16} />
                      </button>
                    </form>
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/45">
                      <span className="size-1.5 rounded-full bg-white/40" />
                      Featured Stock
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <div
                        className="shrink-0"
                        onPointerLeave={handleCubeLeave}
                        onPointerMove={handleCubeMove}
                      >
                        <Link
                          href="/products"
                          onClick={() => setMenuOpen(false)}
                        >
                          <div
                            className="relative size-28 overflow-hidden rounded-lg border border-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-transform duration-200"
                            ref={cubeRef}
                            style={{ transform: "perspective(900px) rotateX(-8deg) rotateY(-12deg)" }}
                          >
                            <Image
                              alt="RoofiT All Gauges All Colors"
                              className="object-cover"
                              fill
                              sizes="120px"
                              src="/images/roofit/all-gauges-colors.jpg"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Link
                          className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/85 transition hover:border-accent hover:text-accent"
                          href="/products"
                          onClick={() => setMenuOpen(false)}
                        >
                          Catalog <ArrowUpRight size={12} />
                        </Link>
                        <a
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:border-white hover:text-white"
                          href={roofitCompany.facebookUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <Facebook size={12} /> Facebook
                        </a>
                        <a
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:border-white hover:text-white"
                          href={roofitCompany.phones[0].href}
                        >
                          <Phone size={12} /> Call
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function MenuRow({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <Link
      className="group flex items-center justify-between gap-3 border-b border-white/12 py-4 text-lg font-semibold text-white/92 transition hover:border-accent/50 hover:text-accent sm:text-xl"
      href={href}
      onClick={onClick}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="shrink-0 text-white/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        size={18}
      />
    </Link>
  );
}
