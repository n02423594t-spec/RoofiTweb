"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calculator, Check, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { defaultViewport, motionEase } from "@animations";
import { roofitColors, roofitCompany, roofitProducts } from "@data/roofit";
import { cn } from "@utils/cn";

const pricedProfiles = roofitProducts.filter(
  (p) => (p.category === "sheets" || p.category === "gutters") && p.gauges && p.gauges.length > 0,
);

export function RoofEstimatorSection({ compact = false }: { compact?: boolean }) {
  const reduced = useReducedMotion();
  const [selectedProfileId, setSelectedProfileId] = useState(pricedProfiles[0].id);
  const [selectedGaugeIndex, setSelectedGaugeIndex] = useState(1); // 0.35mm default
  const [selectedColor, setSelectedColor] = useState(roofitColors[0].name);
  const [sheetCount, setSheetCount] = useState(24);
  const [sheetLength, setSheetLength] = useState(4.2);
  const [includeRidges, setIncludeRidges] = useState(true);
  const [ridgeCount, setRidgeCount] = useState(8);

  const profile = pricedProfiles.find((p) => p.id === selectedProfileId) ?? pricedProfiles[0];
  const gauges = profile.gauges ?? [];
  const gauge = gauges[Math.min(selectedGaugeIndex, gauges.length - 1)] ?? gauges[0];

  const ridgeProduct = roofitProducts.find((p) => p.id === "ridges-valley-gutters");
  const ridgeGaugePrice =
    ridgeProduct?.gauges?.find((g) => g.gauge === gauge.gauge)?.priceUsd ?? 7;

  const calculation = useMemo(() => {
    const isPerLength = profile.category === "gutters";
    const totalMeters = isPerLength ? sheetCount : Number((sheetCount * sheetLength).toFixed(1));
    const sheetsTotal = totalMeters * gauge.priceUsd;
    const ridgesTotal = !isPerLength && includeRidges ? ridgeCount * ridgeGaugePrice : 0;
    const grandTotal = sheetsTotal + ridgesTotal;

    return {
      isPerLength,
      totalMeters,
      sheetsTotal,
      ridgesTotal,
      grandTotal,
    };
  }, [gauge.priceUsd, includeRidges, profile.category, ridgeCount, ridgeGaugePrice, sheetCount, sheetLength]);

  const whatsappMessage = `Hello RoofiT Chromadek Factory! I used your website estimator:\n• Product: ${profile.name}\n• Gauge: ${gauge.gauge} ($${gauge.priceUsd.toFixed(2)}/${calculation.isPerLength ? "length" : "m"})\n• Color: ${selectedColor}\n• Quantity: ${sheetCount} ${calculation.isPerLength ? "lengths" : `sheets × ${sheetLength}m (${calculation.totalMeters}m total)`}${
    !calculation.isPerLength && includeRidges ? `\n• Ridges/Gutters: ${ridgeCount} lengths` : ""
  }\n• Estimated Total: $${calculation.grandTotal.toFixed(2)} USD\nPlease confirm availability & final quote.`;

  const whatsappHref = `https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  return (
    <section className={cn("bg-white", compact ? "py-14 sm:py-20" : "py-12 sm:py-16")} id="estimator">
      <div className="mobile-container">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-primary sm:text-sm">
            <Calculator size={16} className="text-accent" />
            Factory Price Calculator
          </p>
          <h2 className="public-section-heading mt-3 text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.96] text-charcoal">
            Instant Roof Sheet Estimator
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Select your roofing profile, steel gauge (0.21mm–0.50mm), color, and sheet measurements using RoofiT&apos;s factory reference rates, then send your exact bill of quantities straight to our Charter Road sales desk on WhatsApp.
          </p>
        </div>

        <motion.div
          className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: motionEase }}
          viewport={defaultViewport}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {/* Left Controls */}
          <div className="rounded-2xl border border-border bg-surface-soft/65 p-5 sm:p-7">
            {/* Step 1: Profile */}
            <div>
              <label className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                1. Select Roofing Profile
              </label>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {pricedProfiles.map((item) => {
                  const active = item.id === profile.id;
                  return (
                    <button
                      className={cn(
                        "flex flex-col rounded-xl border p-3.5 text-left transition",
                        active
                          ? "border-primary bg-primary text-white shadow-[var(--shadow-soft)]"
                          : "border-border bg-white text-charcoal hover:border-primary/40",
                      )}
                      key={item.id}
                      onClick={() => setSelectedProfileId(item.id)}
                      type="button"
                    >
                      <span className="text-sm font-black">{item.shortName}</span>
                      <span className={cn("mt-1 text-xs", active ? "text-white/80" : "text-muted")}>
                        {item.width ?? "Standard length"} • From {item.startingPrice}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Gauge */}
            <div className="mt-6">
              <label className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                2. Select Steel Gauge &amp; Rate (USD)
              </label>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {gauges.map((g, idx) => {
                  const active = idx === selectedGaugeIndex;
                  return (
                    <button
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition",
                        active
                          ? "border-accent bg-accent text-charcoal font-black shadow-sm"
                          : "border-border bg-white text-charcoal hover:border-primary/40",
                      )}
                      key={g.gauge}
                      onClick={() => setSelectedGaugeIndex(idx)}
                      type="button"
                    >
                      <span className="text-sm font-black">{g.gauge}</span>
                      <span className="text-xs font-bold">${g.priceUsd.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Color */}
            <div className="mt-6">
              <label className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                3. Select Color Swatch — <span className="text-charcoal">{selectedColor}</span>
              </label>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {roofitColors.map((swatch) => {
                  const active = selectedColor === swatch.name;
                  return (
                    <button
                      aria-label={swatch.name}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs font-bold transition",
                        active
                          ? "border-primary ring-2 ring-primary/25 text-primary"
                          : "border-border text-charcoal hover:border-primary/40",
                      )}
                      key={swatch.name}
                      onClick={() => setSelectedColor(swatch.name)}
                      type="button"
                    >
                      <span
                        className="grid size-4 place-items-center rounded-full border border-black/15"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        {active ? <Check className="text-white" size={10} strokeWidth={3} /> : null}
                      </span>
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Measurements */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="block text-xs font-black uppercase tracking-[0.14em] text-primary"
                  htmlFor="sheet-count"
                >
                  {calculation.isPerLength ? "Number of Lengths" : "Number of Sheets"}
                </label>
                <input
                  className="mt-2 min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-base font-bold text-charcoal focus:border-primary"
                  id="sheet-count"
                  max={2000}
                  min={1}
                  onChange={(e) => setSheetCount(Math.max(1, Number(e.target.value) || 1))}
                  type="number"
                  value={sheetCount}
                />
              </div>

              {!calculation.isPerLength ? (
                <div>
                  <label
                    className="block text-xs font-black uppercase tracking-[0.14em] text-primary"
                    htmlFor="sheet-length"
                  >
                    Length per Sheet (Meters)
                  </label>
                  <input
                    className="mt-2 min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-base font-bold text-charcoal focus:border-primary"
                    id="sheet-length"
                    max={14}
                    min={1}
                    onChange={(e) => setSheetLength(Math.max(0.5, Number(e.target.value) || 1))}
                    step={0.1}
                    type="number"
                    value={sheetLength}
                  />
                </div>
              ) : null}
            </div>

            {!calculation.isPerLength ? (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white p-3.5">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-bold text-charcoal">
                  <input
                    checked={includeRidges}
                    className="size-4 accent-primary"
                    onChange={(e) => setIncludeRidges(e.target.checked)}
                    type="checkbox"
                  />
                  Include Color-Matched Ridges / Valley Gutters (${ridgeGaugePrice}/length)
                </label>
                {includeRidges ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-muted">Qty:</span>
                    <input
                      aria-label="Number of ridge or gutter lengths"
                      className="min-h-9 w-20 rounded-lg border border-border px-2.5 text-sm font-bold text-charcoal"
                      max={200}
                      min={1}
                      onChange={(e) => setRidgeCount(Math.max(1, Number(e.target.value) || 1))}
                      type="number"
                      value={ridgeCount}
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Right Live Estimate Summary */}
          <div className="flex flex-col justify-between rounded-2xl border border-primary/20 bg-charcoal p-6 text-white shadow-[var(--shadow-lifted)] sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black uppercase tracking-[0.18em] text-accent">
                  Live Factory Estimate
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald)]/20 px-2.5 py-1 text-[0.68rem] font-black text-[var(--emerald)]">
                  <ShieldCheck size={13} /> 10-Yr Warranty
                </span>
              </div>

              <p className="mt-4 font-serif text-4xl font-black text-white sm:text-5xl">
                ${calculation.grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="ml-2 text-base font-sans font-bold text-white/60">USD</span>
              </p>

              <div className="mt-6 grid gap-3 border-t border-white/12 pt-5 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-white/65">Profile</span>
                  <span className="font-bold text-right">{profile.shortName}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/65">Gauge &amp; Rate</span>
                  <span className="font-bold">
                    {gauge.gauge} (${gauge.priceUsd.toFixed(2)}/{calculation.isPerLength ? "len" : "m"})
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/65">Selected Color</span>
                  <span className="font-bold">{selectedColor}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/65">
                    {calculation.isPerLength ? "Total Lengths" : "Total Linear Meters"}
                  </span>
                  <span className="font-bold">
                    {calculation.totalMeters} {calculation.isPerLength ? "lengths" : "m"}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/65">Sheets Subtotal</span>
                  <span className="font-bold">${calculation.sheetsTotal.toFixed(2)}</span>
                </div>
                {!calculation.isPerLength && includeRidges ? (
                  <div className="flex justify-between gap-3">
                    <span className="text-white/65">Ridges / Gutters ({ridgeCount})</span>
                    <span className="font-bold">${calculation.ridgesTotal.toFixed(2)}</span>
                  </div>
                ) : null}
              </div>

              <p className="mt-5 rounded-xl bg-white/8 p-3 text-xs leading-5 text-white/70">
                Reference factory pricing based on RoofiT&apos;s published pricelist. Bulk contractor discounts and Frosted Stone-Coated quotes are confirmed instantly via WhatsApp or at 7 Charter Rd.
              </p>
            </div>

            <div className="mt-6 grid gap-2.5">
              <a
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-5 text-sm font-black text-white shadow-lg transition hover:bg-[var(--emerald-strong)] active:scale-[0.985]"
                href={whatsappHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle size={18} />
                Send Estimate on WhatsApp
              </a>
              <a
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-5 text-sm font-bold text-white transition hover:bg-white/14"
                href={roofitCompany.phones[0].href}
              >
                <Phone size={16} />
                Call Sales: {roofitCompany.phones[0].display}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
