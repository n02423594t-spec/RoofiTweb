export type ProductCategory = "all" | "sheets" | "frosted" | "gutters" | "accessories";

export interface GaugePrice {
  gauge: string;
  priceUsd: number;
}

export interface RoofingProduct {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, "all">;
  badge: string;
  width?: string;
  startingPrice?: string;
  unit: string;
  summary: string;
  highlights: string[];
  image: string;
  colors: string[];
  gauges?: GaugePrice[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  finish: "Chromadek Gloss" | "Frosted Stone-Coated";
}

export interface StoryChapterItem {
  id: string;
  number: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  quote?: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  background: "light" | "dark" | "brand" | "muted";
  accentWord?: string;
  href: string;
  linkLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Profiles" | "Frosted Range" | "Residential" | "Factory & Pricing";
  caption: string;
  image: string;
}

export interface ReviewItem {
  name: string;
  role: string;
  location: string;
  quote: string;
}

export const roofitCompany = {
  brandName: "RoofiT",
  fullName: "RoofiT Chromadek Factory",
  tradingAs: "Elegant Roof Suppliers (ERS)",
  shonaTagline: "Shasha dzeMarata nezvekuvakisa",
  englishTagline: "We Provide the Perfect Roofing Sheets",
  warranty: "10 Years Paint Warranty",
  address: "7 Charter Rd (Opposite Zuva, near Mbare Flyover), Harare, Zimbabwe",
  shortAddress: "7 Charter Rd, Opposite Zuva, Harare",
  email: "eroofsuppliers@gmail.com",
  facebookUrl: "https://www.facebook.com/roofitzimbabwe/",
  facebookHandle: "@roofitzimbabwe",
  phones: [
    { display: "+263 713 527 136", href: "tel:+263713527136", whatsapp: "263713527136", primary: true },
    { display: "+263 718 378 024", href: "tel:+263718378024", whatsapp: "263718378024", primary: false },
    { display: "+263 788 001 633", href: "tel:+263788001633", whatsapp: "263788001633", primary: false },
  ],
  hours: [
    { days: "Monday – Friday", time: "08:00 – 17:00" },
    { days: "Saturday", time: "08:00 – 14:00" },
    { days: "Sunday", time: "Selected Promos / By Appointment" },
  ],
  logo: "/images/roofit/logo.png",
  profileIcon: "/images/roofit/profile-icon.png",
  heroBanner: "/images/roofit/hero-banner.jpg",
  orderBanner: "/images/roofit/order-banner.jpg",
} as const;

export const roofitColors: ColorSwatch[] = [
  { name: "Royal Blue", hex: "#0E4DA4", finish: "Chromadek Gloss" },
  { name: "Charcoal Grey", hex: "#374151", finish: "Chromadek Gloss" },
  { name: "Forest Green", hex: "#146B3A", finish: "Chromadek Gloss" },
  { name: "Crimson Red", hex: "#B91C1C", finish: "Chromadek Gloss" },
  { name: "Deep Maroon", hex: "#6B1D2A", finish: "Chromadek Gloss" },
  { name: "Frosted Blue", hex: "#1B63B8", finish: "Frosted Stone-Coated" },
  { name: "Frosted Charcoal", hex: "#475569", finish: "Frosted Stone-Coated" },
  { name: "Frosted Maroon", hex: "#7C2D3D", finish: "Frosted Stone-Coated" },
  { name: "Frosted Green", hex: "#1F5E43", finish: "Frosted Stone-Coated" },
];

export const roofitProducts: RoofingProduct[] = [
  {
    id: "ibr-chromadek",
    name: "IBR Chromadek Sheets (860mm)",
    shortName: "IBR Chromadek",
    category: "sheets",
    badge: "Best Seller",
    width: "860mm cover",
    startingPrice: "$1.85",
    unit: "per meter",
    summary:
      "Angular trapezoidal Inverted Box Rib (IBR) Chromadek roofing engineered for high water-shedding capacity, residential homes, factories, and warehouses.",
    highlights: [
      "Factory gauges: 0.21mm ($1.85/m), 0.35mm ($4.00/m), 0.40mm ($4.60/m), 0.50mm ($6.00/m)",
      "Frosted IBR 0.40mm available at $5.50/m",
      "10-year anti-fade paint warranty in all major colors",
    ],
    image: "/images/roofit/all-gauges-colors.jpg",
    colors: ["Blue", "Charcoal Grey", "Green", "Red", "Maroon"],
    gauges: [
      { gauge: "0.21mm", priceUsd: 1.85 },
      { gauge: "0.35mm", priceUsd: 4.0 },
      { gauge: "0.40mm", priceUsd: 4.6 },
      { gauge: "0.50mm", priceUsd: 6.0 },
      { gauge: "0.40mm Frosted", priceUsd: 5.5 },
    ],
  },
  {
    id: "q-tile-chromadek",
    name: "Q-Tile Roofing Sheets (900mm)",
    shortName: "Q-Tile Sheets",
    category: "sheets",
    badge: "Executive Finish",
    width: "900mm cover",
    startingPrice: "$5.00",
    unit: "per meter",
    summary:
      "Classic clay-tile aesthetics combined with lightweight, storm-resistant Chromadek steel — crafted for modern Zimbabwean homes and estates.",
    highlights: [
      "900mm generous effective coverage width",
      "Factory gauges: 0.35mm ($5.00/m), 0.40mm ($5.80/m), 0.45mm ($7.00/m), 0.50mm ($7.50/m)",
      "Frosted Q-Tile 0.40mm available at $6.50/m",
    ],
    image: "/images/roofit/modern-home.jpg",
    colors: ["Red", "Maroon", "Blue", "Charcoal Grey", "Green"],
    gauges: [
      { gauge: "0.35mm", priceUsd: 5.0 },
      { gauge: "0.40mm", priceUsd: 5.8 },
      { gauge: "0.45mm", priceUsd: 7.0 },
      { gauge: "0.50mm", priceUsd: 7.5 },
      { gauge: "0.40mm Frosted", priceUsd: 6.5 },
    ],
  },
  {
    id: "s-tile-corrugated",
    name: "S-Tile & Corrugated Sheets (920mm)",
    shortName: "S-Tile & Corrugated",
    category: "sheets",
    badge: "Value Choice",
    width: "920mm cover",
    startingPrice: "$1.85",
    unit: "per meter",
    summary:
      "Versatile S-Tile and classic corrugated roofing sheets in Chromadek and Galvanized finishes — cost-effective strength built for Zimbabwean weather.",
    highlights: [
      "Wide 920mm sheet coverage reduces overlaps and installation cost",
      "Factory gauges: 0.21mm ($1.85/m), 0.35mm ($4.00/m), 0.40mm ($4.60/m), 0.50mm ($6.00/m)",
      "Fast same-day factory dispatch from 7 Charter Rd",
    ],
    image: "/images/roofit/built-to-protect.jpg",
    colors: ["Galvanized Silver", "Blue", "Green", "Red", "Charcoal Grey"],
    gauges: [
      { gauge: "0.21mm", priceUsd: 1.85 },
      { gauge: "0.35mm", priceUsd: 4.0 },
      { gauge: "0.40mm", priceUsd: 4.6 },
      { gauge: "0.50mm", priceUsd: 6.0 },
    ],
  },
  {
    id: "frosted-blue-qtile",
    name: "Frosted Q-Tile Stone-Coated (0.40mm)",
    shortName: "Frosted Q-Tile",
    category: "frosted",
    badge: "New On Market",
    width: "900mm cover",
    startingPrice: "$6.50",
    unit: "per meter",
    summary:
      "Smart & Shine frosted stone-coated Q-Tile sheets (0.40mm at $6.50/m) with a refined textured matte sparkle that reduces glare and elevates curb appeal.",
    highlights: [
      "0.40mm Frosted Q-Tile at $6.50 per meter",
      "Textured frosted finish resists scratches, heat glare, and rain noise",
      "Custom lengths rolled to order at our Harare factory",
    ],
    image: "/images/roofit/frosted-blue.jpg",
    colors: ["Frosted Blue", "Frosted Charcoal Grey", "Frosted Maroon", "Frosted Green"],
    gauges: [{ gauge: "0.40mm", priceUsd: 6.5 }],
  },
  {
    id: "frosted-charcoal-ibr",
    name: "Frosted Charcoal Grey IBR (0.40mm)",
    shortName: "Frosted Charcoal IBR",
    category: "frosted",
    badge: "Architect Favorite",
    width: "860mm cover",
    startingPrice: "$5.50",
    unit: "per meter",
    summary:
      "Contemporary charcoal grey frosted IBR sheets (0.40mm at $5.50/m) delivering crisp architectural lines and superior corrosion protection for modern builds.",
    highlights: [
      "0.40mm Frosted IBR at $5.50 per meter",
      "Heavy-duty structural ribs for low-pitch and contemporary roofs",
      "Matching charcoal rolltop ridges and flashing available",
    ],
    image: "/images/roofit/frosted-charcoal.jpg",
    colors: ["Frosted Charcoal Grey"],
    gauges: [{ gauge: "0.40mm", priceUsd: 5.5 }],
  },
  {
    id: "frosted-maroon-ibr",
    name: "Frosted Maroon IBR Stone-Coated (0.40mm)",
    shortName: "Frosted Maroon IBR",
    category: "frosted",
    badge: "Smart & Shine",
    width: "860mm cover",
    startingPrice: "$5.50",
    unit: "per meter",
    summary:
      "Rich frosted maroon stone-coated IBR sheets (0.40mm at $5.50/m) combining bold heritage warmth with modern anti-fade durability.",
    highlights: [
      "0.40mm Frosted IBR at $5.50 per meter",
      "Zero peeling with long-life multi-layer protective coating",
      "Pairs cleanly with matching maroon ridges and valley gutters",
    ],
    image: "/images/roofit/frosted-maroon.jpg",
    colors: ["Frosted Maroon"],
    gauges: [{ gauge: "0.40mm", priceUsd: 5.5 }],
  },
  {
    id: "ridge-rolltop",
    name: "Ridge Rolltop",
    shortName: "Ridge Rolltop",
    category: "gutters",
    badge: "Color-Matched",
    startingPrice: "$7.00",
    unit: "per length",
    summary:
      "Precision-folded Rolltop Ridges color-matched to your IBR or S-Tile Chromadek sheets for watertight roof apex protection.",
    highlights: [
      "0.35mm Rolltop Ridge — $7.00",
      "0.40mm Rolltop Ridge — $8.00",
      "Available in all standard Chromadek & Frosted colors",
    ],
    image: "/images/roofit/bright-colours.jpg",
    colors: ["Blue", "Charcoal Grey", "Green", "Red", "Maroon", "Galvanized"],
    gauges: [
      { gauge: "0.35mm", priceUsd: 7.0 },
      { gauge: "0.40mm", priceUsd: 8.0 },
    ],
  },
  {
    id: "qtile-ridge",
    name: "Q-Tile Ridge",
    shortName: "Q-Tile Ridge",
    category: "gutters",
    badge: "Executive Trim",
    startingPrice: "$8.00",
    unit: "per length",
    summary:
      "Sculpted Q-Tile Ridges precision-formed to finish executive Q-Tile roofs seamlessly in matching factory colors.",
    highlights: [
      "0.35mm Q-Tile Ridge — $8.00",
      "0.40mm Q-Tile Ridge — $9.00",
      "Color-matched to our full Q-Tile & Frosted range",
    ],
    image: "/images/roofit/crafting-roofs.jpg",
    colors: ["Red", "Maroon", "Blue", "Charcoal Grey", "Green"],
    gauges: [
      { gauge: "0.35mm", priceUsd: 8.0 },
      { gauge: "0.40mm", priceUsd: 9.0 },
    ],
  },
  {
    id: "flashing",
    name: "Roof Flashing",
    shortName: "Flashing",
    category: "gutters",
    badge: "Weather Seal",
    startingPrice: "$6.00",
    unit: "per length",
    summary:
      "Color-matched side flashings, barge boards, and apron flashings folded to order at 7 Charter Rd for leak-free roof edges.",
    highlights: [
      "0.35mm Flashing — $6.00",
      "0.40mm Flashing — $7.00",
      "0.50mm Flashing — $8.00",
    ],
    image: "/images/roofit/durable-vibrant.jpg",
    colors: ["Blue", "Charcoal Grey", "Green", "Red", "Maroon", "Galvanized"],
    gauges: [
      { gauge: "0.35mm", priceUsd: 6.0 },
      { gauge: "0.40mm", priceUsd: 7.0 },
      { gauge: "0.50mm", priceUsd: 8.0 },
    ],
  },
  {
    id: "ridges-valley-gutters",
    name: "Valley Gutters",
    shortName: "Valley Gutters",
    category: "gutters",
    badge: "Heavy Drainage",
    startingPrice: "$7.00",
    unit: "per length",
    summary:
      "High-capacity Chromadek and Galvanized Valley Gutters engineered for heavy Zimbabwean rainstorms.",
    highlights: [
      "0.35mm Valley Gutter — $7.00",
      "0.40mm Valley Gutter — $8.00",
      "0.50mm Valley Gutter — $9.00",
    ],
    image: "/images/roofit/beat-the-rains.jpg",
    colors: ["Blue", "Charcoal Grey", "Green", "Red", "Maroon", "Galvanized"],
    gauges: [
      { gauge: "0.35mm", priceUsd: 7.0 },
      { gauge: "0.40mm", priceUsd: 8.0 },
      { gauge: "0.50mm", priceUsd: 9.0 },
    ],
  },
  {
    id: "alucushion-fascia-wire",
    name: "Allucushion, AC Fascia Boards & PVC Wire",
    shortName: "Allucushion & Fascia",
    category: "accessories",
    badge: "In Stock",
    startingPrice: "$6.00",
    unit: "factory rates",
    summary:
      "Essential roofing insulation, fascia finishes, and coated wire — all available direct from our Harare warehouse.",
    highlights: [
      "Allucushion reflective thermal insulation — $65.00",
      "AC Fascia Boards — $11.00",
      "PVC Coated Wire — $6.00 per kg",
    ],
    image: "/images/roofit/our-services.jpg",
    colors: ["Full Hardware Stock"],
    gauges: [
      { gauge: "PVC Coated Wire (/kg)", priceUsd: 6.0 },
      { gauge: "AC Fascia Board", priceUsd: 11.0 },
      { gauge: "Allucushion", priceUsd: 65.0 },
    ],
  },
  {
    id: "alucushion-nails-coils",
    name: "Roofing Nails (Wire, Clout & Safetop)",
    shortName: "Roofing Nails",
    category: "accessories",
    badge: "One-Stop Supply",
    startingPrice: "$2.50",
    unit: "per kg / pack",
    summary:
      "Complete your entire roof package in one visit with heavy-duty Wire Nails (3\", 4\", 5\"), Safetop Nails, Clout Nails, Door Caps, and Whirlybirds.",
    highlights: [
      "Wire Nails (3\", 4\", 5\") — $2.50 per kg",
      "Safetop Nails — $3.50",
      "Clout Nails — $4.50 per kg",
    ],
    image: "/images/roofit/protect-home.jpg",
    colors: ["Full Hardware Stock"],
    gauges: [
      { gauge: "Wire Nails 3\"/4\"/5\" (/kg)", priceUsd: 2.5 },
      { gauge: "Safetop Nails", priceUsd: 3.5 },
      { gauge: "Clout Nails (/kg)", priceUsd: 4.5 },
    ],
  },
];

export const roofitChapters: StoryChapterItem[] = [
  {
    id: "factory-direct",
    number: "01",
    eyebrow: "RoofiT Chromadek Factory • ERS",
    titlePrefix: "Direct From Our",
    titleHighlight: "Harare Factory",
    titleSuffix: "To Your Roof",
    quote: "Shasha dzeMarata nezvekuvakisa — trusted by homeowners, builders, and developers across Zimbabwe.",
    description:
      "Located at 7 Charter Road (Opposite Zuva, near Mbare Flyover), RoofiT Chromadek Factory manufactures and supplies precision-rolled IBR, Q-Tile, S-Tile, Corrugated, and Galvanized roofing sheets cut to your exact roof measurements with zero middleman markups.",
    image: "/images/roofit/about-us.jpg",
    imageAlt: "RoofiT Elegant Roof Suppliers product showcase and Harare factory storefront",
    imagePosition: "right",
    background: "light",
    accentWord: "FACTORY",
    href: "/products",
    linkLabel: "Explore Full Catalog",
  },
  {
    id: "frosted-series",
    number: "02",
    eyebrow: "New On The Zimbabwean Market",
    titlePrefix: "Frosted Stone-Coated",
    titleHighlight: "Smart & Shine",
    titleSuffix: "Roofing Sheets",
    quote: "Luxury stone-coated texture in Blue, Charcoal Grey, Maroon, and Forest Green.",
    description:
      "Upgrade your home with our signature Frosted Stone-Coated Q-Tile and IBR series. Engineered to dampen heavy rain noise, eliminate harsh glare, and deliver unmistakable architectural prestige backed by our 10-year paint warranty.",
    image: "/images/roofit/frosted-overview.jpg",
    imageAlt: "RoofiT Frosted Stone-Coated Sheets in Blue, Maroon, Grey, and Green",
    imagePosition: "left",
    background: "brand",
    accentWord: "FROSTED",
    href: "/products?category=frosted",
    linkLabel: "View Frosted Range",
  },
  {
    id: "built-for-heritage",
    number: "03",
    eyebrow: "10 Years Paint Warranty",
    titlePrefix: "Your Strong Roof,",
    titleHighlight: "Your Heritage",
    quote: "Crafting beautiful roofs while ensuring interior safety through every rainy season.",
    description:
      "Whether you are roofing a family home, a cluster development, or a commercial warehouse, we pair your sheets with Alucushion insulation, color-matched ridges, valley gutters, side flashings, and Safetop nails — everything loaded in one stop.",
    image: "/images/roofit/protect-home.jpg",
    imageAlt: "Protect Your Home Protect Your Future with RoofiT Chromadek Factory sheets",
    imagePosition: "right",
    background: "dark",
    accentWord: "HERITAGE",
    href: "/estimator",
    linkLabel: "Estimate Your Roof Cost",
  },
];

export const roofitGallery: GalleryItem[] = [
  {
    id: "g-banner",
    title: "RoofiT Shasha dzeMarata — Charter Rd Dispatch",
    category: "Factory & Pricing",
    caption: "Live loading at 7 Charter Road with Q-Tile, IBR Chromadek, Corrugated, and Galvanized stock ready for dispatch.",
    image: "/images/roofit/hero-banner.jpg",
  },
  {
    id: "g-order",
    title: "Best Roofing Sheets — Just A Call Away",
    category: "Factory & Pricing",
    caption: "Fast phone and WhatsApp ordering with custom sheet lengths cut to your roof plan.",
    image: "/images/roofit/order-banner.jpg",
  },
  {
    id: "g-all-gauges",
    title: "All Colors & All Gauges — 10 Years Warranty",
    category: "Profiles",
    caption: "Blue, Grey, Green, Red, and Maroon sheets across 0.21mm to 0.50mm gauges.",
    image: "/images/roofit/all-gauges-colors.jpg",
  },
  {
    id: "g-frosted-all",
    title: "Frosted Stone-Coated Series Overview",
    category: "Frosted Range",
    caption: "Smart & Shine textured stone-coated sheets available in Blue, Maroon, Grey, and Green.",
    image: "/images/roofit/frosted-overview.jpg",
  },
  {
    id: "g-frosted-blue",
    title: "Frosted Blue Q-Tile Sheets",
    category: "Frosted Range",
    caption: "Vibrant royal blue stone-coated finish in our signature Q-Tile profile.",
    image: "/images/roofit/frosted-blue.jpg",
  },
  {
    id: "g-frosted-charcoal",
    title: "Frosted Charcoal Grey IBR",
    category: "Frosted Range",
    caption: "Architectural matte charcoal IBR designed for sleek contemporary roofs.",
    image: "/images/roofit/frosted-charcoal.jpg",
  },
  {
    id: "g-frosted-maroon",
    title: "Frosted Maroon IBR Sheets",
    category: "Frosted Range",
    caption: "Deep maroon frosted finish combining bold character with weather resilience.",
    image: "/images/roofit/frosted-maroon.jpg",
  },
  {
    id: "g-modern-home",
    title: "Modern Roof for Modern Homes",
    category: "Residential",
    caption: "Q-Tile, IBR, and Corrugated sheets tailored for residential builds across Zimbabwe.",
    image: "/images/roofit/modern-home.jpg",
  },
  {
    id: "g-bright",
    title: "Lovely Bright Colours (0.35mm & 0.40mm)",
    category: "Profiles",
    caption: "Popular 0.40mm Green IBR, 0.40mm Red Q-Tile, and 0.35mm Green Q-Tile stock.",
    image: "/images/roofit/bright-colours.jpg",
  },
  {
    id: "g-crafting",
    title: "Crafting Beautiful Roofs, Ensuring Safety",
    category: "Residential",
    caption: "Leak-proof, storm-tested Chromadek roofing that keeps interiors safe and dry.",
    image: "/images/roofit/crafting-roofs.jpg",
  },
  {
    id: "g-durable",
    title: "Durable, Vibrant Sheets",
    category: "Residential",
    caption: "Eye-catching red and blue profiles engineered for lasting vibrancy.",
    image: "/images/roofit/durable-vibrant.jpg",
  },
  {
    id: "g-heritage",
    title: "Your Strong Roof, Your Heritage",
    category: "Residential",
    caption: "Maximum strength Chromadek roofing built for generations.",
    image: "/images/roofit/strong-heritage.jpg",
  },
  {
    id: "g-ultimate",
    title: "Ultimate Protection With Style",
    category: "Residential",
    caption: "Complete roofing packages from sheets to ridges, gutters, and Alucushion.",
    image: "/images/roofit/ultimate-protection.jpg",
  },
  {
    id: "g-rains",
    title: "Beat The Rains — Cover Your Roof",
    category: "Profiles",
    caption: "Heavy-rain ready IBR, Q-Tile, Corrugated, and Galvanized sheets in stock.",
    image: "/images/roofit/beat-the-rains.jpg",
  },
  {
    id: "g-billboard",
    title: "RoofiT Harare Billboard Presence",
    category: "Factory & Pricing",
    caption: "Zimbabwe's trusted name in Chromadek roofing supply.",
    image: "/images/roofit/billboard.jpg",
  },
  {
    id: "g-pricelist",
    title: "Factory Reference Pricelist",
    category: "Factory & Pricing",
    caption: "Transparent per-meter factory rates across IBR, Q-Tile, S-Tile, Ridges, and Valley Gutters.",
    image: "/images/roofit/pricelist.jpg",
  },
];

export const roofitReviews: ReviewItem[] = [
  {
    name: "Tinashe Moyo",
    role: "Residential Homeowner",
    location: "Borrowdale, Harare",
    quote:
      "RoofiT supplied our 0.40mm Charcoal Grey Q-Tile sheets, ridges, and Alucushion in a single afternoon. The colour consistency and cut accuracy made our carpenter's job effortless.",
  },
  {
    name: "Eng. Kudzai Chikwanda",
    role: "Site Project Manager",
    location: "Msasa Industrial Park",
    quote:
      "For warehouse IBR spans we need true gauge thickness and reliable turnaround. Their Charter Road team rolls to exact lengths on time every single project.",
  },
  {
    name: "Rumbidzai Ndlovu",
    role: "Property Developer",
    location: "Ruwa & Goromonzi",
    quote:
      "We switched our cluster homes to RoofiT's Frosted Stone-Coated sheets — buyers immediately notice the matte textured finish and the factory pricing kept our budget right on target.",
  },
];
