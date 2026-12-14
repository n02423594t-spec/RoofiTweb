"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, Facebook, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { defaultViewport, motionEase } from "@animations";
import { roofitCompany } from "@data/roofit";

export default function ContactPage() {
  const reduced = useReducedMotion();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState("IBR Chromadek Sheets (860mm)");
  const [details, setDetails] = useState("");

  function handleWhatsAppSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = `Hello RoofiT Chromadek Factory!\nName: ${name || "Customer"}\nPhone: ${phone || "Not provided"}\nInterested In: ${product}\nProject Details: ${details || "Please share a quotation."}`;
    window.open(
      `https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <>
      <section className="bg-charcoal pb-14 pt-32 text-white sm:pb-18 sm:pt-38">
        <div className="mobile-container">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-accent sm:text-sm">
            Harare Sales &amp; Dispatch
          </p>
          <h1 className="public-section-heading mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95]">
            Contact RoofiT Chromadek Factory
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/78 sm:text-base">
            Visit us at 7 Charter Road (Opposite Zuva, near Mbare Flyover), call any of our three sales lines, or send your roofing specifications directly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-20" id="location">
        <div className="mobile-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Branch Details Card (Steel Centre inspired) */}
          <motion.div
            className="grid gap-5"
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.48, ease: motionEase }}
            viewport={defaultViewport}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="rounded-2xl border border-border bg-white p-6 shadow-[var(--shadow-soft)]">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                Factory &amp; Showroom Address
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black text-charcoal">
                Harare CBD / Mbare Flyover Branch
              </h2>
              <p className="mt-3 flex items-start gap-3 text-sm leading-6 text-muted">
                <MapPin className="mt-1 shrink-0 text-primary" size={18} />
                <span>{roofitCompany.address}</span>
              </p>

              <div className="mt-5 grid gap-2.5 border-t border-border pt-5">
                {roofitCompany.phones.map((p) => (
                  <a
                    className="flex items-center justify-between rounded-xl border border-border bg-surface-soft/70 px-4 py-3 text-sm font-black text-charcoal transition hover:border-primary hover:text-primary"
                    href={p.href}
                    key={p.display}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="text-[var(--emerald)]" size={16} />
                      {p.display}
                    </span>
                    <span className="text-xs font-bold text-primary">Call</span>
                  </a>
                ))}
                <a
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-soft/70 px-4 py-3 text-sm font-bold text-charcoal transition hover:border-primary hover:text-primary"
                  href={`mailto:${roofitCompany.email}`}
                >
                  <Mail className="text-primary" size={16} />
                  {roofitCompany.email}
                </a>
                <a
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-soft/70 px-4 py-3 text-sm font-bold text-charcoal transition hover:border-primary hover:text-primary"
                  href={roofitCompany.facebookUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Facebook className="text-primary" size={16} />
                  facebook.com/roofitzimbabwe
                </a>
              </div>
            </div>

            <div
              className="rounded-2xl border border-border bg-white p-6 shadow-[var(--shadow-soft)]"
              id="hours"
            >
              <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-primary">
                <Clock size={15} /> Operating Hours
              </p>
              <div className="mt-4 divide-y divide-border text-sm">
                {roofitCompany.hours.map((h) => (
                  <div className="flex items-center justify-between py-3" key={h.days}>
                    <span className="font-semibold text-muted">{h.days}</span>
                    <span className="font-black text-charcoal">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Direct Quote Form */}
          <motion.form
            className="rounded-2xl border border-border bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8"
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            onSubmit={handleWhatsAppSubmit}
            transition={{ duration: 0.48, delay: 0.06, ease: motionEase }}
            viewport={defaultViewport}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
              Fast Sales Desk Response
            </p>
            <h2 className="mt-2 font-serif text-2xl font-black text-charcoal sm:text-3xl">
              Request a Factory Quotation
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Fill in your project details below and submit to open a pre-filled WhatsApp message directly with our Charter Road sales team.
            </p>

            <div className="mt-6 grid gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-[0.14em] text-charcoal" htmlFor="c-name">
                  Full Name / Company
                </label>
                <input
                  className="mt-2 min-h-11 w-full rounded-xl border border-border bg-surface-soft/50 px-3.5 text-sm font-semibold text-charcoal focus:border-primary focus:bg-white"
                  id="c-name"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tatenda Moyo"
                  required
                  type="text"
                  value={name}
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-[0.14em] text-charcoal" htmlFor="c-phone">
                  Phone / WhatsApp Number
                </label>
                <input
                  className="mt-2 min-h-11 w-full rounded-xl border border-border bg-surface-soft/50 px-3.5 text-sm font-semibold text-charcoal focus:border-primary focus:bg-white"
                  id="c-phone"
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+263 77 ..."
                  required
                  type="tel"
                  value={phone}
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-[0.14em] text-charcoal" htmlFor="c-product">
                  Product Category
                </label>
                <select
                  className="mt-2 min-h-11 w-full rounded-xl border border-border bg-surface-soft/50 px-3.5 text-sm font-semibold text-charcoal focus:border-primary focus:bg-white"
                  id="c-product"
                  onChange={(e) => setProduct(e.target.value)}
                  value={product}
                >
                  <option>IBR Chromadek Sheets (860mm)</option>
                  <option>Q-Tile Roofing Sheets (900mm)</option>
                  <option>S-Tile &amp; Corrugated Sheets (920mm)</option>
                  <option>Frosted Stone-Coated Sheets</option>
                  <option>Rolltop Ridges, Q-Tile Ridges &amp; Valley Gutters</option>
                  <option>Alucushion, Nails, Door Caps &amp; Coils</option>
                  <option>Complete House / Commercial Roof Package</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-[0.14em] text-charcoal" htmlFor="c-details">
                  Gauge, Color &amp; Measurements
                </label>
                <textarea
                  className="mt-2 min-h-28 w-full rounded-xl border border-border bg-surface-soft/50 p-3.5 text-sm font-semibold text-charcoal focus:border-primary focus:bg-white"
                  id="c-details"
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="e.g. 30 sheets x 4.5m in 0.40mm Charcoal Grey Q-Tile + 10 ridges + Alucushion..."
                  value={details}
                />
              </div>

              <div className="mt-2 flex flex-wrap gap-3">
                <button
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-6 text-sm font-black text-white shadow-md transition hover:bg-[var(--emerald-strong)] active:scale-[0.985]"
                  type="submit"
                >
                  <MessageCircle size={18} />
                  Send Quote via WhatsApp
                </button>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface-soft px-5 text-sm font-black text-primary transition hover:border-primary hover:bg-white"
                  href={`mailto:${roofitCompany.email}?subject=${encodeURIComponent(
                    `Roofing Quote Enquiry: ${product}`,
                  )}`}
                >
                  <Send size={16} />
                  Email Us
                </a>
              </div>
            </div>
          </motion.form>
        </div>
      </section>
    </>
  );
}
