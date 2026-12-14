"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { motionEase } from "@animations";
import { roofitCompany } from "@data/roofit";
import {
  INITIAL_ROOFIT_WELCOME,
  ROOFIT_QUICK_CHIPS,
  processRoofitQuery,
  type ChatContext,
  type ChatFlierItem,
  type ChatMapCard,
} from "@data/roofitChatbotKnowledge";
import { getRoofitBusinessHoursStatus } from "@utils/businessHours";
import { cn } from "@utils/cn";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  isLoading?: boolean;
  fliers?: ChatFlierItem[];
  mapCard?: ChatMapCard | null;
  waText?: string | null;
}

function renderFormattedText(text: string) {
  return text.split("\n").map((line, i) => {
    if (line.trim() === "---") {
      return <hr className="my-2 border-dashed border-border" key={i} />;
    }
    if (line.trim() === "") {
      return <div className="h-1.5" key={i} />;
    }
    const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return (
      <p className="mb-1 last:mb-0" key={i}>
        {parts.map((part, idx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={idx}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return <em key={idx}>{part.slice(1, -1)}</em>;
          }
          return part;
        })}
      </p>
    );
  });
}

export function RoofiTChatbot() {
  const reduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ROOFIT_WELCOME]);
  const [chatContext, setChatContext] = useState<ChatContext>({});
  const [input, setInput] = useState("");
  const [aiReady, setAiReady] = useState<boolean | null>(null);
  const [afterHours, setAfterHours] = useState<boolean>(false);
  const [activeFlier, setActiveFlier] = useState<ChatFlierItem | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncHours = () => {
      setAfterHours(getRoofitBusinessHoursStatus().isAfterHours);
    };
    syncHours();
    const id = window.setInterval(syncHours, 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/chat")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.configured === "boolean") {
          setAiReady(data.configured);
        }
      })
      .catch(() => {
        if (active) setAiReady(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onMenuState = (e: Event) => {
      const custom = e as CustomEvent<{ open: boolean }>;
      setMenuOpen(Boolean(custom.detail?.open));
    };
    window.addEventListener("roofit-mobile-menu", onMenuState);
    return () => window.removeEventListener("roofit-mobile-menu", onMenuState);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendQuery = async (queryText: string, options?: { fromChip?: boolean }) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: "user", text: trimmed };
    const response = processRoofitQuery(trimmed, chatContext);

    const isPureSocial =
      /^(hi|hie|hey|hello|mhoro|mhoroi|makadii|salibonani|thanks|thank you|tatenda|mazvita|siyabonga|ok|okay)[!.,?\s]*$/i.test(
        trimmed,
      );

    // Use Gemini logical reasoning whenever AI keys are configured (except instant quick-chips & pure 1-word greetings),
    // or whenever the local engine hits a fallback.
    const shouldCallGemini =
      !options?.fromChip && !isPureSocial && (aiReady !== false || Boolean(response.isFallback));

    if (shouldCallGemini) {
      const loadingId = `b-ai-${Date.now()}`;
      const history = messages
        .filter((m) => !m.isLoading && m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ sender: m.sender, text: m.text }));

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: loadingId, sender: "bot", text: "🤔 Thinking through your RoofiT request...", isLoading: true },
      ]);
      setInput("");

      let aiText: string | null = null;
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 19000);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, history }),
          signal: controller.signal,
        });
        const ct = res.headers.get("content-type") || "";
        if (res.ok && ct.includes("application/json")) {
          const data = await res.json();
          if (data?.ok && data.text) {
            aiText = data.text;
            setAiReady(true);
          }
        } else if (res.status === 503) {
          setAiReady(false);
        }
      } catch {
        // gracefully fall back to local RoofiT response
      } finally {
        window.clearTimeout(timer);
      }

      if (response.nextContext) setChatContext(response.nextContext);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingId
            ? {
                id: `b-${Date.now() + 1}`,
                sender: "bot",
                text: aiText || response.text,
                fliers: response.fliers || [],
                mapCard: response.mapCard || null,
                waText: response.waText || null,
              }
            : m,
        ),
      );
      return;
    }

    if (response.nextContext) setChatContext(response.nextContext);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: response.text,
      fliers: response.fliers || [],
      mapCard: response.mapCard || null,
      waText: response.waText || null,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleReset = () => {
    setMessages([INITIAL_ROOFIT_WELCOME]);
    setChatContext({});
  };

  if (menuOpen) return null;

  return (
    <>
      {/* Floating Chat Launcher (Powerhaven style: pill prompt + circular FAB) */}
      <div
        className={cn(
          "fixed bottom-[calc(var(--mobile-bottom-action-bar-height)+0.75rem)] right-3 z-[70] flex items-center gap-2.5 md:bottom-6 md:right-6",
          isOpen && "max-md:hidden",
        )}
      >
        {!isOpen ? (
          <button
            aria-label="Open RoofiT Chromadek Assistant"
            className="hidden items-center gap-2 rounded-full border border-white/15 bg-charcoal/95 px-4 py-2.5 text-xs font-black tracking-wide text-white shadow-[0_12px_28px_rgba(13,22,38,0.34)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-accent sm:inline-flex"
            onClick={() => setIsOpen(true)}
            type="button"
          >
            <span className="sp-pulse size-2.5 rounded-full bg-[var(--emerald)]" />
            <span>Chat with Us</span>
          </button>
        ) : null}

        <button
          aria-label={isOpen ? "Close RoofiT Assistant" : "Open RoofiT Assistant"}
          className={cn(
            "grid size-14 place-items-center rounded-full border-2 border-white/25 bg-[linear-gradient(135deg,#0b4da2_0%,#073575_100%)] text-white shadow-[0_14px_32px_rgba(11,77,162,0.45)] transition hover:scale-105 active:scale-95 sm:size-[60px]",
            isOpen && "bg-charcoal",
          )}
          onClick={() => setIsOpen((v) => !v)}
          type="button"
        >
          {isOpen ? <X size={24} strokeWidth={2.5} /> : <MessageCircle size={26} strokeWidth={2.2} />}
        </button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            animate={{ opacity: 1, y: 0, scale: 1 }}
            aria-label="RoofiT Virtual Assistant"
            className="fixed inset-x-3 bottom-[calc(var(--mobile-bottom-action-bar-height)+0.75rem)] z-[75] flex h-[min(74dvh,560px)] w-auto flex-col overflow-hidden rounded-[1.15rem] border border-border bg-white shadow-[0_24px_60px_rgba(13,22,38,0.3)] md:inset-x-auto md:bottom-24 md:right-6 md:h-[min(620px,calc(100dvh-120px))] md:w-[min(430px,calc(100vw-48px))]"
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: reduced ? 0.1 : 0.28, ease: motionEase }}
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-2 bg-[linear-gradient(135deg,#0d1626_0%,#0b4da2_100%)] px-4 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                  <Image
                    alt="RoofiT"
                    className="object-contain"
                    fill
                    sizes="40px"
                    src={roofitCompany.profileIcon}
                  />
                </div>
                <div className="min-w-0">
                  <strong className="block truncate text-sm font-black">RoofiT Assistant</strong>
                  <small className="flex items-center gap-1.5 text-[11px] text-white/80">
                    <span
                      className={cn(
                        "sp-pulse size-2 rounded-full",
                        afterHours ? "bg-accent" : "bg-[var(--emerald)]",
                      )}
                    />
                    {afterHours ? "After-Hours Mode • Instant Replies" : "Online • Instant Replies"}
                  </small>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  aria-label="Reset conversation"
                  className="grid size-8 place-items-center rounded-lg bg-white/14 text-white transition hover:bg-white/24"
                  onClick={handleReset}
                  title="Reset conversation"
                  type="button"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  aria-label="Close chat"
                  className="grid size-8 place-items-center rounded-lg bg-white/14 text-white transition hover:bg-white/24"
                  onClick={() => setIsOpen(false)}
                  type="button"
                >
                  <X size={16} />
                </button>
              </div>
            </header>

            {/* Quick Prompt Chips Bar */}
            <div className="flex gap-1.5 overflow-x-auto border-b border-border bg-surface-soft px-3 py-2">
              {ROOFIT_QUICK_CHIPS.map((chip) => (
                <button
                  className="shrink-0 rounded-full border border-border-strong bg-white px-3 py-1 text-[11.5px] font-bold text-charcoal transition hover:border-primary hover:bg-primary hover:text-white"
                  key={chip}
                  onClick={() => handleSendQuery(chip, { fromChip: true })}
                  type="button"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Messages Thread */}
            <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-[#f8fafc] p-3.5">
              {messages.map((msg) => (
                <div
                  className={cn(
                    "flex items-start gap-2",
                    msg.sender === "user" ? "justify-end" : "justify-start",
                  )}
                  key={msg.id}
                >
                  {msg.sender === "bot" ? (
                    <div className="relative size-8 shrink-0 overflow-hidden rounded-full border border-border bg-white p-0.5">
                      <Image
                        alt="RoofiT Bot"
                        className="object-contain"
                        fill
                        sizes="32px"
                        src={roofitCompany.profileIcon}
                      />
                    </div>
                  ) : null}

                  <div
                    className={cn(
                      "max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[12.8px] leading-[1.52]",
                      msg.sender === "bot"
                        ? "rounded-tl-sm border border-border bg-white text-charcoal shadow-[0_3px_10px_rgba(13,22,38,0.04)]"
                        : "rounded-tr-sm bg-primary text-white",
                    )}
                  >
                    <div>{renderFormattedText(msg.text)}</div>

                    {/* Google Maps Factory Card */}
                    {msg.mapCard ? (
                      <div className="mt-2.5 overflow-hidden rounded-xl border border-primary/25 bg-[#f4f8ff]">
                        <div className="flex items-center justify-between gap-2 border-b border-primary/15 bg-primary/8 px-2.5 py-1.5">
                          <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-primary">
                            <MapPin size={12} /> Google Maps Locator
                          </span>
                          <span className="rounded-full bg-[var(--emerald)]/15 px-2 py-0.5 text-[9.5px] font-black text-[var(--emerald-strong)]">
                            Harare CBD / Mbare
                          </span>
                        </div>
                        <iframe
                          className="block h-36 w-full border-0 bg-surface-soft"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          src={msg.mapCard.embedUrl}
                          title={msg.mapCard.resolvedName}
                        />
                        <div className="p-2.5">
                          <strong className="block text-xs text-charcoal">{msg.mapCard.resolvedName}</strong>
                          <small className="block text-[11px] text-muted">{msg.mapCard.subtitle}</small>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <a
                              className="inline-flex items-center rounded-lg bg-primary px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[var(--brand-primary-strong)]"
                              href={msg.mapCard.placeUrl}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              Open in Google Maps
                            </a>
                            <a
                              className="inline-flex items-center rounded-lg bg-charcoal px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-charcoal-soft"
                              href={msg.mapCard.directionsUrl}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              Get Directions
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {/* Official Quotation Flier Cards */}
                    {msg.fliers && msg.fliers.length > 0 ? (
                      <div className="mt-2.5 grid gap-2">
                        {msg.fliers.map((flier) => (
                          <div
                            className="overflow-hidden rounded-xl border border-primary/30 bg-[#f0f7ff] p-2.5"
                            key={flier.id}
                          >
                            <div className="mb-1.5 flex items-center justify-between gap-2">
                              <div className="relative h-5 w-16">
                                <Image
                                  alt="RoofiT"
                                  className="object-contain object-left"
                                  fill
                                  sizes="64px"
                                  src={roofitCompany.logo}
                                />
                              </div>
                              <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                                {flier.badge}
                              </span>
                            </div>
                            <div className="relative mb-2 h-28 w-full overflow-hidden rounded-lg bg-white">
                              <Image
                                alt={flier.name}
                                className="object-cover"
                                fill
                                sizes="300px"
                                src={flier.image}
                              />
                            </div>
                            <h5 className="font-serif text-[13px] font-black text-charcoal">{flier.name}</h5>
                            <p className="mt-0.5 text-[11px] text-muted">{flier.subtitle}</p>
                            <div className="mt-2 flex items-center justify-between gap-2">
                              <strong className="text-xs font-black text-primary">
                                {flier.startingPrice}
                              </strong>
                              <button
                                className="rounded-lg bg-primary px-2.5 py-1 text-[11px] font-black text-white transition hover:bg-[var(--brand-primary-strong)]"
                                onClick={() => setActiveFlier(flier)}
                                type="button"
                              >
                                Open Flier
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {/* Continue on WhatsApp Footer */}
                    {msg.sender === "bot" && msg.waText ? (
                      <div className="mt-2.5 border-t border-border pt-2">
                        <a
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--emerald)] px-3 py-1.5 text-[11.5px] font-black text-white transition hover:bg-[var(--emerald-strong)]"
                          href={`https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
                            msg.waText,
                          )}`}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          🟢 Continue on WhatsApp
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              className="flex items-center gap-2 border-t border-border bg-white p-2.5"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuery(input);
              }}
            >
              <input
                aria-label="Type your message to RoofiT Assistant"
                className="min-w-0 flex-1 rounded-xl border border-border-strong bg-surface-soft/50 px-3 py-2 text-[13px] text-charcoal placeholder:text-muted focus:border-primary focus:bg-white"
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask prices or e.g. 30 sheets 4m 0.40mm IBR..."
                type="text"
                value={input}
              />
              <button
                aria-label="Send message"
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-black text-white transition hover:bg-[var(--brand-primary-strong)] active:scale-95"
                type="submit"
              >
                <Send size={14} />
                <span>Send</span>
              </button>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* Official Itemized Quotation Flier Modal (Powerhaven style) */}
      <AnimatePresence>
        {activeFlier ? (
          <motion.div
            animate={{ opacity: 1 }}
            aria-label={activeFlier.name}
            aria-modal="true"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setActiveFlier(null)}
            role="dialog"
          >
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white shadow-2xl"
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.25, ease: motionEase }}
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-charcoal px-5 py-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="relative h-9 w-24 shrink-0 rounded-md bg-white px-2 py-1">
                    <Image
                      alt="RoofiT"
                      className="object-contain"
                      fill
                      sizes="96px"
                      src={roofitCompany.logo}
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[0.16em] text-accent">
                      {activeFlier.flierTitle}
                    </span>
                    <h3 className="font-serif text-lg font-black">{activeFlier.name}</h3>
                  </div>
                </div>
                <button
                  aria-label="Close flier"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-white/12 text-white transition hover:bg-white/24"
                  onClick={() => setActiveFlier(null)}
                  type="button"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5">
                <div className="grid gap-4 sm:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface-soft">
                    <Image
                      alt={activeFlier.name}
                      className="object-cover"
                      fill
                      sizes="(max-width: 640px) 88vw, 280px"
                      src={activeFlier.image}
                    />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div className="overflow-hidden rounded-xl border border-border">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="bg-surface-soft text-[11px] font-black uppercase tracking-wider text-primary">
                            <th className="px-3 py-2.5">Spec</th>
                            <th className="px-3 py-2.5 text-right">Factory Rate</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {activeFlier.rows.map((r) => (
                            <tr key={r.spec}>
                              <td className="px-3 py-2">
                                <strong className="block text-charcoal">{r.spec}</strong>
                                <span className="text-[11px] text-muted">{r.detail}</span>
                              </td>
                              <td className="px-3 py-2 text-right font-black text-primary whitespace-nowrap">
                                {r.price}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                      <a
                        className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-4 text-sm font-black text-white transition hover:bg-[var(--emerald-strong)]"
                        href={`https://wa.me/${roofitCompany.phones[0].whatsapp}?text=${encodeURIComponent(
                          activeFlier.waText,
                        )}`}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        🟢 Order This on WhatsApp
                      </a>
                      <p className="text-center text-[11px] text-muted">
                        7 Charter Rd, Harare • {roofitCompany.phones[0].display} /{" "}
                        {roofitCompany.phones[1].display}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
