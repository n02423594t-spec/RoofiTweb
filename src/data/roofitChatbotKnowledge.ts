import { getRoofitBusinessHoursStatus } from "@utils/businessHours";
import { roofitCompany } from "./roofit";

export interface ChatFlierItem {
  id: string;
  flierTitle: string;
  name: string;
  subtitle: string;
  badge: string;
  startingPrice: string;
  image: string;
  rows: Array<{ spec: string; detail: string; price: string }>;
  waText: string;
}

export interface ChatMapCard {
  resolvedName: string;
  subtitle: string;
  placeUrl: string;
  directionsUrl: string;
  embedUrl: string;
}

export interface ChatContext {
  lastTopic?: string;
  lastProfile?: string;
  lastGauge?: string;
}

export interface ChatResponse {
  text: string;
  fliers?: ChatFlierItem[];
  mapCard?: ChatMapCard | null;
  waText?: string | null;
  isFallback?: boolean;
  nextContext?: ChatContext;
}

export const ROOFIT_FLIERS: Record<string, ChatFlierItem> = {
  ibr: {
    id: "ibr",
    flierTitle: "IBR CHROMADEK SHEETS (860MM COVER)",
    name: "IBR Chromadek Roofing Sheets",
    subtitle: "860mm cover • Cut to your exact length • 10-Year Paint Warranty",
    badge: "FACTORY RATE",
    startingPrice: "From $1.85/m",
    image: "/images/roofit/all-gauges-colors.jpg",
    rows: [
      { spec: "0.21mm IBR × 860mm", detail: "Economy Chromadek", price: "$1.85 / m" },
      { spec: "0.35mm IBR × 860mm", detail: "Strong Domestic", price: "$4.00 / m" },
      { spec: "0.40mm IBR × 860mm", detail: "Heavy-Duty Residential", price: "$4.60 / m" },
      { spec: "0.50mm IBR × 860mm", detail: "Industrial / Commercial", price: "$6.00 / m" },
      { spec: "0.40mm Frosted IBR", detail: "Smart & Shine Stone-Coated", price: "$5.50 / m" },
    ],
    waText: "Hello RoofiT Chromadek Factory, I would like to order IBR Chromadek sheets (860mm).",
  },
  qtile: {
    id: "qtile",
    flierTitle: "Q-TILE ROOFING SHEETS (900MM COVER)",
    name: "Q-Tile Executive Roofing Sheets",
    subtitle: "900mm cover • Sculpted tile finish • 10-Year Paint Warranty",
    badge: "EXECUTIVE FINISH",
    startingPrice: "From $5.00/m",
    image: "/images/roofit/modern-home.jpg",
    rows: [
      { spec: "0.35mm Q-Tile × 900mm", detail: "Reinforced Residential", price: "$5.00 / m" },
      { spec: "0.40mm Q-Tile × 900mm", detail: "Executive Heavy Duty", price: "$5.80 / m" },
      { spec: "0.45mm Q-Tile × 900mm", detail: "Superior Estate Spec", price: "$7.00 / m" },
      { spec: "0.50mm Q-Tile × 900mm", detail: "Premium Estate Spec", price: "$7.50 / m" },
      { spec: "0.40mm Frosted Q-Tile", detail: "Smart & Shine Stone-Coated", price: "$6.50 / m" },
    ],
    waText: "Hello RoofiT Chromadek Factory, I would like to order Q-Tile roofing sheets (900mm).",
  },
  stile: {
    id: "stile",
    flierTitle: "S-TILE & CORRUGATED SHEETS (920MM COVER)",
    name: "S-Tile & Corrugated Sheets",
    subtitle: "920mm wide cover • Chromadek & Galvanized options",
    badge: "WIDE COVERAGE",
    startingPrice: "From $1.85/m",
    image: "/images/roofit/built-to-protect.jpg",
    rows: [
      { spec: "0.21mm S-Tile × 920mm", detail: "Economy Coverage", price: "$1.85 / m" },
      { spec: "0.35mm S-Tile × 920mm", detail: "Strong Domestic", price: "$4.00 / m" },
      { spec: "0.40mm S-Tile × 920mm", detail: "Heavy Duty", price: "$4.60 / m" },
      { spec: "0.50mm S-Tile × 920mm", detail: "Maximum Strength", price: "$6.00 / m" },
    ],
    waText: "Hello RoofiT Chromadek Factory, I would like a quote for S-Tile / Corrugated sheets.",
  },
  frosted: {
    id: "frosted",
    flierTitle: "FROSTED STONE-COATED SHEETS — SMART & SHINE",
    name: "Frosted Stone-Coated Range (0.40mm)",
    subtitle: "Textured matte shimmer • Blue, Charcoal Grey, Maroon & Green",
    badge: "NEW ON MARKET",
    startingPrice: "From $5.50/m",
    image: "/images/roofit/frosted-overview.jpg",
    rows: [
      { spec: "Frosted IBR (0.40mm)", detail: "860mm cover • All Frosted colors", price: "$5.50 / m" },
      { spec: "Frosted Q-Tile (0.40mm)", detail: "900mm cover • All Frosted colors", price: "$6.50 / m" },
      { spec: "Colors Available", detail: "Frosted Blue, Charcoal, Maroon, Green", price: "In Stock" },
    ],
    waText: "Hello RoofiT Chromadek Factory, I would like to order Frosted Stone-Coated sheets (0.40mm).",
  },
  gutters: {
    id: "gutters",
    flierTitle: "RIDGES, FLASHINGS & VALLEY GUTTERS",
    name: "Color-Matched Ridges, Flashings & Gutters",
    subtitle: "Matched to your exact sheet gauge & color • Bent to order",
    badge: "COLOR-MATCHED",
    startingPrice: "From $6.00",
    image: "/images/roofit/bright-colours.jpg",
    rows: [
      { spec: "Ridge Rolltop (0.35mm / 0.40mm)", detail: "IBR & S-Tile apex", price: "$7 / $8" },
      { spec: "Q-Tile Ridge (0.35mm / 0.40mm)", detail: "Executive Q-Tile apex", price: "$8 / $9" },
      { spec: "Flashing (0.35 / 0.40 / 0.50mm)", detail: "Side & apron flashings", price: "$6 / $7 / $8" },
      { spec: "Valley Gutters (0.35 / 0.40 / 0.50mm)", detail: "Heavy storm drainage", price: "$7 / $8 / $9" },
    ],
    waText: "Hello RoofiT Chromadek Factory, I would like to order ridges, flashings, and valley gutters.",
  },
  pricelist: {
    id: "pricelist",
    flierTitle: "ROOFIT OFFICIAL FACTORY PRICELIST (USD)",
    name: "Complete 2026 Factory Pricelist",
    subtitle: "IBR, Q-Tile, S-Tile, Frosted, Ridges, Gutters, Nails & Accessories",
    badge: "UPDATED PRICES",
    startingPrice: "From $1.85/m",
    image: "/images/roofit/pricelist.jpg",
    rows: [
      { spec: "IBR / S-Tile (0.21–0.50mm)", detail: "Frosted IBR 0.40mm $5.50/m", price: "$1.85 – $6.00 / m" },
      { spec: "Q-Tile (0.35–0.50mm)", detail: "Frosted Q-Tile 0.40mm $6.50/m", price: "$5.00 – $7.50 / m" },
      { spec: "Ridge Rolltop / Q-Tile Ridge", detail: "0.35mm & 0.40mm", price: "$7 – $9" },
      { spec: "Flashing / Valley Gutters", detail: "0.35mm, 0.40mm, 0.50mm", price: "$6 – $9" },
      { spec: "Allucushion / AC Fascia", detail: "PVC Wire $6/kg", price: "$65 / $11" },
      { spec: "Wire / Safetop / Clout Nails", detail: "3\"/4\"/5\" Wire, Safetop, Clout", price: "$2.50 / $3.50 / $4.50" },
    ],
    waText: "Hello RoofiT Chromadek Factory, please confirm your latest factory pricelist.",
  },
};

