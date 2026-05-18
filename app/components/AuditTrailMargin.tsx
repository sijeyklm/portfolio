"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string };

const SECTIONS: Section[] = [
  { id: "hero", label: "00 / INDEX" },
  { id: "chat", label: "01 / CHAT" },
  { id: "services", label: "02 / SERVICES" },
  { id: "work", label: "03 / WORK" },
  { id: "stack", label: "04 / STACK" },
  { id: "about", label: "05 / ABOUT" },
  { id: "contact", label: "06 / CONTACT" },
];

export function AuditTrailMargin() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const active = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  return (
    <aside
      aria-hidden
      className="pointer-events-none fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <div className="flex items-center gap-3">
        <div
          className="h-24 w-px bg-hairline-strong"
          style={{ transformOrigin: "top" }}
        />
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            section
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink transition-opacity duration-500">
            {active.label}
          </span>
        </div>
      </div>
    </aside>
  );
}
