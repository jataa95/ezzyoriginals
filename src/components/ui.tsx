"use client";

import { useEffect, useState, type ReactNode } from "react";

export const SECTIONS = 7;
const TOTAL = String(SECTIONS).padStart(2, "0");

/** "03 / 07 · COLOURWAYS" on the left, a hang-tag note on the right. */
export function SectionHead({ n, label, right }: { n: number; label: string; right?: ReactNode }) {
  return (
    <div className="shead mono">
      <span>
        {String(n).padStart(2, "0")} / {TOTAL} · {label}
      </span>
      <span>{right}</span>
    </div>
  );
}

/** Live time in Lagos. Renders a placeholder on the server, then ticks on the client. */
export function LagosClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{now ?? "--:--"}</span>;
}

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** WhatsApp glyph, drawn as a line icon to match the rest of the set. */
export function Chat() {
  return (
    <svg className="pin" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 9.2c.3 1.9 2 3.8 4.1 4.6l1.1-1.2 1.9.8-.3 1.6c-3.3.5-7.4-3.3-7.6-6.6L9.8 8l1 1.8L9 9.2z" fill="currentColor" />
    </svg>
  );
}
