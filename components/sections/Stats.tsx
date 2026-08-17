import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { stats } from "@/lib/site";

export default function Stats() {
  return (
    <section aria-label="Professional statistics" className="relative pb-4">
      <div className="shell">
        <div className="hairline mb-12" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal as="li" key={stat.label} delay={i * 0.07}>
              <div className="glass group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-electric-400/30">
                <p className="font-display text-[1.75rem] font-semibold leading-none tracking-tightest text-mist-100">
                  {stat.count !== null ? (
                    <Counter to={stat.count} suffix={stat.suffix} />
                  ) : (
                    <span className="gradient-text">{stat.text}</span>
                  )}
                </p>
                <p className="mt-3 font-mono text-2xs uppercase tracking-[0.22em] text-electric-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-mist-500">
                  {stat.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
