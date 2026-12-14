"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Layers, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { roofitCompany } from "@data/roofit";
import { cn } from "@utils/cn";

export function MobileBottomActionBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onMenuState = (event: Event) => {
      const customEvent = event as CustomEvent<{ open: boolean }>;
      setMenuOpen(Boolean(customEvent.detail?.open));
    };
    window.addEventListener("roofit-mobile-menu", onMenuState);
    return () => window.removeEventListener("roofit-mobile-menu", onMenuState);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-mobile-bottom-action-bar", !menuOpen);
    return () => document.body.classList.remove("has-mobile-bottom-action-bar");
  }, [menuOpen]);

  if (menuOpen) return null;

  const whatsappHref = `https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
    "Hello RoofiT Chromadek Factory, I would like a roofing quote.",
  )}`;

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-[var(--page-padding-mobile)] pb-[calc(0.55rem+var(--safe-area-bottom))] pt-2 shadow-[0_-12px_36px_rgb(13_22_38_/_12%)] backdrop-blur print:hidden md:hidden"
    >
      <div className="mx-auto grid max-w-[28rem] grid-cols-3 gap-2">
        <Link
          aria-current={pathname.startsWith("/products") ? "page" : undefined}
          className={cn(
            "flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg border px-2 text-xs font-black transition active:scale-[0.98]",
            pathname.startsWith("/products")
              ? "border-primary bg-primary text-white"
              : "border-border bg-white text-primary hover:bg-primary/5",
          )}
          href="/products"
        >
          <Layers aria-hidden="true" size={17} strokeWidth={2.4} />
          <span>Products</span>
        </Link>

        <Link
          aria-current={pathname.startsWith("/estimator") ? "page" : undefined}
          className={cn(
            "flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg border px-2 text-xs font-black transition active:scale-[0.98]",
            pathname.startsWith("/estimator")
              ? "border-primary bg-primary text-white"
              : "border-border bg-white text-primary hover:bg-primary/5",
          )}
          href="/estimator"
        >
          <Calculator aria-hidden="true" size={17} strokeWidth={2.4} />
          <span>Quote</span>
        </Link>

        <a
          className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg border border-[var(--emerald)] bg-[var(--emerald)] px-2 text-xs font-black text-white transition active:scale-[0.98]"
          href={whatsappHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" size={17} strokeWidth={2.4} />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
