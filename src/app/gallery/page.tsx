import type { Metadata } from "next";
import { GalleryShowcase } from "@components/site/GalleryShowcase";
import { QuoteCtaBanner } from "@components/site/QuoteCtaBanner";

export const metadata: Metadata = {
  title: "Gallery | RoofiT Chromadek Factory Zimbabwe",
  description:
    "View RoofiT Chromadek Factory roofing profiles, Frosted Stone-Coated sheets, vibrant colors, and Harare factory dispatch stock.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-charcoal pb-14 pt-32 text-white sm:pb-18 sm:pt-38">
        <div className="mobile-container">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-accent sm:text-sm">
            Curated Product &amp; Brand Showcase
          </p>
          <h1 className="public-section-heading mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95]">
            RoofiT Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/78 sm:text-base">
            Tap any photo to inspect our Q-Tile, IBR, Corrugated, and Frosted Stone-Coated finishes up close.
          </p>
        </div>
      </section>

      <GalleryShowcase showFilters />
      <QuoteCtaBanner />
    </>
  );
}
