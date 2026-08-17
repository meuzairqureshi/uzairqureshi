import Reveal from "@/components/ui/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  id?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
}: Props) {
  const centered = align === "center";

  return (
    <div
      className={[
        "max-w-2xl",
        centered ? "mx-auto text-center" : "",
      ].join(" ")}
    >
      <Reveal>
        <span className="eyebrow">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-electric-500 to-violet-500"
          />
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={0.06}>
        <h2
          id={id}
          className="mt-4 text-2xl font-semibold leading-[1.15] sm:text-3xl lg:text-[2.1rem]"
        >
          {title}
        </h2>
      </Reveal>

      {intro ? (
        <Reveal delay={0.12}>
          <p className="mt-4 text-sm leading-relaxed text-mist-500 sm:text-[0.95rem]">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
