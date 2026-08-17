"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/lib/site";

/**
 * A mailto link that never leaves the visitor stuck.
 *
 * Not every device has a mail app wired up to `mailto:` links — on those
 * machines a plain mailto button appears to do nothing. So this component
 * also copies the address to the clipboard and says so, which means the
 * visitor always walks away with a way to reach you.
 */

type Props = {
  subject?: string;
  body?: string;
  className?: string;
  children: ReactNode;
  /** short confirmation shown after the click */
  copiedLabel?: string;
};

export function mailtoHref(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}

/** Gmail's web compose window — useful when no desktop mail app exists. */
export function gmailHref(subject?: string, body?: string) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: site.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function EmailLink({
  subject,
  body,
  className,
  children,
  copiedLabel = "Email address copied",
}: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2600);
    } catch {
      // clipboard blocked (older browsers, insecure context) — the
      // mailto link below still runs, so nothing is lost
    }
  };

  return (
    <a href={mailtoHref(subject, body)} onClick={handleClick} className={className}>
      {copied ? copiedLabel : children}
    </a>
  );
}
