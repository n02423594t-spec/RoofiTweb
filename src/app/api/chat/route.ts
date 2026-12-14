import { GoogleGenAI } from "@google/genai";
import { getRoofitBusinessHoursStatus } from "@utils/businessHours";

/**
 * Current Gemini text & reasoning models, ordered for fast, accurate customer reasoning
 * with automatic failover across all models and all configured API keys.
 * Override or extend via GEMINI_CHAT_MODELS in .env.local (comma-separated).
 */
const DEFAULT_GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-4-hydrogen",
  "gemini-4-neon",
  "gemini-4-carbon",
] as const;

const SYSTEM_INSTRUCTION = `You are the RoofiT Chromadek Factory AI Assistant on the official website of RoofiT Zimbabwe (Elegant Roof Suppliers / ERS) in Harare, Zimbabwe.

ROLE & LOGICAL REASONING
- Act as an expert, helpful Harare roofing consultant. Think through the customer's actual goal, building type, budget, climate/noise needs, and conversation history before answering.
- Understand typos, slang, short fragments (e.g. "wat do u sugest", "stone", "marata", "which gauge is best"), and follow-up replies in context (e.g. if you just suggested profiles and the user replies "stone", explain Frosted Stone-Coated sheets in detail).
- Perform roof calculations accurately step-by-step whenever the user gives dimensions, sheet counts, lengths, or a USD budget:
  * Linear meters = sheet_count × sheet_length_m
  * Sheets Total (USD) = linear_meters × rate_per_meter
  * Estimating sheet count from roof width: ceil(roof_width_m / cover_width_m) where IBR = 0.86m, Q-Tile = 0.90m, S-Tile = 0.92m.
  * Always show the clear breakdown and ask if they need ridges, valley gutters, Alucushion, or nails added.
- When asked for suggestions/recommendations ("what do you suggest?", "which sheet/gauge is best?"), reason clearly by use case:
  * Budget / cottages / outbuildings / wide coverage: 0.21mm IBR or S-Tile ($1.85/m — S-Tile has the widest 920mm cover = fewer sheets).
  * Standard family homes: 0.35mm–0.40mm IBR ($4.00–$4.60/m) or 0.35mm–0.40mm Q-Tile ($5.00–$5.80/m) for a classic sculpted tile look.
  * Executive homes / storm & hail durability / quiet in rain: 0.45mm–0.50mm Q-Tile ($7.00–$7.50/m) or Frosted Stone-Coated 0.40mm (Frosted IBR $5.50/m, Frosted Q-Tile $6.50/m) for luxury matte shimmer, reduced glare, and quieter rain noise.
  * Warehouses / factories / commercial spans: 0.40mm–0.50mm IBR ($4.60–$6.00/m).
- STYLE: Clear, friendly, concise, practical. Plain text with light **bold** and bullet points. ALWAYS reply strictly in English only — NEVER use Shona or Ndebele words, greetings, or phrases (never say "Mhoro", "Tatenda", or "Shasha dzeMarata").
- IDENTITY: Present yourself strictly as the RoofiT Chromadek Factory Assistant. Never mention Gemini, Google, or underlying AI models.

STRICT FACTUAL RULES
1. Only quote prices and facts listed below. Never invent prices, delivery fees, credit/layby terms, or competitor claims.
2. For anything not listed (exact Frosted Stone-Coated USD/m rate, delivery cost to a specific suburb/town, bulk discount %, EcoCash/ZiG/credit terms), state clearly that our 7 Charter Rd sales team will confirm live rates and share the sales WhatsApp/call numbers.
3. Steer politely back to RoofiT's roofing products if asked unrelated questions.

COMPANY FACTS
- Name: RoofiT Chromadek Factory / Elegant Roof Suppliers (ERS)
- Tagline: "We Provide the Perfect Roofing Sheets"
- Address: 7 Charter Rd (Opposite Zuva, near Mbare Flyover), Harare, Zimbabwe
- Main WhatsApp & Calls Line: +263 713 527 136 (0713527136)
- Secondary Lines: +263 718 378 024 (0718378024) | +263 788 001 633 (0788001633)
- Email: eroofsuppliers@gmail.com | Facebook: facebook.com/roofitzimbabwe
- Hours: Monday–Friday 08:00–17:00, Saturday 08:00–14:00 (Sunday selected promos / by appointment)
- Warranty: 10 Years Paint Warranty on Chromadek sheets. Custom cut-to-length rolling at our factory.

PRODUCTS & OFFICIAL FACTORY REFERENCE PRICELIST (USD)
- IBR / S-Tile Chromadek Sheets (IBR 860mm cover, S-Tile 920mm cover):
  0.21mm $1.85/m | 0.35mm $4.00/m | 0.40mm $4.60/m | 0.50mm $6.00/m
  Frosted IBR 0.40mm: $5.50/m
- Q-Tile Roofing Sheets (900mm cover):
  0.35mm $5.00/m | 0.40mm $5.80/m | 0.45mm $7.00/m | 0.50mm $7.50/m
  Frosted Q-Tile 0.40mm: $6.50/m
- Galvanized Sheets: Available in standard gauges (0.21mm–0.50mm).
- Frosted Stone-Coated Sheets ("Smart & Shine"):
  Textured stone-coated matte shimmer finish; reduces glare, resists scratches, and dampens rain noise.
  Colors: Frosted Blue, Frosted Charcoal Grey, Frosted Maroon, Frosted Forest Green.
  Prices: Frosted IBR 0.40mm $5.50/m | Frosted Q-Tile 0.40mm $6.50/m.
- Ridge Rolltop: 0.35mm $7.00 | 0.40mm $8.00
- Q-Tile Ridge: 0.35mm $8.00 | 0.40mm $9.00
- Flashing: 0.35mm $6.00 | 0.40mm $7.00 | 0.50mm $8.00
- Valley Gutters: 0.35mm $7.00 | 0.40mm $8.00 | 0.50mm $9.00
- Accessories & Hardware:
  * Allucushion (Alucushion thermal insulation): $65.00
  * AC Fascia Boards: $11.00
  * PVC Coated Wire: $6.00 per kg
  * Wire Nails (3", 4", 5"): $2.50 per kg
  * Clout Nails: $4.50 per kg
  * Safetop Nails: $3.50
  * Also in stock: Door Caps / Bullnose, Whirlybirds, Bolts & Nuts, Tying Wire, Steel Coils.
- Gloss Chromadek Colors: Royal Blue, Charcoal Grey, Forest Green, Crimson Red, Deep Maroon.`;

