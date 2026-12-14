"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { motionEase } from "@animations";
import type { PublicNavItem } from "@data/navigation";
import { roofitCompany } from "@data/roofit";
import { cn } from "@utils/cn";

function hasItems(item: PublicNavItem): item is Extract<PublicNavItem, { items: unknown }> {
  return "items" in item;
}

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileMenu({
  items,
  onClose,
  open,
  triggerRef,
}: {
  items: PublicNavItem[];
  onClose: () => void;
  open: boolean;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const productsItem = items.find((item) => hasItems(item) && item.label === "Products");
  const [productsOpen, setProductsOpen] = useState(isCurrent(pathname, "/products"));

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const triggerNode = triggerRef?.current;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerNode?.focus();
    };
  }, [onClose, open, triggerRef]);

  const motionProps = reduced
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: -8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          {...motionProps}
          aria-label="Mobile navigation"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex h-dvh flex-col overflow-hidden bg-primary text-white lg:hidden"
          role="dialog"
          transition={{ duration: reduced ? 0 : 0.24, ease: motionEase }}
        >
          <div className="shrink-0 border-b border-white/12 bg-primary px-[var(--page-padding-mobile)] pt-[var(--safe-area-top)]">
            <div className="flex min-h-[calc(var(--mobile-header-height)+0.75rem)] items-center justify-between gap-3">
              <Link className="flex min-w-0 items-center gap-3" href="/" onClick={onClose}>
                <div className="relative h-12 w-36 shrink-0 overflow-hidden rounded-lg bg-white px-2.5 py-1.5">
                  <Image
                    alt="RoofiT logo"
                    className="object-contain"
                    fill
                    priority
                    sizes="144px"
                    src={roofitCompany.logo}
                  />
                </div>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-black uppercase tracking-[0.14em] text-accent">
                    Shasha dzeMarata
                  </span>
                </span>
              </Link>
              <button
                aria-label="Close navigation menu"
                className="grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/15"
                onClick={onClose}
                ref={closeRef}
                type="button"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-[var(--page-padding-mobile)] py-5">
            <div className="rounded-[1.35rem] border border-white/12 bg-white/8 p-4 shadow-[0_20px_60px_rgb(0_0_0_/_0.16)]">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-accent">
                Chromadek Factory • Harare
              </p>
              <p className="mt-1.5 text-sm leading-6 text-white/80">
                Explore roofing profiles, Frosted Stone-Coated sheets, factory pricing, and instant WhatsApp quotes.
              </p>
            </div>

            <nav aria-label="Primary mobile navigation" className="mt-5">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-accent">Menu</p>
              <div className="grid gap-2">
                <MenuLink active={isCurrent(pathname, "/")} href="/" onClose={onClose}>
                  Home
                </MenuLink>

                <div className="overflow-hidden rounded-[1.1rem] border border-white/14 bg-white/8">
                  <button
                    aria-controls="mobile-products-menu"
                    aria-expanded={productsOpen}
                    className={cn(
                      "flex min-h-14 w-full items-center justify-between gap-3 rounded-[1.1rem] px-4 text-left text-lg font-black transition",
                      isCurrent(pathname, "/products")
                        ? "bg-accent text-charcoal"
                        : "text-white hover:bg-white/10",
                    )}
                    onClick={() => setProductsOpen((v) => !v)}
                    type="button"
                  >
                    Products
                    <ChevronDown className={cn("transition", productsOpen && "rotate-180")} size={20} />
                  </button>
                  <AnimatePresence initial={false}>
                    {productsOpen && productsItem && hasItems(productsItem) ? (
                      <motion.div
                        animate={{ height: "auto", opacity: 1 }}
                        className="overflow-hidden"
                        exit={{ height: 0, opacity: 0 }}
                        id="mobile-products-menu"
                        initial={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.2, ease: motionEase }}
                      >
                        <div className="grid gap-1 border-t border-white/12 bg-black/15 p-2">
                          <MenuLink compact href="/products" onClose={onClose} active={pathname === "/products"}>
                            All Roofing Products
                          </MenuLink>
                          {productsItem.items.map((link) => (
                            <MenuLink compact href={link.href} key={link.href} onClose={onClose}>
                              {link.label}
                            </MenuLink>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <MenuLink active={isCurrent(pathname, "/estimator")} href="/estimator" onClose={onClose}>
                  Estimator & Pricing
                </MenuLink>
                <MenuLink active={isCurrent(pathname, "/gallery")} href="/gallery" onClose={onClose}>
                  Gallery
                </MenuLink>
                <MenuLink active={isCurrent(pathname, "/about")} href="/about" onClose={onClose}>
                  About RoofiT
                </MenuLink>
                <MenuLink active={isCurrent(pathname, "/contact")} href="/contact" onClose={onClose}>
                  Contact & Directions
                </MenuLink>
              </div>
            </nav>

            <div className="mt-6 grid gap-2">
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-accent">Quick Actions</p>
              <Link
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-4 text-sm font-black text-charcoal"
                href="/estimator"
                onClick={onClose}
              >
                Calculate Roof Quote
                <ArrowRight size={16} />
              </Link>
              <a
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--emerald)] bg-[var(--emerald)] px-4 text-sm font-black text-white"
                href={`https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
                  "Hello RoofiT Chromadek Factory, I would like a quote for roofing sheets.",
                )}`}
                onClick={onClose}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle size={17} />
                WhatsApp Sales Desk
              </a>
            </div>

            <div className="mt-6 rounded-[1.2rem] border border-white/12 bg-white/8 p-4">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-accent">
                Harare Factory & Sales
              </p>
              <div className="grid gap-3 text-sm text-white/84">
                {roofitCompany.phones.map((phone) => (
                  <a className="flex items-center gap-3 font-semibold" href={phone.href} key={phone.display}>
                    <Phone aria-hidden="true" className="text-accent" size={16} />
                    {phone.display}
                  </a>
                ))}
                <a className="flex items-center gap-3" href={`mailto:${roofitCompany.email}`}>
                  <Mail aria-hidden="true" className="text-accent" size={16} />
                  {roofitCompany.email}
                </a>
                <span className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-accent" size={16} />
                  {roofitCompany.address}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function MenuLink({
  active,
  children,
  compact,
  href,
  onClose,
}: {
  active?: boolean;
  children: React.ReactNode;
  compact?: boolean;
  href: string;
  onClose: () => void;
}) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-center justify-between rounded-[1.05rem] border font-black transition",
        compact ? "min-h-12 px-3.5 text-sm" : "min-h-14 px-4 text-base",
        active
          ? "border-accent bg-accent text-charcoal"
          : "border-white/12 bg-white/8 text-white hover:bg-white/14",
      )}
      href={href}
      onClick={onClose}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className={cn(
          "transition group-hover:translate-x-0.5",
          active ? "text-charcoal" : "text-accent opacity-80",
        )}
        size={16}
      />
    </Link>
  );
}
