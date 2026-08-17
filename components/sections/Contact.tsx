"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Youtube,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import EmailLink, { gmailHref, mailtoHref } from "@/components/ui/EmailLink";
import { TikTokIcon, XIcon } from "@/components/ui/BrandIcons";
import { services, site } from "@/lib/site";

/**
 * ─────────────────────────────────────────────────────────────
 *  FORM DELIVERY
 *  This site has no backend. By default the form opens the
 *  visitor's email app with everything already filled in.
 *
 *  Want real inbox delivery instead? Create a free form endpoint
 *  (Formspree, Web3Forms, Getform…) and paste the URL below.
 *  Leave it empty to keep using the email-app fallback.
 * ─────────────────────────────────────────────────────────────
 */
const FORM_ENDPOINT: string = ""; // e.g. "https://formspree.io/f/xxxxxxx"

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  // Gmail compose link shown after submit, for visitors with no mail app
  const [mailFallback, setMailFallback] = useState<string | null>(null);

  const socialChannels = [
    {
      label: "LinkedIn",
      value: `@${site.username}`,
      href: site.socials.linkedin,
      Icon: Linkedin,
    },
    {
      label: "Instagram",
      value: `@${site.username}`,
      href: site.socials.instagram,
      Icon: Instagram,
    },
    {
      label: "Facebook",
      value: `@${site.username}`,
      href: site.socials.facebook,
      Icon: Facebook,
    },
    {
      label: "TikTok",
      value: `@${site.username}`,
      href: site.socials.tiktok,
      Icon: TikTokIcon,
    },
    {
      label: "X",
      value: `@${site.username}`,
      href: site.socials.x,
      Icon: XIcon,
    },
    {
      label: "YouTube",
      value: `@${site.username}`,
      href: site.socials.youtube,
      Icon: Youtube,
    },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const service = String(data.get("service") ?? "");
    const message = String(data.get("message") ?? "");

    if (FORM_ENDPOINT) {
      try {
        setStatus("sending");
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!response.ok) throw new Error("Request failed");
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    // fallback: open the visitor's email app with the message prefilled
    const subject = `${service} — enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nService needed: ${service}\n\n${message}\n`;
    setMailFallback(gmailHref(subject, body));
    window.location.href = mailtoHref(subject, body);
    setStatus("sent");
  }

  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="relative overflow-hidden rounded-3xl border border-[color:var(--line-strong)] bg-ink-900/60 p-7 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_50%_0%,rgba(61,107,255,0.18),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-16 -z-10 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl"
          />

          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            {/* left: pitch + channels */}
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Have an Idea Worth Building?"
                intro="Whether you need a professional website, want to discuss a premium domain, or have a digital opportunity in mind, I'd be happy to hear from you."
              />

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact-form" className="btn-primary">
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <EmailLink className="btn-ghost" copiedLabel="Email address copied">
                  Send an Email
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </EmailLink>
              </div>

              {/* the address itself, always visible and always copyable */}
              <div className="mt-6 rounded-2xl border border-[color:var(--line)] bg-ink-950/70 p-5">
                <p className="font-mono text-2xs uppercase tracking-[0.2em] text-mist-700">
                  Email
                </p>
                <EmailLink
                  className="mt-1.5 block break-all text-sm font-medium text-mist-100 transition-colors duration-200 hover:text-electric-400"
                  copiedLabel="Copied to clipboard ✓"
                >
                  {site.email}
                </EmailLink>
                <p className="mt-3 text-2xs text-mist-700">
                  No mail app on this device?{" "}
                  <a
                    href={gmailHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-mist-500 underline decoration-dotted underline-offset-2 transition-colors hover:text-electric-400"
                  >
                    Open Gmail instead
                  </a>
                  .
                </p>
              </div>

              <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-3">
                {socialChannels.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col gap-2 bg-ink-950/80 px-4 py-4 transition-colors duration-200 hover:bg-ink-800/80"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-electric-400"
                        aria-hidden="true"
                      />
                      <span className="block font-mono text-2xs uppercase tracking-[0.18em] text-mist-700">
                        {label}
                      </span>
                      <span className="block truncate text-[0.78rem] text-mist-300 group-hover:text-mist-100">
                        {value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* right: form */}
            <Reveal delay={0.1}>
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-6 sm:p-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block font-mono text-2xs uppercase tracking-[0.2em] text-mist-500"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className="field"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block font-mono text-2xs uppercase tracking-[0.2em] text-mist-500"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="field"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="service"
                    className="mb-2 block font-mono text-2xs uppercase tracking-[0.2em] text-mist-500"
                  >
                    Service needed
                  </label>
                  <select id="service" name="service" required className="field">
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-2xs uppercase tracking-[0.2em] text-mist-500"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project, timeline, and budget range."
                    className="field resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary mt-6 w-full disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-center text-2xs text-mist-700"
                >
                  {status === "sent" && !FORM_ENDPOINT
                    ? "Your email app should now be open with the message ready to send."
                    : status === "sent"
                      ? "Message sent. I'll reply within one business day."
                      : status === "error"
                        ? `Sending failed. Please email ${site.email} directly.`
                        : "Replies usually go out within one business day."}
                </p>

                {mailFallback && (
                  <p className="mt-1.5 text-center text-2xs text-mist-700">
                    Nothing opened?{" "}
                    <a
                      href={mailFallback}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mist-500 underline decoration-dotted underline-offset-2 transition-colors hover:text-electric-400"
                    >
                      Send it through Gmail
                    </a>
                    .
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
