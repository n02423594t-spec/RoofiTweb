import type { Metadata } from "next";
import Image from "next/image";
import { RoofEstimatorSection } from "@components/site/RoofEstimatorSection";
import { QuoteCtaBanner } from "@components/site/QuoteCtaBanner";
import { roofitProducts } from "@data/roofit";

export const metadata: Metadata = {
  title: "Roof Estimator & Factory Pricelist | RoofiT Chromadek Factory",
  description:
    "Calculate your IBR, Q-Tile, S-Tile, ridge, and valley gutter costs instantly using RoofiT Chromadek Factory reference rates.",
};

const pricedTables = roofitProducts.filter((p) => p.gauges && p.gauges.length > 0);

export default function EstimatorPage() {
  return (
    <>
      <section className="bg-charcoal pb-14 pt-32 text-white sm:pb-18 sm:pt-38">
        <div className="mobile-container">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-accent sm:text-sm">
            Transparent Factory Pricing
          </p>
          <h1 className="public-section-heading mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95]">
            Roofing Calculator &amp; Pricelist
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/78 sm:text-base">
            Plan your residential or commercial roof budget with our interactive calculator and factory gauge rate tables, then send your exact order straight to WhatsApp.
          </p>
        </div>
      </section>

      <RoofEstimatorSection />

      {/* Reference Pricelist Tables + Official Graphic */}
      <section className="bg-surface-soft py-14 sm:py-20">
        <div className="mobile-container">
          <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-5 sm:grid-cols-2">
              {pricedTables.map((item) => (
                <div
                  className="overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-soft)]"
                  key={item.id}
                >
                  <div className="bg-primary px-5 py-3.5 text-white">
                    <h2 className="font-serif text-lg font-black">{item.name}</h2>
                    <p className="text-xs font-semibold text-white/78">
                      {item.width ?? "Standard length"} • USD {item.unit}
                    </p>
                  </div>
                  <div className="divide-y divide-border px-5 py-2">
                    {item.gauges?.map((g) => (
                      <div className="flex items-center justify-between py-2.5 text-sm" key={g.gauge}>
                        <span className="font-bold text-charcoal">{g.gauge}</span>
                        <span className="font-black text-primary">${g.priceUsd.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-[var(--shadow-soft)]">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                Official Reference Flier
              </p>
              <div className="relative mt-3 aspect-square w-full overflow-hidden rounded-xl bg-surface-soft">
                <Image
                  alt="RoofiT Official Summer Promotion Pricelist"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 92vw, 34rem"
                  src="/images/roofit/pricelist.jpg"
                />
              </div>
              <p className="mt-3 text-xs leading-5 text-muted">
                Note: Prices are factory reference rates in USD and may vary with promotions or steel coil market updates. Confirm live stock and bulk discounts on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <QuoteCtaBanner />
    </>
  );
}
