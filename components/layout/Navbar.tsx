"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const reduce = useReducedMotion();

  // shrink / frost the bar once the page moves
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const ids = nav.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[color:var(--line)] bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent",
      ].join(" ")}
    >
      <nav
        aria-label="Primary"
        className="shell flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]"
      >
        {/* brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label={`${site.name} — back to top`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[color:var(--line-strong)] bg-white/[0.03] font-display text-xs font-semibold tracking-tight text-mist-100 transition-colors duration-300 group-hover:border-electric-400/60">
            {site.monogram}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-tight text-mist-100 sm:block">
            {site.name}
          </span>
        </a>

        {/* desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={[
                    "relative rounded-full px-3 py-2 text-[0.8rem] transition-colors duration-200",
                    isActive
                      ? "text-mist-100"
                      : "text-mist-500 hover:text-mist-100",
                  ].join(" ")}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-electric-400/25 bg-electric-500/10"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* desktop CTA */}
        <a href="#contact" className="btn-primary hidden text-[0.8rem] lg:inline-flex">
          Let&apos;s Work Together
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-xl border border-[color:var(--line-strong)] bg-white/[0.03] text-mist-100 lg:hidden"
        >
          {open ? (
            <X className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          ) : (
            <Menu className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[color:var(--line)] bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="shell flex flex-col py-4">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : 0.04 * i, duration: 0.3 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-[color:var(--line)] py-3.5 text-sm text-mist-300 transition-colors hover:text-mist-100"
                  >
                    {item.label}
                    <span className="font-mono text-2xs text-mist-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Let&apos;s Work Together
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
