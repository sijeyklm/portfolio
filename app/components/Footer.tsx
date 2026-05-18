export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
              CJA — Christian James Aldea
            </span>
          </div>
          <p className="mt-3 max-w-md font-serif text-lg leading-snug text-ink-soft">
            Production AI systems with reasoning you can audit.
          </p>
        </div>
        <div className="flex flex-col gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted md:items-end">
          <span>Manila · UTC+8</span>
          <span>© {year} — All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
