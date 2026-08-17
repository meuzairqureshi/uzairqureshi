"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Globe2, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import { heroHighlights, site } from "@/lib/site";

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* ── left column ─────────────────────────────────────── */}
        <div>
          <motion.div {...rise(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] bg-white/[0.03] px-3 py-1.5 text-2xs font-medium tracking-wide text-mist-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Available for Global Opportunities
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 text-[2rem] font-semibold leading-[1.08] tracking-tightest sm:text-[2.6rem] lg:text-[3.1rem]"
          >
            I Build{" "}
            <span className="gradient-text text-glow">Digital Assets</span>{" "}
            That Create Lasting Value.
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-xl text-sm leading-relaxed text-mist-500 sm:text-[0.95rem]"
          >
            I&apos;m {site.name}—a domain investor, web developer, and digital
            entrepreneur helping ideas grow into valuable online brands. Since
            beginning my freelancing journey in 2020, I have worked with clients
            across 20+ countries and delivered successful digital experiences to
            more than 80 happy customers.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
            <a href="#ventures" className="btn-primary">
              Explore My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost">
              Start a Project
            </a>
          </motion.div>

          {/* trust highlights */}
          <motion.ul
            {...rise(0.32)}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-4"
          >
            {heroHighlights.map((item) => (
              <li key={item.label} className="bg-ink-950/80 px-4 py-4">
                <p className="font-display text-base font-semibold text-mist-100">
                  {item.value}
                </p>
                <p className="mt-1 text-2xs leading-snug text-mist-700">
                  {item.label}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ── right column: visual composition ────────────────── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* glow behind the portrait */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_50%_35%,rgba(61,107,255,0.28),transparent_70%)] blur-2xl"
          />

          <div className="glass relative overflow-hidden rounded-[1.75rem] p-3">
            {/* browser-ish top rail */}
            <div className="mb-3 flex items-center gap-1.5 px-2 pt-1">
              <span className="h-2 w-2 rounded-full bg-mist-700/60" />
              <span className="h-2 w-2 rounded-full bg-mist-700/40" />
              <span className="h-2 w-2 rounded-full bg-mist-700/25" />
              <span className="ml-2 truncate font-mono text-2xs text-mist-700">
                uzairqureshi.com
              </span>
            </div>

            {/*
              ─────────────────────────────────────────────────────
              YOUR PORTRAIT
              File: public/portrait.jpg
              To change it later, just replace that file with a new
              photo (portrait orientation, at least 900×1125px).
              ─────────────────────────────────────────────────────
            */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] border border-[color:var(--line)] bg-ink-900">
              <Image
                src="/portrait.jpg"
                alt={`${site.name} — ${site.role}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-4">
                <p className="font-display text-sm font-semibold text-mist-100">
                  {site.name}
                </p>
                <p className="mt-0.5 font-mono text-2xs text-mist-500">
                  Based in {site.location} · Working worldwide
                </p>
              </div>
            </div>
          </div>

          {/* floating role labels & mini cards */}
          <FloatingCard
            className="-left-4 top-20 sm:-left-7"
            delay={0.5}
            reduce={reduce}
          >
            <Globe2 className="h-3.5 w-3.5 text-electric-400" aria-hidden="true" />
            Domain Investor
          </FloatingCard>

          <FloatingCard
            className="-right-3 top-44 sm:-right-7"
            delay={0.65}
            reduce={reduce}
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            Web Developer
          </FloatingCard>

          <FloatingCard
            className="-right-3 bottom-36 sm:-right-7"
            delay={0.8}
            reduce={reduce}
          >
            <ShieldCheck
              className="h-3.5 w-3.5 text-emerald-400"
              aria-hidden="true"
            />
            Co-Founder, PDFConverter.io
          </FloatingCard>

          <FloatingCard
            className="-left-4 bottom-20 sm:-left-7"
            delay={0.95}
            reduce={reduce}
          >
            <MessageSquare
              className="h-3.5 w-3.5 text-electric-400"
              aria-hidden="true"
            />
            80+ Clients Served
          </FloatingCard>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  children,
  className,
  delay,
  reduce,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "glass absolute hidden items-center gap-2 rounded-xl px-3 py-2 text-2xs font-medium text-mist-300 sm:inline-flex",
        "animate-float",
        className ?? "",
      ].join(" ")}
      style={{ animationDelay: `-${delay * 4}s` }}
    >
      {children}
    </motion.div>
  );
}
