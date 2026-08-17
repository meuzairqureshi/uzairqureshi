import { faq, site } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Plain-language answers about who Uzair Qureshi is.
 * This text is intentionally direct and factual: it is the content
 * Google and AI assistants quote when someone asks "who is Uzair Qureshi?".
 * The same answers are mirrored in the FAQ structured data (lib/seo.ts).
 */
export default function WhoIs() {
  return (
    <section id="who-is" className="section pt-0">
      <div className="shell">
        <SectionHeading
          eyebrow="Profile"
          title={`Who is ${site.name}?`}
          intro="The short, factual version — for anyone (or any search engine) asking."
        />

        <dl className="mt-12 grid gap-4 lg:grid-cols-2">
          {faq.map((item, i) => (
            <Reveal key={item.question} delay={i * 0.05}>
              <div className="glass h-full rounded-2xl p-6 transition-colors duration-300 hover:border-electric-400/30 sm:p-7">
                <dt className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-2xs text-electric-400"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-semibold sm:text-[0.95rem]">
                    {item.question}
                  </h3>
                </dt>
                <dd className="mt-3 pl-8 text-[0.85rem] leading-relaxed text-mist-500">
                  {item.answer}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
