import {
  Code2,
  Compass,
  Globe,
  Layers,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { expertise } from "@/lib/site";

const icons: Record<string, LucideIcon> = {
  globe: Globe,
  code: Code2,
  compass: Compass,
  layers: Layers,
  pen: PenLine,
};

export default function Expertise() {
  return (
    <section id="expertise" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Expertise"
          title="Expertise That Connects Ideas With Opportunity"
          intro="Five overlapping disciplines, used together on most projects — from choosing the right name to shipping the finished product."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => {
            const Icon = icons[item.icon] ?? Globe;
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06}>
                <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric-400/35">
                  {/* hover sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(70% 60% at 20% 0%, rgba(91,140,255,0.16), transparent 70%)",
                    }}
                  />

                  <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-[color:var(--line-strong)] bg-white/[0.03] text-electric-400 transition-colors duration-300 group-hover:border-electric-400/50 group-hover:text-mist-100">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <h3 className="relative mt-5 text-base font-semibold">
                    {item.title}
                  </h3>
                  <p className="relative mt-2.5 text-[0.85rem] leading-relaxed text-mist-500">
                    {item.description}
                  </p>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-6 right-6 h-px scale-x-0 bg-gradient-to-r from-electric-500 to-violet-500 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
