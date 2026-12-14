import Image from "next/image";
import Link from "next/link";
import { Clock, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { roofitCompany } from "@data/roofit";

const productLinks = [
  ["IBR Chromadek Sheets", "/products?category=sheets"],
  ["Q-Tile & S-Tile Sheets", "/products?category=sheets"],
  ["Frosted Stone-Coated", "/products?category=frosted"],
  ["Ridges & Valley Gutters", "/products?category=gutters"],
  ["Alucushion, Nails & Coils", "/products?category=accessories"],
];

const quickLinks = [
  ["Home", "/"],
  ["Full Product Catalog", "/products"],
  ["Roof Cost Estimator", "/estimator"],
  ["Project & Product Gallery", "/gallery"],
  ["About RoofiT (ERS)", "/about"],
  ["Contact & Directions", "/contact"],
];

export function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal py-16 text-white">
      <Image
        alt=""
        aria-hidden
        className="object-cover opacity-22"
        fill
        sizes="100vw"
        src="/images/roofit/hero-banner.jpg"
      />
      <div className="absolute inset-0 bg-charcoal/80" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_77_162_/_0.32),rgb(7_53_117_/_0.68),rgb(13_22_38_/_0.88))]" />

      <div className="relative mx-auto max-w-[var(--container-wide)] px-[var(--page-padding-mobile)] sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.15fr]">
          {/* Brand */}
          <div>
            <div className="inline-flex items-center rounded-xl bg-white px-4 py-3 shadow-md">
              <div className="relative h-12 w-40">
                <Image
                  alt="RoofiT Chromadek Factory logo"
                  className="object-contain"
                  fill
                  sizes="160px"
                  src={roofitCompany.logo}
                />
              </div>
            </div>
            <p className="mt-5 font-serif text-2xl font-black text-white">
              {roofitCompany.shonaTagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
              {roofitCompany.fullName} ({roofitCompany.tradingAs}) — Zimbabwe&apos;s trusted direct supplier of Chromadek, Frosted Stone-Coated, and Galvanized roofing materials backed by a 10-year paint warranty.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                className="inline-flex items-center gap-2 rounded-lg border border-white/18 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:border-accent hover:bg-accent hover:text-charcoal"
                href={roofitCompany.facebookUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Facebook size={15} />
                Follow {roofitCompany.facebookHandle}
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-accent">Roofing Range</p>
            <div className="mt-5 grid gap-3">
              {productLinks.map(([label, href]) => (
                <Link className="text-sm font-semibold text-white/75 transition hover:text-white" href={href} key={label}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-accent">Quick Links</p>
            <div className="mt-5 grid gap-3">
              {quickLinks.map(([label, href]) => (
                <Link className="text-sm font-semibold text-white/75 transition hover:text-white" href={href} key={label}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Branch & Hours (Steel Centre Inspired) */}
          <div className="rounded-2xl border border-white/14 bg-white/6 p-5 backdrop-blur-sm">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-accent">Harare Factory Branch</p>
            <div className="mt-4 grid gap-3 text-sm text-white/82">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 shrink-0 text-accent" size={16} />
                <span>{roofitCompany.address}</span>
              </p>
              <div className="grid gap-1.5">
                {roofitCompany.phones.map((phone) => (
                  <a
                    className="flex items-center gap-2.5 font-semibold transition hover:text-accent"
                    href={phone.href}
                    key={phone.display}
                  >
                    <Phone className="shrink-0 text-[var(--emerald)]" size={15} />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
              <a
                className="flex items-center gap-2.5 transition hover:text-accent"
                href={`mailto:${roofitCompany.email}`}
              >
                <Mail className="shrink-0 text-accent" size={15} />
                <span>{roofitCompany.email}</span>
              </a>
              <div className="mt-1 border-t border-white/12 pt-3">
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-white/60">
                  <Clock size={14} /> Operating Hours
                </p>
                <div className="mt-2 grid gap-1 text-xs text-white/75">
                  {roofitCompany.hours.map((h) => (
                    <div className="flex justify-between gap-2" key={h.days}>
                      <span>{h.days}</span>
                      <span className="font-bold text-white">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-xs font-semibold text-white/55 sm:flex-row">
          <p>
            © {year} {roofitCompany.fullName} ({roofitCompany.tradingAs}). All rights reserved.
          </p>
          <p>7 Charter Rd, Harare, Zimbabwe • Shasha dzeMarata</p>
        </div>
      </div>
    </footer>
  );
}
