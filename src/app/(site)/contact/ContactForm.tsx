"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendEnquiry, type ContactState } from "./actions";
import { site } from "@/lib/site";

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the form only after a successful send, so nothing is lost if sending fails.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  }

  const err = state.errors ?? {};
  const field = (invalid?: string) =>
    `mt-1.5 w-full rounded-xl border bg-sand px-4 py-3 outline-none transition focus:ring-2 ${
      invalid ? "border-flame focus:ring-flame/30" : "border-black/10 focus:border-cyan focus:ring-cyan/30"
    }`;
  const fieldError = (msg?: string) => (msg ? <span className="mt-1 block text-sm text-flame">{msg}</span> : null);

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="mt-8 grid gap-5">
      {/* Spam trap, hidden from people */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Full name</span>
          <input name="name" required minLength={2} maxLength={100} autoComplete="name" className={field(err.name)} />
          {fieldError(err.name)}
        </label>
        <label className="block">
          <span className="text-sm font-medium">Phone number</span>
          <input name="phone" type="tel" required maxLength={20} autoComplete="tel" className={field(err.phone)} />
          {fieldError(err.phone)}
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">
          Email address <span className="font-normal text-muted">(optional)</span>
        </span>
        <input name="email" type="email" maxLength={200} autoComplete="email" className={field(err.email)} />
        {fieldError(err.email)}
      </label>
      <label className="block">
        <span className="text-sm font-medium">How can we help?</span>
        <select name="topic" className={field()} defaultValue="Funeral arrangements">
          <option>Funeral arrangements</option>
          <option>Funeral plan enquiry</option>
          <option>Request a quote</option>
          <option>Other</option>
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-medium">Message</span>
        <textarea name="message" rows={5} required maxLength={5000} className={field(err.message)} />
        {fieldError(err.message)}
      </label>

      <button
        type="submit"
        disabled={pending}
        className="justify-self-start rounded-full bg-gradient-warm px-8 py-3.5 font-semibold text-night shadow-lg shadow-flame/20 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite">
        {state.status === "success" && (
          <p className="rounded-xl bg-cyan/10 px-4 py-3 font-medium text-navy">{state.message}</p>
        )}
        {state.status === "error" && (
          <p className="rounded-xl bg-flame/10 px-4 py-3 text-ink">
            {state.message}{" "}
            {!state.errors && (
              <>
                <a href={site.phoneHref} className="font-semibold text-navy underline">
                  {site.phone}
                </a>{" "}
                ·{" "}
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">
                  WhatsApp
                </a>
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
