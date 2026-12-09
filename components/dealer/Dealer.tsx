"use client";

import { useChat } from "@ai-sdk/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";

const OPENERS = ["What did he build at Qualcomm?", "Tell me the bad-beat story", "What's his best project?"];

/** "Ask the dealer": the site's chat assistant, a dealer button you can talk to. */
export function Dealer() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const reduceMotion = useReducedMotion();
  const endRef = useRef<HTMLDivElement>(null);
  const { messages, status, sendMessage, error } = useChat();
  const busy = status === "streaming" || status === "submitted";

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  function send(text: string) {
    const clean = text.trim().slice(0, 500);
    if (!clean || busy) return;
    sendMessage({ text: clean });
    setDraft("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(draft);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            id="dealer-panel"
            aria-label="Ask the dealer"
            initial={reduceMotion ? false : { opacity: 0, y: 16, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[min(32rem,75vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-card-shade bg-card text-ink shadow-[var(--shadow-lift)]"
          >
            <header className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
              <div>
                <p className="font-display text-xl leading-none">The dealer</p>
                <p className="mt-1 text-sm text-ink-soft">Knows Soham&apos;s resume and his worst hand.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1 text-sm text-ink-soft hover:bg-ink/5 hover:text-ink"
              >
                Close
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="font-hand text-lg leading-snug">Evening. What do you want to know about Soham?</p>
                  <div className="flex flex-col items-start gap-2">
                    {OPENERS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => send(q)}
                        className="rounded-full border border-felt-700/40 px-3 py-1.5 text-left text-sm text-felt-800 hover:border-felt-700 hover:bg-felt-700/5"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m) => {
                const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                const mine = m.role === "user";
                return (
                  <p
                    key={m.id}
                    className={
                      mine
                        ? "ml-8 rounded-lg rounded-br-sm bg-felt-800 px-3 py-2 text-[0.95rem] text-chalk"
                        : "mr-6 whitespace-pre-wrap text-[0.95rem] leading-relaxed"
                    }
                  >
                    <span className="sr-only">{mine ? "You: " : "Dealer: "}</span>
                    {text}
                  </p>
                );
              })}
              {status === "submitted" && <p className="font-hand text-ink-soft">shuffling…</p>}
              {error && (
                <p role="alert" className="text-sm text-card-red">
                  The dealer stepped away. Try again in a moment, or leave a note at the bar.
                </p>
              )}
              <div ref={endRef} />
            </div>

            <form onSubmit={onSubmit} className="flex gap-2 border-t border-ink/10 p-3">
              <label htmlFor="dealer-input" className="sr-only">
                Ask the dealer
              </label>
              <input
                id="dealer-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={500}
                placeholder="Ask about work, projects, poker…"
                className="min-w-0 flex-1 rounded-md border border-ink/20 bg-white/60 px-3 py-2 text-[0.95rem] text-ink placeholder:text-ink-soft/80 focus:border-felt-700 focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy || !draft.trim()}
                className="rounded-md bg-card-red px-4 py-2 text-sm font-medium text-card disabled:opacity-50"
              >
                Ask
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="dealer-panel"
        className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-2 border-card-shade bg-card text-center font-hand text-[0.95rem] leading-[1.05] text-ink shadow-[0_3px_0_oklch(0.78_0.03_82),0_14px_24px_-10px_oklch(0.05_0.03_160/0.9)] transition-transform duration-200 hover:-translate-y-1"
      >
        {open ? "close" : <>ask the<br />dealer</>}
      </button>
    </div>
  );
}