export const ROOFIT_MAP_CARD: ChatMapCard = {
  resolvedName: "RoofiT Chromadek Factory — 7 Charter Rd, Harare",
  subtitle: "Opposite Zuva Service Station, near Mbare Flyover",
  placeUrl: "https://www.google.com/maps/search/?api=1&query=7+Charter+Road+Harare+Zimbabwe",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=7+Charter+Road+Harare+Zimbabwe",
  embedUrl:
    "https://www.google.com/maps?q=7+Charter+Road,+Harare,+Zimbabwe&output=embed",
};

const GAUGE_RATES: Record<"ibr" | "qtile" | "stile", Record<string, number>> = {
  ibr: { "0.21": 1.85, "0.35": 4.0, "0.40": 4.6, "0.50": 6.0 },
  qtile: { "0.35": 5.0, "0.40": 5.8, "0.45": 7.0, "0.50": 7.5 },
  stile: { "0.21": 1.85, "0.35": 4.0, "0.40": 4.6, "0.50": 6.0 },
};

function normalizeGauge(raw: string): string | null {
  const num = parseFloat(raw);
  if (Math.abs(num - 0.21) < 0.01) return "0.21";
  if (Math.abs(num - 0.35) < 0.01) return "0.35";
  if (Math.abs(num - 0.4) < 0.01) return "0.40";
  if (Math.abs(num - 0.45) < 0.01) return "0.45";
  if (Math.abs(num - 0.5) < 0.01) return "0.50";
  return null;
}

