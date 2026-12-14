import type { Metadata } from "next";
import { ProductShowcase } from "@components/site/ProductShowcase";
import { QuoteCtaBanner } from "@components/site/QuoteCtaBanner";
import { roofitColors, type ProductCategory } from "@data/roofit";

export const metadata: Metadata = {
  title: "Roofing Products | RoofiT Chromadek Factory Harare",
  description:
    "Browse RoofiT Chromadek Factory IBR, Q-Tile, S-Tile, Frosted Stone-Coated sheets, ridges, valley gutters, Alucushion, nails, and steel coils.",
};

const validCategories: ProductCategory[] = ["all", "sheets", "frosted", "gutters", "accessories"];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const rawCategory = params.category as ProductCategory | undefined;
  const initialCategory: ProductCategory =
    rawCategory && validCategories.includes(rawCategory) ? rawCategory : "all";

  return (
    <>
      <section className="bg-charcoal pb-14 pt-32 text-white sm:pb-18 sm:pt-38">
        <div className="mobile-container">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-accent sm:text-sm">
            Direct Factory Supply • All Gauges 0.21mm – 0.50mm
          </p>
          <h1 className="public-section-heading mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95]">
            Roofing Sheets &amp; Accessories
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/78 sm:text-base">
            Every sheet is rolled and cut to your exact roof measurements at 7 Charter Road, Harare. Backed by a 10-year paint warranty across Chromadek gloss and Frosted Stone-Coated finishes.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {roofitColors.map((color) => (
              <span
                className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/8 px-3 py-1.5 text-xs font-bold text-white/90"
                key={color.name}
              >
                <span
                  className="size-3.5 rounded-full border border-white/40"
                  style={{ backgroundColor: color.hex }}
                />
                {color.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProductShowcase initialCategory={initialCategory} showHeading={false} />
      <QuoteCtaBanner />
    </>
  );
}
