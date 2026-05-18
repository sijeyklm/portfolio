import { Reveal } from "./Reveal";

type Service = {
  num: string;
  title: string;
  body: string;
};

const SERVICES: Service[] = [
  {
    num: "01",
    title: "AI Orchestration Systems",
    body: "Multi-stage AI pipelines with structured outputs, validated schemas, and reasoning at every step. Built for teams that need to audit decisions before they reach production.",
  },
  {
    num: "02",
    title: "Lead Capture, Scoring & Dispatch",
    body: "Intelligent triage that scores incoming leads in seconds, writes the reasoning, and routes hot ones to the right person instantly. Built for service businesses where speed-to-lead wins or loses the sale.",
  },
  {
    num: "03",
    title: "Custom AI Integrations",
    body: "Wire Claude, GPT, Groq, or Voyage into the tools your business already uses — Google Sheets, Airtable, Notion, Gmail, CRMs. API-first, schema-validated, production-grade.",
  },
  {
    num: "04",
    title: "Workflow Automation",
    body: "n8n, Make, Zapier. Connecting your business systems so the manual work disappears. Entry-tier work for clients not ready for full AI orchestration yet.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:px-8 md:pt-32 md:pb-32 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 02 / Services
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            Index · 01–04
          </span>
        </Reveal>

        <div className="mt-12 max-w-2xl md:mt-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
              Lines of work
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              id="services-title"
              className="mt-5 font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
                fontVariationSettings: '"opsz" 144, "SOFT" 30',
              }}
            >
              Lines of{" "}
              <em
                className="italic"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
              >
                work
              </em>
              .
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-[52ch] text-[18px] leading-[1.65] text-ink-soft">
              Four engagements I run end-to-end. Each row below is a complete
              line of work — scope, deliverable, and the reasoning trail that
              comes with it.
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={300}
          as="ol"
          className="mt-14 border-t border-hairline md:mt-20"
        >
          {SERVICES.map((s) => (
            <li
              key={s.num}
              className="group border-b border-hairline transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink/[0.02]"
            >
              <div className="grid grid-cols-12 items-start gap-x-6 gap-y-4 py-10 md:gap-x-8 md:py-12">
                <span className="col-span-2 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-muted tabular-nums md:col-span-1 md:pt-[6px] md:text-[13px]">
                  {s.num}
                </span>

                <h3
                  className="col-span-10 font-serif font-normal leading-[1.1] tracking-[-0.015em] text-ink md:col-span-4"
                  style={{
                    fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)",
                    fontVariationSettings: '"opsz" 36, "SOFT" 30',
                  }}
                >
                  {s.title}
                </h3>

                <p className="col-span-12 max-w-[60ch] text-[18px] leading-[1.65] text-ink md:col-span-6">
                  {s.body}
                </p>

                <span
                  aria-hidden
                  className="col-span-12 hidden h-1.5 w-1.5 justify-self-end rounded-full bg-ember opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:col-span-1 md:mt-[10px] md:block"
                />
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