export const INITIAL_ROOFIT_WELCOME = {
  id: "welcome",
  sender: "bot" as const,
  text: [
    `👋 **Hello! I’m the RoofiT Chromadek Factory Assistant.**`,
    ``,
    `Welcome to **RoofiT (Elegant Roof Suppliers)** at **7 Charter Rd, Harare** — *We Provide the Perfect Roofing Sheets*.`,
    ``,
    `Ask me for instant prices on **IBR**, **Q-Tile**, **S-Tile**, **Frosted Stone-Coated sheets**, **ridges & valley gutters**, **Alucushion & nails**, or type your measurements *(e.g. "30 sheets 4m 0.40mm Q-Tile")* for an instant estimate!`,
  ].join("\n"),
};

export const ROOFIT_QUICK_CHIPS = [
  "IBR Prices",
  "Q-Tile Prices",
  "Frosted Sheets",
  "Ridges & Gutters",
  "Alucushion & Nails",
  "7 Charter Rd Location",
];

export function processRoofitQuery(rawInput: string, context: ChatContext = {}): ChatResponse {
  const input = rawInput.trim();
  const lower = input.toLowerCase();

  // 0. Pure Greetings (English, Shona & Ndebele)
  const isGreeting =
    /^(hi|hie|hey|hello|good morning|good afternoon|good evening|morning|afternoon|evening|mhoro|mhoroi|makadii|makadini|ndeipi|heita|greetings|salibonani|linjani|kunjani|uri\s*bho|muri\s*bho|how\s*are\s*you|how\s*r\s*u|what'?s\s*up|sup)[!.,?\s]*$/i.test(
      lower,
    );
  if (isGreeting) {
    const status = getRoofitBusinessHoursStatus();
    const afterHoursPrefix = status.isAfterHours
      ? `Our 7 Charter Rd factory desk is currently in **after-hours mode** (we reopen ${status.nextOpenLabel}), but I can still help you right now!\n\n`
      : "";
    return {
      text: `${afterHoursPrefix}Hello! Welcome to **RoofiT Chromadek Factory** in Harare. How can I help you today — would you like **IBR**, **Q-Tile**, **Frosted Stone-Coated**, or **Ridges & Gutters** pricing?`,
      nextContext: context,
    };
  }

  // 0.1 Self-Introduction
  const introMatch = input.match(
    /^(?:(?:hi|hie|hey|hello|good\s+(?:morning|afternoon|evening)|mhoro|mhoroi|makadii)\b[,!.\s]*)?(?:my\s+name\s+is|i\s+am|i'm|im|this\s+is)\s+([a-z][a-z.'\s-]{1,28})[!.,?\s]*$/i,
  );
  if (
    introMatch &&
    !/\b(?:ibr|q-?tile|s-?tile|frosted|sheet|sheets|roof|price|quote|gutter|ridge|nail|alucushion|coil|gauge|color|colour)\b/i.test(
      lower,
    )
  ) {
    const personName = introMatch[1]
      .trim()
      .replace(/\s+/g, " ")
      .replace(/\b[a-z]/g, (c) => c.toUpperCase());
    return {
      text: `Hello **${personName}**! Welcome to **RoofiT Chromadek Factory** in Harare. Tell me which roofing sheets, gauge, or accessories you need and I will give you an instant factory estimate.`,
      nextContext: context,
    };
  }

  // 0.2 Thank you / Closing
  if (
    /^(thanks|thank you|thank u|tatenda|mazvita|siyabonga|ok|okay|sharp|cool|noted|great)[!.,?\s]*$/i.test(
      lower,
    )
  ) {
    return {
      text: `You're most welcome! Let me know anytime if you need another roofing quote, gauge comparison, or want to send your order to our **7 Charter Rd** sales desk.`,
      nextContext: context,
    };
  }

  // 1. Smart Instant Measurement Calculation (e.g. "30 sheets 4.5m 0.40mm Q-Tile" or "100m 0.35mm IBR")
  const gaugeMatch = lower.match(/\b(0\.(?:21|35|40|4|45|50|5))\s*(?:mm)?\b/);
  const gaugeKey = gaugeMatch ? normalizeGauge(gaugeMatch[1]) : null;
  const sheetsLenMatch =
    lower.match(/\b(\d{1,4})\s*(?:sheets?|pcs?|pieces?)\s*(?:x|×|of|at|by)?\s*(\d+(?:\.\d+)?)\s*(?:m|meter|meters|metre|metres)\b/i) ||
    lower.match(/\b(\d{1,4})\s*(?:x|×)\s*(\d+(?:\.\d+)?)\s*(?:m|meter|meters|metre|metres)\b/i);
  const totalMetersMatch = lower.match(/\b(\d+(?:\.\d+)?)\s*(?:m|meter|meters|metre|metres)\b/i);

  const detectedProfile: "ibr" | "qtile" | "stile" | null = /\bq[\s-]?tiles?\b/i.test(lower)
    ? "qtile"
    : /\bs[\s-]?tiles?\b|\bcorrugated\b/i.test(lower)
      ? "stile"
      : /\bibr\b/i.test(lower)
        ? "ibr"
        : null;

  if (sheetsLenMatch || (totalMetersMatch && (detectedProfile || gaugeKey))) {
    const profileKey = detectedProfile || (context.lastProfile as "ibr" | "qtile" | "stile") || "ibr";
    const preferredGauge = gaugeKey || context.lastGauge || "0.35";
    const chosenGauge = GAUGE_RATES[profileKey][preferredGauge] ? preferredGauge : "0.35";
    const rate = GAUGE_RATES[profileKey][chosenGauge];
    const profileLabel =
      profileKey === "qtile"
        ? "Q-Tile Roofing Sheets (900mm)"
        : profileKey === "stile"
          ? "S-Tile / Corrugated Sheets (920mm)"
          : "IBR Chromadek Sheets (860mm)";

    let totalMeters = 0;
    let qtySummary = "";
    if (sheetsLenMatch) {
      const count = parseInt(sheetsLenMatch[1], 10);
      const len = parseFloat(sheetsLenMatch[2]);
      totalMeters = Number((count * len).toFixed(1));
      qtySummary = `${count} sheets × ${len}m = **${totalMeters} linear meters**`;
    } else if (totalMetersMatch) {
      totalMeters = parseFloat(totalMetersMatch[1]);
      qtySummary = `**${totalMeters} linear meters**`;
    }

    if (totalMeters > 0) {
      const totalUsd = totalMeters * rate;
      return {
        text: [
          `🧮 **Instant RoofiT Factory Estimate**`,
          `• **Profile:** ${profileLabel}`,
          `• **Gauge:** **${chosenGauge}mm** at **$${rate.toFixed(2)}/m**`,
          `• **Quantity:** ${qtySummary}`,
          `• **Estimated Sheets Total:** **$${totalUsd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD**`,
          ``,
          `*Includes our **10-Year Paint Warranty** and custom cut-to-length rolling at 7 Charter Rd. Need color-matched ridges ($5–$9), valley gutters, Alucushion, or Safetop nails added?*`,
        ].join("\n"),
        fliers: [ROOFIT_FLIERS[profileKey]],
        waText: `Hello RoofiT Chromadek Factory, please confirm my quote for ${profileLabel}, ${chosenGauge}mm (${totalMeters}m total, est. $${totalUsd.toFixed(2)} USD).`,
        nextContext: { lastTopic: "estimate", lastProfile: profileKey, lastGauge: chosenGauge },
      };
    }
  }

  // 2. Speak to human / Order / Sales lines
  if (
    /\b(?:speak|talk)\s+(?:to|with)\b/i.test(lower) ||
    /\b(?:human|live\s+agent|sales\s*(?:person|rep|agent|team)|order\s+now|buy|purchase)\b/i.test(lower)
  ) {
    return {
      text: [
        `📞 **Connect Directly with RoofiT Sales & Dispatch**`,
        `Our Harare Charter Road sales desk is ready to cut and load your order:`,
        `• **Main WhatsApp & Calls:** **${roofitCompany.phones[0].display}**`,
        `• **Secondary Lines:** **${roofitCompany.phones[1].display}** | **${roofitCompany.phones[2].display}**`,
        `• **Email:** ${roofitCompany.email}`,
        `• **Factory Address:** ${roofitCompany.address}`,
        `• **Hours:** Mon–Fri 8:00–17:00 | Sat 8:00–14:00`,
      ].join("\n"),
      waText: `Hello RoofiT Chromadek Factory, I would like to speak with sales about an order.`,
      nextContext: context,
    };
  }

  // 3. Location / Directions / Hours / Contact
  if (
    /\b(?:where|location|address|directions?|map|charter|mbare|zuva|branch|hours?|open|opening|saturday|sunday|contact|phone|number|email|facebook)\b/i.test(
      lower,
    )
  ) {
    return {
      text: [
        `📍 **RoofiT Chromadek Factory — Harare Branch**`,
        `• **Address:** **7 Charter Rd (Opposite Zuva, near Mbare Flyover), Harare, Zimbabwe**`,
        `• **Main WhatsApp & Calls:** **+263 713 527 136** (0713527136)`,
        `• **Secondary Lines:** **+263 718 378 024** (0718378024) | **+263 788 001 633** (0788001633)`,
        `• **Email:** ${roofitCompany.email}`,
        `• **Facebook:** facebook.com/roofitzimbabwe`,
        `• **Hours:** Mon–Fri **08:00 – 17:00** | Saturday **08:00 – 14:00** *(Sunday selected promos / by appointment)*`,
      ].join("\n"),
      mapCard: ROOFIT_MAP_CARD,
      waText: `Hello RoofiT Chromadek Factory, please share directions or assist with my visit to 7 Charter Rd.`,
      nextContext: { ...context, lastTopic: "location" },
    };
  }

  // 4. Frosted Stone-Coated Sheets (also catches "stone", "frosted", "smart & shine", "matte")
  if (/\b(?:frosted|stone(?:[\s-]?coated)?|smart\s*&?\s*shine|matte|textured)\b/i.test(lower)) {
    return {
      text: [
        `✨ **RoofiT Frosted Stone-Coated Sheets (0.40mm)**`,
        `Our signature textured stone-coated range delivers luxury matte sparkle, reduces glare, dampens heavy rain noise, and resists scratches.`,
        ``,
        `**Factory Prices (0.40mm):**`,
        `• **Frosted IBR (0.40mm):** **$5.50/m**`,
        `• **Frosted Q-Tile (0.40mm):** **$6.50/m**`,
        `• **Colors:** Frosted Blue, Frosted Charcoal Grey, Frosted Maroon & Frosted Green`,
        ``,
        `*Custom cut-to-length at 7 Charter Rd. Tap below to inspect the Frosted Flier or order on WhatsApp!*`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.frosted],
      waText: `Hello RoofiT Chromadek Factory, I would like to order Frosted Stone-Coated sheets (0.40mm).`,
      nextContext: { ...context, lastTopic: "frosted" },
    };
  }

  // 5. Q-Tile Sheets
  if (/\bq[\s-]?tiles?\b/i.test(lower)) {
    return {
      text: [
        `🏠 **Q-Tile Chromadek Roofing Sheets (900mm Cover)**`,
        `Classic sculpted tile appearance with lightweight, storm-proof steel and a **10-Year Paint Warranty**.`,
        ``,
        `**Factory Rates (per meter):**`,
        `• **0.35mm:** **$5.00/m** | **0.40mm:** **$5.80/m**`,
        `• **0.45mm:** **$7.00/m** | **0.50mm:** **$7.50/m**`,
        `• **Frosted Q-Tile (0.40mm):** **$6.50/m**`,
        ``,
        `Type your sheet count & length *(e.g. "28 sheets 4.5m 0.40mm Q-Tile")* for an instant total!`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.qtile],
      waText: `Hello RoofiT Chromadek Factory, I would like a quote for Q-Tile roofing sheets.`,
      nextContext: { ...context, lastTopic: "qtile", lastProfile: "qtile" },
    };
  }

  // 6. IBR Chromadek Sheets
  if (/\bibr\b/i.test(lower)) {
    return {
      text: [
        `🏭 **IBR Chromadek Roofing Sheets (860mm Cover)**`,
        `High-strength Inverted Box Rib sheets for residential homes, warehouses, and industrial roofs — backed by a **10-Year Paint Warranty**.`,
        ``,
        `**Factory Rates (per meter):**`,
        `• **0.21mm:** **$1.85/m** | **0.35mm:** **$4.00/m**`,
        `• **0.40mm:** **$4.60/m** | **0.50mm:** **$6.00/m**`,
        `• **Frosted IBR (0.40mm):** **$5.50/m**`,
        ``,
        `Type your sheet count & length *(e.g. "30 sheets 4m 0.35mm IBR")* for an instant total!`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.ibr],
      waText: `Hello RoofiT Chromadek Factory, I would like a quote for IBR Chromadek sheets.`,
      nextContext: { ...context, lastTopic: "ibr", lastProfile: "ibr" },
    };
  }

  // 7. S-Tile / Corrugated / Galvanized
  if (/\b(?:s[\s-]?tiles?|corrugated|galvanized|galvanised)\b/i.test(lower)) {
    return {
      text: [
        `🛡️ **S-Tile, Corrugated & Galvanized Sheets (920mm Cover)**`,
        `Wide 920mm coverage for cost-effective strength in both pre-painted Chromadek and Galvanized finishes.`,
        ``,
        `**Factory Rates (per meter):**`,
        `• **0.21mm:** **$1.85/m** | **0.35mm:** **$4.00/m**`,
        `• **0.40mm:** **$4.60/m** | **0.50mm:** **$6.00/m**`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.stile],
      waText: `Hello RoofiT Chromadek Factory, I would like a quote for S-Tile / Corrugated / Galvanized sheets.`,
      nextContext: { ...context, lastTopic: "stile", lastProfile: "stile" },
    };
  }

  // 8. Ridges, Valley Gutters, Flashings
  if (/\b(?:ridge|ridges|rolltop|gutter|gutters|valley|flashing|door\s*caps?)\b/i.test(lower)) {
    return {
      text: [
        `🌧️ **Ridges, Flashings & Valley Gutters**`,
        `Precision-folded and color-matched to your exact roofing sheets:`,
        `• **Ridge Rolltop:** **0.35mm $7** | **0.40mm $8**`,
        `• **Q-Tile Ridge:** **0.35mm $8** | **0.40mm $9**`,
        `• **Flashing:** **0.35mm $6** | **0.40mm $7** | **0.50mm $8**`,
        `• **Valley Gutters:** **0.35mm $7** | **0.40mm $8** | **0.50mm $9**`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.gutters],
      waText: `Hello RoofiT Chromadek Factory, I need pricing for ridges, valley gutters, and flashings.`,
      nextContext: { ...context, lastTopic: "gutters" },
    };
  }

  // 9. Alucushion, Nails, Fascia & PVC Wire
  if (/\b(?:alucushion|allucusion|allucushion|insulation|nails?|safetop|clout|wire\s*nail|pvc|fascia|u[\s-]?nail|coils?|accessories|hardware)\b/i.test(lower)) {
    return {
      text: [
        `🧰 **Allucushion, Nails, AC Fascia & PVC Coated Wire**`,
        `Complete your entire roof in one stop at **7 Charter Rd, Harare**:`,
        `• **Allucushion Insulation:** **$65.00**`,
        `• **AC Fascia Boards:** **$11.00**`,
        `• **PVC Coated Wire:** **$6.00 / kg**`,
        `• **Wire Nails (3", 4", 5"):** **$2.50 / kg**`,
        `• **Safetop Nails:** **$3.50**`,
        `• **Clout Nails:** **$4.50 / kg**`,
      ].join("\n"),
      waText: `Hello RoofiT Chromadek Factory, please quote me on Allucushion, AC Fascia, PVC Wire, and roofing nails.`,
      nextContext: { ...context, lastTopic: "accessories" },
    };
  }

  // 10. Colors & Warranty
  if (/\b(?:colou?rs?|blue|charcoal|grey|gray|green|red|maroon|warranty|guarantee|fade|paint)\b/i.test(lower)) {
    return {
      text: [
        `🎨 **RoofiT Colors & 10-Year Paint Warranty**`,
        `All our Chromadek sheets carry a **10-Year Paint Warranty** against peeling and premature fading.`,
        ``,
        `• **Chromadek Gloss Colors:** Royal Blue, Charcoal Grey, Forest Green, Crimson Red, Deep Maroon`,
        `• **Frosted Stone-Coated (0.40mm):** Frosted Blue, Frosted Charcoal Grey, Frosted Maroon, Frosted Green ($5.50/m IBR · $6.50/m Q-Tile)`,
        `• **Galvanized Finish:** Classic zinc-coated steel`,
        `• **Gauges in Stock:** 0.21mm, 0.35mm, 0.40mm, 0.45mm (Q-Tile), and 0.50mm`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.ibr],
      nextContext: { ...context, lastTopic: "colors" },
    };
  }

  // 11. General Pricelist / Prices / Quotes
  if (/\b(?:price|prices|pricelist|cost|how\s+much|quote|quotation|rates?|marata|sheets?)\b/i.test(lower)) {
    return {
      text: [
        `💰 **RoofiT Factory Pricelist (USD)**`,
        `• **IBR / S-Tile:** **0.21mm $1.85/m** | **0.35mm $4.00/m** | **0.40mm $4.60/m** | **0.50mm $6.00/m** | **Frosted IBR 0.40mm $5.50/m**`,
        `• **Q-Tile:** **0.35mm $5.00/m** | **0.40mm $5.80/m** | **0.45mm $7.00/m** | **0.50mm $7.50/m** | **Frosted 0.40mm $6.50/m**`,
        `• **Ridge Rolltop:** **$7** (0.35mm) | **$8** (0.40mm) • **Q-Tile Ridge:** **$8** (0.35mm) | **$9** (0.40mm)`,
        `• **Flashing:** **$6 / $7 / $8** (0.35–0.50mm) • **Valley Gutters:** **$7 / $8 / $9** (0.35–0.50mm)`,
        `• **Accessories:** **Allucushion $65** | **AC Fascia $11** | **PVC Wire $6/kg** | **Wire Nails $2.50/kg** | **Safetop $3.50** | **Clout $4.50/kg**`,
        ``,
        `Tip: Type your roof measurements *(e.g. "24 sheets 4.2m 0.40mm IBR")* and I'll calculate your exact total right here!`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.pricelist],
      waText: `Hello RoofiT Chromadek Factory, please send me your latest pricelist and confirm stock.`,
      nextContext: { ...context, lastTopic: "pricelist" },
    };
  }

  // 11.5 Recommendations / "What do you suggest?" / Comparisons / Gauge advice
  if (
    /\b(?:suggest|sugest|sugestion|recommend|recomend|advise|advice|best|better|compare|comparison|which\s+(?:one|sheet|profile|gauge|thickness|roof)|help\s+me\s+choose|what\s+should\s+i|wat\s+do\s+u|what\s+do\s+you)\b/i.test(
      lower,
    )
  ) {
    return {
      text: [
        `💡 **RoofiT Expert Recommendation — Choosing the Right Roof**`,
        `Here is what we suggest based on your project & budget:`,
        ``,
        `• **Best for Executive / Modern Homes:** **Q-Tile (0.40mm–0.50mm, $5.80–$7.50/m)** or **Frosted Stone-Coated 0.40mm (IBR $5.50/m, Q-Tile $6.50/m)** — luxury finish, lower glare, and quieter in heavy rain.`,
        `• **Best All-Round Family Home Value:** **0.35mm–0.40mm IBR ($4.00–$4.60/m)** or **0.35mm Q-Tile ($5.00/m)** — strong, storm-proof, with our **10-Year Paint Warranty**.`,
        `• **Best Budget / Wide Coverage:** **0.21mm IBR or S-Tile ($1.85/m)** — S-Tile's **920mm cover** means fewer sheets needed.`,
        `• **Best for Warehouses & Industrial:** **0.40mm–0.50mm IBR ($4.60–$6.00/m)** for heavy-duty spans.`,
        ``,
        `Tell me your **building type** (e.g. 3-bed house, cottage, warehouse) or **roof dimensions**, and I will recommend the exact gauge, profile, and estimated USD cost!`,
      ].join("\n"),
      fliers: [ROOFIT_FLIERS.qtile, ROOFIT_FLIERS.frosted],
      waText: `Hello RoofiT Chromadek Factory, please help me choose the best roofing sheets and gauge for my project.`,
      nextContext: { ...context, lastTopic: "recommendation" },
    };
  }

  // 12. Delivery / Payment / Credit / Unlisted Policies (honest handoff like Powerhaven)
  if (/\b(?:deliver|delivery|transport|truck|credit|installment|layby|lay-by|ecocash|innbucks|zig|zwg|discount|deposit|bulk)\b/i.test(lower)) {
    return {
      text: [
        `🚚 **Delivery, Bulk Discounts & Payment Confirmation**`,
        `Our published factory rates are in **USD**. Delivery arrangements, bulk contractor discounts, and payment methods are confirmed directly by our **7 Charter Rd** sales desk depending on your order size and location.`,
        ``,
        `• **Main WhatsApp & Calls:** **+263 713 527 136** (0713527136)`,
        `• **Secondary Lines:** **+263 718 378 024** (0718378024) | **+263 788 001 633** (0788001633)`,
      ].join("\n"),
      waText: `Hello RoofiT Chromadek Factory, I would like to confirm delivery / payment options for: "${input}"`,
      nextContext: context,
    };
  }

  // Fallback (triggers optional Gemini AI route if configured, or returns this helpful reply)
  return {
    text: `Could you clarify what you need for your roof? I can give you instant factory prices on **IBR**, **Q-Tile**, **S-Tile**, **Frosted Stone-Coated sheets**, **ridges & valley gutters**, **Alucushion & nails**, calculate your sheet total from measurements, or share directions to **7 Charter Rd, Harare**.`,
    isFallback: true,
    waText: `Hello RoofiT Chromadek Factory, I have a question: "${input}"`,
    nextContext: context,
  };
}
