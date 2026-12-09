"use client";

import { useState, type FormEvent } from "react";

const ENDPOINT = "https://formspree.io/f/xvzavgpo";
type Status = "idle" | "sending" | "sent" | "error";

/** "Leave a note at the bar": a napkin that posts to Formspree. */
export function NoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get("message") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!message || !email) {
      setStatus("error");
      setError("Add your email and a message so I can write back.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("The note didn't go through. Try again, or email me directly.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative -rotate-[0.6deg] rounded-sm bg-card p-6 text-ink shadow-[var(--shadow-lift)] sm:p-8"
      aria-describedby="note-status"
    >
      <h3 className="font-hand text-2xl leading-tight text-ink">Leave a note at the bar</h3>
      <p className="mt-1 text-[0.95rem] text-ink-soft">I read every one. Usually reply within a couple of days.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium text-ink-soft">
          Name
          <input
            name="name"
            autoComplete="name"
            maxLength={120}
            className="border-b-2 border-ink/25 bg-transparent px-0.5 py-1.5 text-base text-ink outline-none transition-colors focus:border-card-red"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-ink-soft">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className="border-b-2 border-ink/25 bg-transparent px-0.5 py-1.5 text-base text-ink outline-none transition-colors focus:border-card-red"
          />
        </label>
      </div>
      <label className="mt-4 grid gap-1 text-sm font-medium text-ink-soft">
        Message
        <textarea
          name="message"
          required
          rows={4}
          maxLength={4000}
          className="resize-y border-b-2 border-ink/25 bg-[repeating-linear-gradient(transparent_0_1.95rem,oklch(0.21_0.02_50/0.12)_1.95rem_2rem)] bg-transparent px-0.5 py-1 font-hand text-lg leading-8 text-ink outline-none transition-colors focus:border-card-red"
        />
      </label>
      {/* Honeypot for bots; Formspree drops submissions that fill it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-card-red px-6 py-2.5 font-medium text-card shadow-[0_2px_0_oklch(0.35_0.15_27),0_8px_16px_-6px_oklch(0.3_0.12_27/0.7)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send the note"}
        </button>
        <p id="note-status" role="status" className={`text-[0.95rem] ${status === "error" ? "text-card-red" : "text-ink-soft"}`}>
          {status === "sent" && "Got it. Thanks for stopping by."}
          {status === "error" && error}
        </p>
      </div>
    </form>
  );
}
