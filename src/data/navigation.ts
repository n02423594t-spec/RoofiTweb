export type PublicNavLink = {
  label: string;
  href: string;
  description?: string;
};

export type PublicNavDropdown = {
  label: string;
  featured: {
    href: string;
    description: string;
  };
  items: PublicNavLink[];
  footerLinks?: PublicNavLink[];
};

export type PublicNavItem = PublicNavLink | PublicNavDropdown;

export const utilityLinks: PublicNavLink[] = [
  { label: "7 Charter Rd, Harare", href: "/contact#location" },
  { label: "Mon–Fri 8am–5pm • Sat 8am–2pm", href: "/contact#hours" },
  { label: "+263 713 527 136", href: "tel:+263713527136" },
  { label: "Facebook", href: "https://www.facebook.com/roofitzimbabwe/" },
];

export const publicNavItems: PublicNavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    featured: {
      href: "/products",
      description:
        "Factory-direct IBR, Q-Tile, S-Tile, Frosted Stone-Coated sheets, ridges, gutters, Allucushion, AC Fascia, and nails — gauges from 0.21mm to 0.50mm.",
    },
    items: [
      {
        label: "IBR, Q-Tile & S-Tile Sheets",
        href: "/products?category=sheets",
        description: "Chromadek & Galvanized roofing sheets cut to your exact roof length.",
      },
      {
        label: "Frosted Stone-Coated Series",
        href: "/products?category=frosted",
        description: "Smart & Shine textured sheets in Blue, Charcoal Grey, Maroon & Green.",
      },
      {
        label: "Ridges & Valley Gutters",
        href: "/products?category=gutters",
        description: "Color-matched rolltop ridges, Q-Tile ridges, valley & side flashings.",
      },
      {
        label: "Alucushion, Nails & Coils",
        href: "/products?category=accessories",
        description: "Thermal insulation, Safetop/U/Clout/Wire nails, door caps & bulk coils.",
      },
    ],
    footerLinks: [
      { label: "View Full Pricelist", href: "/estimator" },
      { label: "10-Year Paint Warranty", href: "/about" },
      { label: "WhatsApp Order Desk", href: "https://wa.me/263713527136" },
    ],
  },
  { label: "Estimator & Pricing", href: "/estimator" },
  { label: "Gallery", href: "/gallery" },
  { label: "About RoofiT", href: "/about" },
  { label: "Contact", href: "/contact" },
];
