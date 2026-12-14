"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { defaultViewport, motionEase } from "@animations";
import { roofitCompany } from "@data/roofit";

export function QuoteCtaBanner() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-primary py-16 text-white sm:py-22">
      <Image
        alt=""
        aria-hidden
        className="object-cover opacity-22"
        fill
        sizes="100vw"
        src={roofitCompany.orderBanner}
      />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgb(7_38_88_/_0.95),rgb(11_77_162_/_0.88),rgb(0_122_61_/_0.78))]" />

      <motion.div
        className="mobile-container relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]"
        initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.52, ease: motionEase }}
        viewport={defaultViewport}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-accent sm:text-sm">
            You Are Just A Call Away
          </p>
          <h2 className="public-section-heading mt-3 text-[clamp(2rem,4.4vw,3.6rem)] leading-[0.95] text-white">
            Ready To Roof Your Project?
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/84 sm:text-base">
            Visit RoofiT Chromadek Factory at <strong>7 Charter Rd (Opposite Zuva, near Mbare Flyover)</strong> or send your roof plan on WhatsApp for rapid factory cutting, loading, and competitive Zimbabwean pricing.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-6 text-sm font-black text-white shadow-lg transition hover:bg-[var(--emerald-strong)] sm:w-auto"
              href={`https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
                "Hello RoofiT Chromadek Factory, please assist me with a roofing quotation.",
              )}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle size={18} />
              Order via WhatsApp
            </a>
            <Link
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-6 text-sm font-black text-charcoal transition hover:bg-[var(--accent-soft)] sm:w-auto"
              href="/contact"
            >
              Get Directions &amp; Hours
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/18 bg-charcoal/60 p-6 backdrop-blur-md">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-accent">Direct Sales Lines</p>
          <div className="mt-4 grid gap-3">
            {roofitCompany.phones.map((phone) => (
              <a
                className="flex items-center justify-between rounded-xl border border-white/12 bg-white/8 px-4 py-3 text-sm font-black transition hover:border-accent hover:bg-white/14"
                href={phone.href}
                key={phone.display}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="text-[var(--emerald)]" size={16} />
                  {phone.display}
                </span>
                <span className="text-xs font-bold text-accent">Call Now</span>
              </a>
            ))}
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs text-white/75">
            <MapPin className="mt-0.5 shrink-0 text-accent" size={15} />
            <span>{roofitCompany.address} • Mon–Fri 8am–5pm, Sat 8am–2pm</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