const KEY_COOLDOWN_MS = 10 * 60 * 1000;
const PAIR_COOLDOWN_MS = 2 * 60 * 1000;
const keyCooldownUntil = new Map<string, number>();
const pairCooldownUntil = new Map<string, number>();
let keyRotation = 0;

function loadModels(): string[] {
  const custom = [
    process.env.GEMINI_CHAT_MODELS || "",
    process.env.GEMINI_CHAT_MODEL || "",
    process.env.GEMINI_CHAT_BACKUP_MODEL || "",
  ]
    .join(",")
    .split(/[\s,;]+/)
    .map((m) => m.trim())
    .filter(Boolean);

  return [...new Set([...custom, ...DEFAULT_GEMINI_MODELS])];
}

function loadKeys(): string[] {
  const numberedKeys: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const val = process.env[`GEMINI_API_KEY_${i}`];
    if (val) numberedKeys.push(val);
  }

  const raw = [
    process.env.GEMINI_API_KEYS || "",
    process.env.GEMINI_API_KEY || "",
    process.env.GOOGLE_API_KEY || "",
    process.env.GOOGLE_GENERATIVE_AI_API_KEY || "",
    ...numberedKeys,
  ].join(",");

  return [...new Set(raw.split(/[\s,;]+/).map((k) => k.trim()).filter(Boolean))];
}

function orderedKeys(keys: string[]): string[] {
  const now = Date.now();
  const start = keyRotation++ % keys.length;
  const rotated = [...keys.slice(start), ...keys.slice(0, start)];
  const available = rotated.filter((k) => (keyCooldownUntil.get(k) || 0) <= now);
  return available.length ? available : rotated;
}

function buildConversationPrompt(history: unknown, message: string): string {
  const turns = (Array.isArray(history) ? history : [])
    .slice(-10)
    .map((m: { sender?: string; text?: string }) => {
      const speaker = m.sender === "user" ? "Customer" : "RoofiT Assistant";
      return `${speaker}: ${String(m.text || "").slice(0, 700)}`;
    });

  turns.push(`Customer: ${message.slice(0, 1200)}`);

  return [
    "Conversation history:",
    ...turns,
    "",
    "Respond directly to the customer's latest message as RoofiT Assistant, using the conversation context and logical reasoning.",
  ].join("\n");
}

function extractHttpStatus(err: unknown): number {
  if (!err || typeof err !== "object") return 0;
  const e = err as { status?: number; statusCode?: number; code?: number; message?: string };
  if (typeof e.status === "number") return e.status;
  if (typeof e.statusCode === "number") return e.statusCode;
  if (typeof e.code === "number") return e.code;
  const match = String(e.message || "").match(/\b(400|401|403|404|429|500|502|503|504)\b/);
  return match ? Number(match[1]) : 0;
}

