import { Reveal } from "./Reveal";

const BIO =
  "Christian James Aldea is an AI Automation Engineer based in the Philippines, building production-grade AI systems for businesses that need more than demos. He works across the full stack — from orchestration pipelines and vector retrieval to lead intake, scoring, and dispatch — pairing tools like n8n, Make, and Zapier with custom Python services and Claude/GPT APIs. His work prioritizes one thing most AI tooling skips: reasoning you can audit before you ship.";

const EXPLORING: string[] = [
  "Vector retrieval patterns for production retrieval-augmented generation.",
  "Multi-agent orchestration with structured handoffs.",
  "Schema-validated AI outputs (Zod, JSON Schema) at runtime.",
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:px-8 md:pt-32 md:pb-32 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 05 / About
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            Engineer · Philippines
          </span>
        </Reveal>

        <div className="mt-12 max-w-2xl md:mt-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
              About
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              id="about-title"
              className="mt-5 font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
                fontVariationSettings: '"opsz" 144, "SOFT" 30',
              }}
            >
              Notes about{" "}
              <em
                className="italic"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
              >
                me
              </em>
              .
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-20 md:grid-cols-12">
          <Reveal delay={200} className="md:col-span-7">
            <p className="max-w-[64ch] text-[18px] leading-[1.65] text-ink">
              {BIO}
            </p>
          </Reveal>

          <Reveal delay={300} className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              — Currently exploring
            </p>
            <ol className="mt-5 border-t border-hairline">
              {EXPLORING.map((item) => (
                <li
                  key={item}
                  className="border-b border-hairline py-4 text-[18px] leading-[1.65] text-ink"
                >
                  {item}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
