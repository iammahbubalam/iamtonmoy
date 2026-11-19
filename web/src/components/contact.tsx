"use client";

import { useState } from "react";
import { person } from "@/content/site";

const needs = ["A project built", "Someone for my team", "Something else"];

const field =
  "mt-2 w-full rounded-[4px] border border-white/40 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

type Draft = {
  subject: string;
  body: string;
  mailto: string;
};

export function Contact() {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState<"message" | "email" | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const email = get("email");
    const company = get("company");
    const need = get("need");
    const details = get("details");

    const subject = `${need}: ${name}${company ? `, ${company}` : ""}`;
    const signature = [name, company, email].filter(Boolean).join("\n");
    const body = `${details}\n\n${signature}`;
    const mailto = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setDraft({ subject, body, mailto });
    setCopied(null);
    window.location.href = mailto;
  }

  async function copyText(kind: "message" | "email", text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
    } catch {
      setCopied(null);
    }
  }

  return (
    <section aria-labelledby="contact-h" className="bg-slate pb-20 pt-40 text-white md:pb-28 md:pt-44">
      <div className="wrap">
        <h1 id="contact-h" className="heading">
          What do you need built?
        </h1>
        <p className="mt-5 max-w-[38rem] text-lg text-white/75">
          Share the problem, your current bottleneck, and timeline. I reply directly with an honest assessment of
          architecture, scope, and fit.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
              <label className="block font-medium">
                Your name
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block font-medium">
                Your email <span className="font-normal text-white/70">(optional)</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
              </label>
              <label className="block font-medium sm:col-span-2">
                Company <span className="font-normal text-white/70">(optional)</span>
                <input name="company" autoComplete="organization" className={field} />
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="font-medium">What you need</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {needs.map((n, i) => (
                    <label
                      key={n}
                      className="cursor-pointer rounded-full border border-white/40 px-4 py-2 transition-colors has-checked:border-amber has-checked:bg-amber has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
                    >
                      <input type="radio" name="need" value={n} defaultChecked={i === 0} className="sr-only" />
                      {n}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block font-medium sm:col-span-2">
                The details
                <textarea
                  name="details"
                  required
                  rows={5}
                  placeholder="What the business does, what is not working today, and when you need it."
                  className={field}
                />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="btn bg-amber text-ink hover:bg-white">
                  Prepare email draft
                </button>
                <p className="mt-3 text-[0.95rem] text-white/75">
                  Opens your default email client with the message pre-filled, or lets you copy it directly below.
                </p>
              </div>
            </form>

            {draft && (
              <div
                role="status"
                aria-live="polite"
                className="panel-in mt-8 rounded-md border border-amber/50 bg-white/5 p-6"
              >
                <p className="font-semibold text-amber">Draft ready</p>
                <p className="mt-1 text-sm text-white/80">
                  If your browser did not open a mail app, copy the message or open the draft manually.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => copyText("message", `Subject: ${draft.subject}\n\n${draft.body}`)}
                    className="rounded border border-white/35 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
                  >
                    {copied === "message" ? "Message copied!" : "Copy full message"}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText("email", person.email)}
                    className="rounded border border-white/35 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
                  >
                    {copied === "email" ? "Email copied!" : `Copy ${person.email}`}
                  </button>
                  <a href={draft.mailto} className="btn bg-amber py-2 text-sm text-ink hover:bg-white">
                    Open in email app
                  </a>
                </div>
              </div>
            )}
          </div>

          <address className="not-italic">
            <p className="font-mono text-[0.78rem] uppercase tracking-wider text-white/70">Direct channels</p>
            <ul className="mt-4 space-y-3 text-xl font-medium">
              <li>
                <a href={`mailto:${person.email}`} className="link break-all">
                  {person.email}
                </a>
              </li>
              <li>
                <a href={`tel:${person.phoneHref}`} className="link">
                  {person.phone}
                </a>
              </li>
            </ul>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/30 pt-6">
              {person.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener me" className="link">
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={person.cv} download className="link">
                  CV (PDF)
                </a>
              </li>
            </ul>
            <p className="mt-8 text-white/75">{person.location}. Working with teams and clients worldwide.</p>
          </address>
        </div>
      </div>
    </section>
  );
}
