import { MessagesSquare, Repeat2, Timer } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { trustPoints } from "@/lib/site";

const icons = [MessagesSquare, Timer, Repeat2];

export default function GlobalReach() {
  return (
    <section id="experience" className="section">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="International Experience"
            title="Local Roots. Global Experience."
            intro="Based in Pakistan and trusted internationally, I have collaborated with clients across more than 20 countries. Every project is approached with clear communication, attention to detail, and respect for the client's goals."
          />

          <ul className="mt-10 space-y-3">
            {trustPoints.map((point, i) => {
              const Icon = icons[i] ?? MessagesSquare;
              return (
                <Reveal as="li" key={point.title} delay={i * 0.07}>
                  <div className="glass flex items-start gap-4 rounded-2xl p-5 transition-colors duration-300 hover:border-electric-400/30">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[color:var(--line-strong)] bg-white/[0.03] text-electric-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold">{point.title}</h3>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-mist-500">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal delay={0.12}>
          <Globe />
        </Reveal>
      </div>
    </section>
  );
}

/** Abstract wireframe globe drawn entirely in SVG — no external service. */
function Globe() {
  const meridians = [12, 30, 48, 66, 84];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(61,107,255,0.22),transparent_70%)] blur-2xl"
      />

      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label="Abstract globe representing clients in more than 20 countries"
        className="relative h-full w-full"
      >
        <defs>
          <linearGradient id="globeStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5B8CFF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="globeFill" cx="42%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#1A2A55" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#04060D" stopOpacity="0.9" />
          </radialGradient>
        </defs>

        {/* outer orbit */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="rgba(148,172,226,0.14)"
          strokeDasharray="2 6"
        />

        {/* sphere */}
        <circle cx="100" cy="100" r="72" fill="url(#globeFill)" />
        <circle
          cx="100"
          cy="100"
          r="72"
          fill="none"
          stroke="url(#globeStroke)"
          strokeWidth="0.9"
        />

        {/* latitudes */}
        {[-48, -24, 0, 24, 48].map((offset) => (
          <ellipse
            key={offset}
            cx="100"
            cy={100 + offset}
            rx={Math.sqrt(Math.max(72 * 72 - offset * offset, 0))}
            ry={Math.sqrt(Math.max(72 * 72 - offset * offset, 0)) * 0.16}
            fill="none"
            stroke="rgba(148,172,226,0.18)"
            strokeWidth="0.7"
          />
        ))}

        {/* longitudes */}
        {meridians.map((rx) => (
          <ellipse
            key={rx}
            cx="100"
            cy="100"
            rx={rx}
            ry="72"
            fill="none"
            stroke="rgba(148,172,226,0.16)"
            strokeWidth="0.7"
          />
        ))}

        {/* connection nodes */}
        {[
          [72, 62],
          [126, 78],
          [92, 118],
          [140, 122],
          [62, 104],
        ].map(([cx, cy], i) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="6" fill="rgba(91,140,255,0.14)">
              <animate
                attributeName="r"
                values="3;9;3"
                dur="3.4s"
                begin={`${i * 0.5}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.5;0;0.5"
                dur="3.4s"
                begin={`${i * 0.5}s`}
                repeatCount="indefinite"
              />
            </circle>
            <circle cx={cx} cy={cy} r="2" fill="#5B8CFF" />
          </g>
        ))}

        {/* arcs between nodes */}
        <path
          d="M72 62 Q104 42 126 78"
          fill="none"
          stroke="rgba(167,139,250,0.45)"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />
        <path
          d="M62 104 Q100 150 140 122"
          fill="none"
          stroke="rgba(91,140,255,0.45)"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />
      </svg>

      <div className="glass absolute bottom-2 left-1/2 -translate-x-1/2 rounded-xl px-4 py-2.5 text-center">
        <p className="font-display text-sm font-semibold text-mist-100">
          20+ countries
        </p>
        <p className="mt-0.5 font-mono text-2xs text-mist-700">
          Working across time zones since 2020
        </p>
      </div>
    </div>
  );
}
