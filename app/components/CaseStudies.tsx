import { Fragment } from "react";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";

type ChainStep = { label: string; ember?: boolean };

type CaseStudy = {
  num: string;
  name: string;
  headline: string;
  oneLiner: string;
  problem: string;
  approach: string;
  chain: ChainStep[];
  stack: string[];
  outcome: string;
  href: string;
  repoLabel: string;
};

const CASE_STUDIES: CaseStudy[] = [
  {
    num: "01",
    name: "Content Machine",
    headline: "AI orchestration for brand-faithful creative.",
    oneLiner:
      "Takes a brand book PDF and a campaign brief, returns seven channel-ready assets in under 90 seconds — with reasoning attached to every creative decision.",
    problem:
      "Most AI ad tools generate finished assets that look generic and offer no insight into how they were made. Marketing teams can't audit creative decisions before they ship. The brand book — the actual source of truth — gets ignored.",
    approach:
      "Orchestration over generation. The system treats the brand book as gospel: Claude extracts structured voice and visual rules from the PDF, runtime-validated with Zod (because AI drift is real), then retrieves similar past-winning ads via vector search to ground creative direction in evidence. Each stage produces structured output with a reasoning field. The render pipeline turns directives into actual MP4s (Remotion) and PNGs (Sharp). Pipeline progress streams live to the frontend via SSE.",
    chain: [
      { label: "Brief" },
      { label: "Validate", ember: true },
      { label: "Retrieve" },
      { label: "Direct" },
      { label: "Render" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Claude Sonnet 4.5",
      "Voyage AI",
      "Zod",
      "Remotion",
      "Sharp",
      "SSE",
      "Vercel",
    ],
    outcome:
      "One brief in → seven channel-ready assets out. Three videos (9:16, 1:1, 4:5) plus four statics. Every asset branded consistently, platform-correct, and backed by an auditable reasoning trail.",
    href: "https://github.com/sijeyklm/content-machine",
    repoLabel: "github.com/sijeyklm/content-machine",
  },
  {
    num: "02",
    name: "Digital Gatekeeper",
    headline: "Instant lead triage for high-stakes service businesses.",
    oneLiner:
      "Scores incoming leads in seconds, writes the reasoning, and pings the owner the moment a HOT one lands.",
    problem:
      "Speed-to-lead crisis. In roofing, plumbing, legal — the customer who can't reach you in 5 minutes has already called your competitor. Manual triage doesn't scale, and emergencies get buried.",
    approach:
      "n8n orchestrates the data flow. A Python FastAPI service hands each new lead's text to Claude Haiku 4.5 (chosen for speed and cost at volume) for analysis. The AI assigns HOT / WARM / COLD with written reasoning and a suggested next step. Every lead is logged to a Google Sheets dashboard. HOT leads bypass the queue entirely and trigger an instant Gmail alert.",
    chain: [
      { label: "Intake" },
      { label: "Analyze", ember: true },
      { label: "Triage" },
      { label: "Log" },
      { label: "Alert" },
    ],
    stack: [
      "n8n Cloud",
      "Python FastAPI",
      "Claude Haiku 4.5",
      "Google Forms",
      "Google Sheets",
      "Gmail API",
      "Railway / Render",
    ],
    outcome:
      "The owner calls a HOT lead back within seconds, not hours. Every lead — HOT, WARM, or COLD — gets a written reasoning trail in Sheets, so the sales team always knows why the AI flagged it.",
    href: "https://github.com/sijeyklm/lead-triage",
    repoLabel: "github.com/sijeyklm/lead-triage",
  },
];

export function CaseStudies() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:px-8 md:pt-32 md:pb-32 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 03 / Work
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            Two projects · 01–02
          </span>
        </Reveal>

        <div className="mt-12 max-w-2xl md:mt-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
              Selected case studies
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              id="work-title"
              className="mt-5 font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
                fontVariationSettings: '"opsz" 144, "SOFT" 30',
              }}
            >
              Selected{" "}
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
              Two production systems I designed and shipped. The case studies
              below carry the same reasoning-trail signature as the rest of
              this site — problem, approach, chain, outcome — laid out so the
              decisions are auditable, not just the result.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-hairline md:mt-24">
          {CASE_STUDIES.map((cs, idx) => (
            <CaseStudyBlock key={cs.num} cs={cs} last={idx === CASE_STUDIES.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyBlock({ cs, last }: { cs: CaseStudy; last: boolean }) {
  return (
    <Reveal as="article" className={last ? "py-20 md:py-28" : "border-b border-hairline py-20 md:py-28"}>
      <header className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
          — {cs.num} / {cs.name}
        </span>
        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
        />
      </header>

      <a
        href={cs.href}
        target="_blank"
        rel="noreferrer"
        className="group mt-6 inline-block max-w-[22ch] md:mt-8 md:max-w-[26ch]"
        aria-label={`${cs.name}: open repository in a new tab`}
      >
        <h3
          className="font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
          style={{
            fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
            fontVariationSettings: '"opsz" 144, "SOFT" 30',
          }}
        >
          <span className="ember-underline-grow">{cs.headline}</span>
        </h3>
      </a>

      <p
        className="mt-8 max-w-[44ch] font-serif italic leading-[1.35] tracking-[-0.005em] text-ink-soft md:max-w-[52ch] md:mt-10"
        style={{
          fontSize: "clamp(1.05rem, 1.6vw, 1.35rem)",
          fontVariationSettings: '"opsz" 36, "SOFT" 60',
        }}
      >
        &ldquo;{cs.oneLiner}&rdquo;
      </p>

      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:mt-16 md:grid-cols-2">
        <ParagraphBlock label="problem">{cs.problem}</ParagraphBlock>
        <ParagraphBlock label="approach">{cs.approach}</ParagraphBlock>
      </div>

      <div className="mt-14 md:mt-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
          Reasoning chain
        </p>
        <ReasoningChain steps={cs.chain} />
      </div>

      <div className="mt-12 md:mt-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
          Stack
        </p>
        <StackRow items={cs.stack} />
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 md:mt-20 md:grid-cols-12">
        <div className="md:col-span-8">
          <ParagraphBlock label="outcome">{cs.outcome}</ParagraphBlock>
        </div>
        <div className="md:col-span-4 md:flex md:items-end md:justify-end">
          <a
            href={cs.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft transition-colors duration-200 hover:text-ink"
          >
            <span className="hairline-underline">{cs.repoLabel}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-hairline-strong transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[1px]">
              <ArrowUpRight size={11} />
            </span>
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function ParagraphBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
        — {label}
      </p>
      <p className="mt-4 max-w-[64ch] text-[18px] leading-[1.65] text-ink">
        {children}
      </p>
    </div>
  );
}

function ReasoningChain({ steps }: { steps: ChainStep[] }) {
  return (
    <ol className="mt-5 flex flex-wrap items-center gap-y-3 font-mono text-[11px] uppercase tracking-[0.22em]">
      {steps.map((step, i) => (
        <li
          key={`${step.label}-${i}`}
          className="inline-flex items-center"
        >
          {i > 0 ? (
            <span
              aria-hidden
              className="mx-3 inline-block h-px w-6 bg-hairline md:mx-4 md:w-10"
            />
          ) : null}
          <span className="inline-flex items-center gap-2">
            {step.ember ? (
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
              />
            ) : null}
            <span className={step.ember ? "text-ink" : "text-ink-soft"}>
              {step.label}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function StackRow({ items }: { items: string[] }) {
  return (
    <p className="mt-5 max-w-[72ch] font-mono text-[12px] leading-[1.85] text-ink-soft">
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 ? (
            <span aria-hidden className="mx-2 text-ink-muted">
              ·
            </span>
          ) : null}
          <span className="text-ink-soft">{item}</span>
        </Fragment>
      ))}
    </p>
  );
}
