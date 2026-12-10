"use client";

import { useState } from "react";
import { site } from "@/content/profile";

const needs = ["A project built", "A role on my team", "Something else"];

const field =
  "mt-1.5 block w-full rounded-[10px] border border-line-2 bg-surface px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-3 transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent-soft";

export function ContactForm() {
  const [draft, setDraft] = useState<{ subject: string; body: string; href: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `${get("need")}: ${get("name")}${get("company") ? `, ${get("company")}` : ""}`;
    const body = `${get("details")}\n\n${[get("name"), get("company"), get("email")].filter(Boolean).join("\n")}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ subject, body, href });
    setCopied(false);
    window.location.href = href;
  }

  async function copy() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`To: ${site.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="panel p-5 md:p-8">
      <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Company <span className="font-normal text-ink-3">(optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium">What you need</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {needs.map((n, i) => (
              <label
                key={n}
                className="cursor-pointer rounded-full px-3.5 py-1.5 text-sm shadow-[inset_0_0_0_1px_var(--color-line-2)] transition-colors hover:shadow-[inset_0_0_0_1px_var(--color-ink-3)] has-checked:bg-brand has-checked:text-white has-checked:shadow-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
              >
                <input type="radio" name="need" value={n} defaultChecked={i === 0} className="sr-only" />
                {n}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="text-sm font-medium sm:col-span-2">
          Details
          <textarea
            name="details"
            required
            rows={5}
            placeholder="What the business does, what is not working, and when you need it."
            className={field}
          />
        </label>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2">
          <button type="submit" className="btn btn-primary">
            Write the email
          </button>
          <p className="t-meta">Opens your email app with this filled in.</p>
        </div>
      </form>

      {draft && (
        <div role="status" className="rise-in mt-6 rounded-[10px] bg-brand-soft p-4 text-sm">
          <p className="font-medium text-accent">Your email is ready.</p>
          <p className="mt-1 text-ink-2">If no email app opened, copy it and send it to {site.email}.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={copy} className="btn btn-secondary h-9 px-3.5 text-sm">
              {copied ? "Copied" : "Copy the email"}
            </button>
            <a href={draft.href} className="btn btn-secondary h-9 px-3.5 text-sm">
              Open it again
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
