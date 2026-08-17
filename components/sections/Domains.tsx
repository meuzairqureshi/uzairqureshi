"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, BadgeCheck, Mail, Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import EmailLink from "@/components/ui/EmailLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { domainUrl, domains, moreDomains, site, type Domain } from "@/lib/site";

export default function Domains() {
  return (
    <section id="domains" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Domain Portfolio"
          title="Premium Digital Real Estate"
          intro="A curated portfolio of distinctive domain names selected for their branding strength, market relevance, and long-term potential."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {domains.map((domain, i) => (
            <Reveal as="li" key={`${domain.name}${domain.tld}`} delay={i * 0.06}>
              <DomainCard domain={domain} />
            </Reveal>
          ))}

          {/* "and more…" card */}
          <Reveal as="li" delay={domains.length * 0.06}>
            <a
              href="#contact"
              className="group flex h-full flex-col justify-between rounded-2xl border border-dashed border-[color:var(--line-strong)] bg-white/[0.015] p-6 transition-colors duration-300 hover:border-electric-400/40 hover:bg-electric-500/[0.04] sm:p-7"
            >
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-[color:var(--line)] text-mist-500 transition-colors duration-300 group-hover:border-electric-400/40 group-hover:text-electric-400">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-mist-100 sm:text-2xl">
                  {moreDomains.title}
                </h3>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-mist-500">
                  {moreDomains.description}
                </p>
              </div>

              <span className="mt-7 inline-flex items-center gap-1.5 border-t border-[color:var(--line)] pt-5 text-[0.8rem] font-medium text-mist-100 transition-colors duration-200 group-hover:text-electric-400">
                {moreDomains.cta}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </Reveal>
        </ul>

        <Reveal delay={0.1}>
          <div className="glass mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7">
            <p className="text-sm text-mist-300">
              Interested in acquiring a premium domain?{" "}
              <span className="text-mist-500">
                Let&apos;s discuss the opportunity.
              </span>
            </p>
            <a href="#contact" className="btn-ghost shrink-0">
              Start the conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DomainCard({ domain }: { domain: Domain }) {
  const { name, tld, category } = domain;
  const reduce = useReducedMotion();
  const landingPage = domainUrl(domain);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(45% 45% at ${glowX}% ${glowY}%, rgba(91,140,255,0.20), transparent 72%)`;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 7);
    rotateX.set((0.5 - py) * 7);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  const subject = `Domain inquiry: ${name}${tld}`;
  const body = `Hello ${site.name},\n\nI'd like to discuss acquiring ${name}${tld}.\n\nMy offer / questions:\n\nThanks,\n`;

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-electric-400/35 sm:p-7"
    >
      <motion.span
        aria-hidden="true"
        style={{ backgroundImage: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-electric-400/25 bg-electric-500/10 px-2.5 py-1 font-mono text-2xs uppercase tracking-[0.16em] text-electric-400">
          <BadgeCheck className="h-3 w-3" aria-hidden="true" />
          Premium Domain
        </span>
      </div>

      {/* the domain name itself opens its own landing page */}
      <h3 className="relative mt-6 font-mono text-xl font-medium tracking-tight sm:text-2xl">
        <a
          href={landingPage}
          target="_blank"
          rel="noopener noreferrer"
          className="text-mist-100 transition-colors duration-200 hover:text-electric-400"
        >
          <span className="break-all">{name}</span>
          <span className="text-electric-400">{tld}</span>
        </a>
      </h3>

      <p className="relative mt-2 text-[0.8rem] text-mist-500">{category}</p>

      <div className="relative mt-7 flex items-center justify-between gap-3 border-t border-[color:var(--line)] pt-5">
        <EmailLink
          subject={subject}
          body={body}
          copiedLabel="Address copied ✓"
          className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.16em] text-mist-700 transition-colors duration-200 hover:text-mist-100"
        >
          <Mail className="h-3 w-3" aria-hidden="true" />
          Email me
        </EmailLink>

        {/* opens the domain's own landing page in a new tab */}
        <a
          href={landingPage}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-mist-100 transition-colors duration-200 hover:text-electric-400"
          aria-label={`Make an offer for ${name}${tld} — opens ${landingPage} in a new tab`}
        >
          Make an Offer
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.div>
  );
}
