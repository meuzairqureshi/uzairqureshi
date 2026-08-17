/**
 * Ambient page background: a fine technical grid plus two slow gradient
 * fields. Pure CSS, fixed behind the content, no JavaScript cost.
 */
export default function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* base wash */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* technical grid */}
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,172,226,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148,172,226,0.055) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(120% 80% at 50% 0%, #000 25%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 80% at 50% 0%, #000 25%, transparent 78%)",
        }}
      />

      {/* electric blue field */}
      <div className="animate-drift absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-electric-500/[0.16] blur-[130px]" />

      {/* violet field */}
      <div
        className="animate-drift absolute right-[-12rem] top-[45%] h-[34rem] w-[34rem] rounded-full bg-violet-500/[0.11] blur-[140px]"
        style={{ animationDelay: "-6s" }}
      />

      {/* subtle vignette so text always stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,transparent_35%,rgba(4,6,13,0.85)_100%)]" />
    </div>
  );
}