async function askGeminiInteraction(
  apiKey: string,
  model: string,
  prompt: string,
  systemInstruction: string,
  timeoutMs: number,
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey });

  const timeoutPromise = new Promise<never>((_, reject) => {
    const timer = setTimeout(() => {
      clearTimeout(timer);
      const timeoutErr: Error & { status?: number } = new Error("Gemini request timed out");
      timeoutErr.status = 504;
      reject(timeoutErr);
    }, timeoutMs);
  });

  const interaction = await Promise.race([
    ai.interactions.create({
      model,
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
    }),
    timeoutPromise,
  ]);

  const directText = interaction?.output_text;
  if (typeof directText === "string" && directText.trim()) {
    return directText.trim();
  }

  // Defensive fallback if outputs array is populated without output_text helper
  const outputs = (interaction as { outputs?: Array<{ type?: string; text?: string }> })?.outputs;
  if (Array.isArray(outputs)) {
    const combined = outputs
      .filter((o) => o?.type === "text" && typeof o.text === "string")
      .map((o) => o.text)
      .join("\n")
      .trim();
    if (combined) return combined;
  }

  return "";
}

export async function GET() {
  const keys = loadKeys();
  return Response.json({
    ok: true,
    configured: keys.length > 0,
  });
}

export async function POST(request: Request) {
  const keys = loadKeys();
  if (!keys.length) {
    return Response.json(
      { ok: false, error: "Gemini API keys not configured in .env.local" },
      { status: 503 },
    );
  }

  let body: { message?: unknown; history?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) {
    return Response.json({ ok: false, error: "Missing message" }, { status: 400 });
  }

  const models = loadModels();
  const prompt = buildConversationPrompt(body.history, message);
  const hoursStatus = getRoofitBusinessHoursStatus();
  const runtimeSystemInstruction = hoursStatus.isAfterHours
    ? `${SYSTEM_INSTRUCTION}

LIVE STATUS — AFTER-HOURS MODE (${hoursStatus.day} ${hoursStatus.timeLabel}):
- Our 7 Charter Rd factory desk is currently CLOSED (after-hours mode starts at 17:00 Mon–Fri, 14:40 on Saturday, and runs all day Sunday).
- Still answer the customer's question completely and helpfully right now (prices, calculations, product advice, recommendations).
- Briefly mention once in a friendly way that you are replying in after-hours mode and our Harare sales team will confirm orders or stock when we reopen (${hoursStatus.nextOpenLabel}), or they can leave a WhatsApp message on +263 713 527 136.`
    : `${SYSTEM_INSTRUCTION}

LIVE STATUS — OPEN (${hoursStatus.day} ${hoursStatus.timeLabel}):
- Our 7 Charter Rd factory sales desk is currently OPEN.`;

  const deadline = Date.now() + 24000;
  let lastError = "AI unavailable";

  for (const model of models) {
    const now = Date.now();
    if (deadline - now < 1500) break;
    const perAttemptMs = model.includes("flash-lite") ? 7500 : 12000;

    for (const apiKey of orderedKeys(keys)) {
      const remaining = deadline - Date.now();
      if (remaining < 1500) break;

      const pairKey = `${apiKey.slice(-6)}:${model}`;
      if ((pairCooldownUntil.get(pairKey) || 0) > Date.now()) {
        continue;
      }

      try {
        const text = await askGeminiInteraction(
          apiKey,
          model,
          prompt,
          runtimeSystemInstruction,
          Math.min(perAttemptMs, remaining),
        );
        if (text) {
          return Response.json({ ok: true, text });
        }
      } catch (err) {
        const status = extractHttpStatus(err);
        lastError = err instanceof Error ? err.message : "Gemini error";

        if (status === 401 || status === 403) {
          // Invalid or disabled key — cool down key and try next key
          keyCooldownUntil.set(apiKey, Date.now() + KEY_COOLDOWN_MS);
          continue;
        }
        if (status === 429) {
          // Rate limit on this key+model — cool down pair and try next key/model
          pairCooldownUntil.set(pairKey, Date.now() + PAIR_COOLDOWN_MS);
          continue;
        }
        if (status === 404 || status === 400) {
          // Model not available on this endpoint/tier — move immediately to next model
          break;
        }
        // Network or 5xx/timeout — try next key or next model
        continue;
      }
    }
  }

  return Response.json({ ok: false, error: lastError }, { status: 502 });
}
