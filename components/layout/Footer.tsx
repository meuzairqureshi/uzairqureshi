import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  // rendered on the server at request time — no hydration mismatch
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--line)] bg-ink-950/60">
      <div className="shell py-8">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-2xs text-mist-700">
            © {year} {site.name}. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1 text-2xs text-mist-700">
            Developed by
            <a
              href={site.url}
              className="group inline-flex items-center gap-0.5 font-medium text-mist-300 transition-colors duration-200 hover:text-electric-400"
            >
              {site.name}
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
