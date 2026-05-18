import { Fragment } from "react";
import { Reveal } from "./Reveal";

type Layer = {
  label: string;
  tools: string[];
};

const LAYERS: Layer[] = [
  {
    label: "Orchestration",
    tools: ["n8n", "Make", "Zapier", "GoHighLevel"],
  },
  {
    label: "AI & Models",
    tools: ["Claude (Anthropic)", "OpenAI", "Groq", "Voyage AI"],
  },
  {
    label: "Languages & Frameworks",
    tools: ["Python", "TypeScript", "Next.js", "FastAPI"],
  },
  {
    label: "Data & Workspace",
    tools: ["Airtable", "Notion", "Google Workspace"],
  },
  {
    label: "Conversational AI",
    tools: ["Voiceflow"],
  },
];

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:px-8 md:pt-32 md:pb-32 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 04 / Stack
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            Five layers · 01–05
          </span>
        </Reveal>

        <div className="mt-12 max-w-2xl md:mt-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
              Tools & stack
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              id="stack-title"
              className="mt-5 font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
                fontVariationSettings: '"opsz" 144, "SOFT" 30',
              }}
            >
              Tools I{" "}
              <em
                className="italic"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
              >
                reach
              </em>{" "}
              for.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-[58ch] text-[18px] leading-[1.65] text-ink">
              Each layer earns its place. Orchestration tools when the flow
              matters, custom code when the constraints don&apos;t fit a no-code
              box, AI models chosen for the cost-and-speed shape of the problem.
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={300}
          as="ol"
          className="mt-14 border-t border-hairline md:mt-20"
        >
          {LAYERS.map((layer) => (
            <li
              key={layer.label}
              className="group border-b border-hairline"
            >
              <div className="grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-7 md:gap-x-8 md:py-8">
                <span className="col-span-12 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted transition-colors duration-200 group-hover:text-ink-soft md:col-span-3">
                  {layer.label}
                </span>
                <p className="col-span-12 max-w-[64ch] text-[18px] leading-[1.65] text-ink md:col-span-9">
                  {layer.tools.map((tool, i) => (
                    <Fragment key={tool}>
                      {i > 0 ? (
                        <span aria-hidden className="mx-2 text-ink-muted">
                          ·
                        </span>
                      ) : null}
                      <span>{tool}</span>
                    </Fragment>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
