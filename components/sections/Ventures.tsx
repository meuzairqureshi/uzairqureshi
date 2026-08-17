import { ArrowUpRight, FileText, Lock, Plus, Zap } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ventures } from "@/lib/site";

export default function Ventures() {
  const v = ventures.featured;

  return (
    <section id="ventures" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Ventures"
          title="Building Products Beyond Client Work"
          intro="Alongside client projects, I co-build products of my own — the same standards, applied to problems I chose."
        />

        <Reveal delay={0.08}>
          <article className="glass mt-12 overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-[1fr_1.1fr]">
              {/* details */}
              <div className="order-2 p-7 sm:p-9 lg:order-1">
                <span className="eyebrow">Featured Venture</span>

                <h3 className="mt-4 font-display text-xl font-semibold sm:text-2xl">
                  {v.name}
                </h3>

                <p className="mt-4 text-[0.85rem] leading-relaxed text-mist-500 sm:text-sm">
                  {v.description}
                </p>

                <dl className="mt-7 grid gap-px overflow-hidden rounded-xl border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-3">
                  {v.meta.map((m) => (
                    <div key={m.label} className="bg-ink-900/80 px-4 py-3.5">
                      <dt className="font-mono text-2xs uppercase tracking-[0.2em] text-mist-700">
                        {m.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.8rem] font-medium text-mist-100">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Visit {v.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-2xs text-mist-700">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Files processed on your own device
                  </span>
                </div>
              </div>

              {/* browser-style preview */}
              <div className="order-1 border-b border-[color:var(--line)] bg-ink-900/40 p-5 sm:p-7 lg:order-2 lg:border-b-0 lg:border-l">
                <div className="overflow-hidden rounded-2xl border border-[color:var(--line-strong)] bg-ink-950/80">
                  <div className="flex items-center gap-2 border-b border-[color:var(--line)] px-3 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-mist-700/60" />
                    <span className="h-2 w-2 rounded-full bg-mist-700/40" />
                    <span className="h-2 w-2 rounded-full bg-mist-700/25" />
                    <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.03] px-2.5 py-1 font-mono text-2xs text-mist-500">
                      pdfconverter.io
                    </span>
                  </div>

                  {/* placeholder preview — swap for a real screenshot if you like */}
                  <div className="relative p-5">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(61,107,255,0.14),transparent_70%)]"
                    />
                    <div className="relative flex items-center gap-2 text-mist-100">
                      <FileText
                        className="h-4 w-4 text-electric-400"
                        aria-hidden="true"
                      />
                      <span className="font-display text-sm font-semibold">
                        Browser-based PDF tools
                      </span>
                    </div>
                    <p className="relative mt-1.5 text-2xs text-mist-700">
                      No uploads. No waiting. Everything runs locally.
                    </p>

                    <ul className="relative mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {v.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-lg border border-[color:var(--line)] bg-white/[0.02] px-3 py-3 text-center text-2xs text-mist-300"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <p className="relative mt-5 inline-flex items-center gap-1.5 font-mono text-2xs text-mist-700">
                      <Zap className="h-3 w-3 text-violet-400" aria-hidden="true" />
                      Privacy-first by design
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* more ventures — honest placeholder, no invented claims */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {["In development", "In research"].map((state, i) => (
            <Reveal key={state} delay={0.1 + i * 0.06}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-dashed border-[color:var(--line-strong)] bg-white/[0.015] p-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[color:var(--line)] text-mist-700">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-mist-300">
                    More ventures coming soon
                  </p>
                  <p className="mt-1 font-mono text-2xs uppercase tracking-[0.2em] text-mist-700">
                    {state}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
