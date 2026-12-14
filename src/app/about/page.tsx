import type { Metadata } from "next";
import Image from "next/image";
import { Award, CheckCircle2, Factory, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@components/motion";
import { ClientReviews } from "@components/site/ClientReviews";
import { QuoteCtaBanner } from "@components/site/QuoteCtaBanner";
import { roofitCompany } from "@data/roofit";

export const metadata: Metadata = {
  title: "About RoofiT Chromadek Factory (ERS) | Harare, Zimbabwe",
  description:
    "Learn about RoofiT Chromadek Factory (Elegant Roof Suppliers) — Shasha dzeMarata at 7 Charter Rd, Harare.",
};

const strengths = [
  {
    icon: Factory,
    title: "Factory-Direct Manufacturing",
    text: "Sheets are rolled and cut to your exact roof plan directly at 7 Charter Road, saving waste and middleman markups.",
  },
  {
    icon: ShieldCheck,
    title: "10 Years Paint Warranty",
    text: "UV-resistant Chromadek and Frosted Stone-Coated finishes engineered for harsh Zimbabwean sun and heavy summer storms.",
  },
  {
    icon: Award,
    title: "All Gauges & Vibrant Colours",
    text: "Full thickness range from 0.25mm to 0.50mm in Royal Blue, Charcoal Grey, Forest Green, Crimson Red, and Maroon.",
  },
  {
    icon: Truck,
    title: "One-Stop Complete Roof Supply",
    text: "Load your sheets together with Alucushion, rolltop ridges, valley gutters, side flashings, door caps, and Safetop nails.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-charcoal pb-14 pt-32 text-white sm:pb-20 sm:pt-38">
        <div className="mobile-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-accent sm:text-sm">
              {roofitCompany.tradingAs}
            </p>
            <h1 className="public-section-heading mt-3 text-[clamp(2.2rem,5vw,4.1rem)] leading-[0.95]">
              Shasha dzeMarata nezvekuvakisa
            </h1>
            <p className="mt-5 text-base leading-7 text-white/82">
              {roofitCompany.fullName} is a leading Zimbabwean manufacturer and supplier of Chromadek, Frosted Stone-Coated, and Galvanized roofing materials. From our central Harare hub at <strong>7 Charter Road (Opposite Zuva, near Mbare Flyover)</strong>, we serve homeowners, contractors, developers, and hardware merchants nationwide.
            </p>
            <div className="mt-6 grid gap-2.5 text-sm font-semibold text-white/90 sm:grid-cols-2">
              {[
                "Q-Tile, IBR, S-Tile & Corrugated Sheets",
                "Frosted Stone-Coated Smart & Shine",
                "Color-Matched Ridges & Valley Gutters",
                "Alucushion, Nails, Door Caps & Coils",
              ].map((item) => (
                <div className="flex items-center gap-2" key={item}>
                  <CheckCircle2 className="shrink-0 text-[var(--emerald)]" size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-white/16 shadow-2xl">
            <Image
              alt="RoofiT Elegant Roof Suppliers About Us"
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 36rem"
              src="/images/roofit/about-us.jpg"
            />
          </div>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-20">
        <div className="mobile-container">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary sm:text-sm">
              Why Choose RoofiT
            </p>
            <h2 className="public-section-heading mt-3 text-[clamp(2rem,4vw,3.3rem)] leading-[0.96] text-charcoal">
              Built To Protect Your Heritage
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal delay={idx * 0.05} key={item.title}>
                  <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-[var(--shadow-soft)]">
                    <span className="grid size-12 place-items-center rounded-xl bg-surface-soft text-primary">
                      <Icon size={23} strokeWidth={2.1} />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-black text-charcoal">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ClientReviews />
      <QuoteCtaBanner />
    </>
  );
}
