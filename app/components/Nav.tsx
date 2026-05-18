import Link from "next/link";
import { ArrowUpRight } from "./icons";

const BOOKING_URL = "https://cal.com/jamesaldea/ai-automation-discovery-call";

export function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      <div className="mx-auto mt-5 flex w-fit max-w-[calc(100%-2rem)] items-center gap-1 pointer-events-auto rounded-[14px] border border-hairline bg-canvas/75 px-2 py-2 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_8px_24px_-12px_rgba(17,17,17,0.06)]">
        <Link
          href="/"
          aria-label="Christian James Aldea — Home"
          className="flex items-center gap-2 rounded-[10px] px-3 py-2 transition-colors duration-200 hover:bg-ink/[0.04]"
        >
          <span
            aria-hidden
            className="block h-1.5 w-1.5 rounded-full bg-ember"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
            CJA
          </span>
        </Link>

        <span aria-hidden className="hidden sm:block h-5 w-px bg-hairline mx-1" />

        <nav
          aria-label="Primary"
          className="hidden sm:flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft"
        >
          <a
            href="#services"
            className="rounded-[10px] px-3 py-2 transition-colors duration-200 hover:text-ink"
          >
            Services
          </a>
          <a
            href="#work"
            className="rounded-[10px] px-3 py-2 transition-colors duration-200 hover:text-ink"
          >
            Work
          </a>
          <a
            href="#about"
            className="rounded-[10px] px-3 py-2 transition-colors duration-200 hover:text-ink"
          >
            About
          </a>
        </nav>

        <span aria-hidden className="hidden sm:block h-5 w-px bg-hairline mx-1" />

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 rounded-[10px] bg-ink px-3.5 py-2 text-[12px] font-medium text-canvas transition-transform duration-200 active:scale-[0.98]"
        >
          Book a call
          <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[1px]">
            <ArrowUpRight size={14} />
          </span>
        </a>
      </div>
    </header>
  );
}
