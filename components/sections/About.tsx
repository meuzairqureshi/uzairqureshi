import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const pillars = [
  "Freelancing journey started in 2020",
  "Clients from more than 20 countries",
  "80+ happy customers served",
  "Focus on quality, trust, and long-term value",
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHeading
          eyebrow="About"
          title="Turning Ideas Into Digital Value"
        />

        <div className="space-y-5 text-sm leading-relaxed text-mist-500 sm:text-[0.95rem]">
          <Reveal>
            <p>
              I&apos;m a Pakistan-based digital entrepreneur working across
              domain investing, web development, digital design, and content
              creation. What began as freelancing in 2020 has grown into
              long-term work with clients in more than 20 countries and over 80
              happy customers.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p>
              I&apos;m drawn to memorable domain names and digital products that
              hold their value over time. A good name is the shortest path
              between a business and the people looking for it, and a good
              website is what turns that first click into trust.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p>
              Every project gets the same three things: business thinking,
              considered design, and technology that stays simple enough to
              maintain. Quality over volume, clarity over noise.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="grid gap-3 pt-3 sm:grid-cols-2">
              {pillars.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-electric-400"
                    aria-hidden="true"
                  />
                  <span className="text-[0.85rem] text-mist-300">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
