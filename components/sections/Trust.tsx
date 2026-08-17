import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { trustSignals } from "@/lib/site";

export default function Trust() {
  return (
    <section aria-labelledby="trust-title" className="section pt-0">
      <div className="shell">
        <div className="glass overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                id="trust-title"
                eyebrow="Client Trust"
                title="Trusted Through Results"
                intro="No borrowed logos and no invented quotes — just the record of how the work has gone since 2020."
              />
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:content-start">
              {trustSignals.map((signal, i) => (
                <Reveal as="li" key={signal} delay={i * 0.06}>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-[color:var(--line)] bg-white/[0.02] px-4 py-4">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-electric-500/15 text-electric-400">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="text-[0.82rem] leading-relaxed text-mist-300">
                      {signal}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
