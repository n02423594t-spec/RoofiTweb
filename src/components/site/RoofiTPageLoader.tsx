"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { roofitCompany } from "@data/roofit";

const criticalImages = [roofitCompany.logo, roofitCompany.heroBanner];

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

let hasCompletedInitialSplash = false;

export function RoofiTPageLoader() {
  const pathname = usePathname();
  const [ready, setReady] = useState(hasCompletedInitialSplash);
  const [hidden, setHidden] = useState(hasCompletedInitialSplash);
  const shouldShow = pathname === "/" && !hasCompletedInitialSplash;

  useEffect(() => {
    if (!shouldShow) return;
    let cancelled = false;

    const load = async () => {
      const minDisplay = new Promise((resolve) => window.setTimeout(resolve, 480));
      const maxWait = new Promise((resolve) => window.setTimeout(resolve, 1400));
      await Promise.all([
        Promise.race([Promise.all(criticalImages.map(preloadImage)), maxWait]),
        minDisplay,
      ]);
      if (!cancelled) setReady(true);
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [shouldShow]);

  useEffect(() => {
    if (!ready || !shouldShow) return;
    const timeout = window.setTimeout(() => {
      hasCompletedInitialSplash = true;
      setHidden(true);
    }, 280);
    return () => window.clearTimeout(timeout);
  }, [ready, shouldShow]);

  if (!shouldShow || hidden) return null;

  return (
    <div
      aria-label="Loading RoofiT Chromadek Factory"
      aria-live="polite"
      className={`fixed inset-0 z-[999] grid place-items-center bg-surface-soft transition-opacity duration-300 ${
        ready ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      role="status"
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <div className="relative h-[min(28vw,14rem)] w-[min(86vw,44rem)]">
          <Image
            alt=""
            aria-hidden
            className="object-contain opacity-30 grayscale"
            fill
            priority
            sizes="(max-width: 768px) 86vw, 44rem"
            src={roofitCompany.logo}
          />
          <div className="absolute inset-0 animate-[roofit-logo-load_0.95s_ease-in-out_infinite] overflow-hidden">
            <Image
              alt="RoofiT Chromadek Factory logo"
              className="object-contain"
              fill
              priority
              sizes="(max-width: 768px) 86vw, 44rem"
              src={roofitCompany.logo}
            />
          </div>
        </div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-primary sm:text-base">
          Shasha dzeMarata • Harare
        </p>
      </div>
    </div>
  );
}
