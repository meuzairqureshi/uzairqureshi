import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { process } from "@/lib/site";

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="section">
      <div className="shell">
        <SectionHeading
          id="process-title"
          eyebrow="Process"
          title="From First Conversation to Final Delivery"
          intro="Four stages, in this order, on every project. You always know which one we're in."
          align="center"
        />

        <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* connecting line (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-gradient-to-r from-transparent via-[color:var(--line-strong)] to-transparent lg:block"
          />

          {process.map((step, i) => (
            <Reveal as="li" key={step.step} delay={i * 0.09} className="relative">
              <div className="flex items-center gap-3 lg:block">
                <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-electric-400/30 bg-ink-950 font-mono text-2xs font-medium text-electric-400">
                  {step.step}
                </span>
                <h3 className="text-sm font-semibold lg:mt-5">{step.title}</h3>
              </div>
              <p className="mt-3 text-[0.82rem] leading-relaxed text-mist-500">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
