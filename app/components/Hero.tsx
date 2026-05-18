import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";

const BOOKING_URL = "https://cal.com/jamesaldea/ai-automation-discovery-call";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-name"
      className="relative min-h-[100dvh] w-full overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 50% at 20% 0%, rgba(184,58,31,0.035) 0%, rgba(184,58,31,0) 60%)",
        }}
      />

      <div className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col px-6 pt-32 pb-20 md:px-8 md:pt-40 md:pb-28 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 00 / Index
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
            />
            Available for projects
          </span>
        </Reveal>

        <div className="mt-16 grid flex-1 grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8 lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
                AI Automation Engineer · Philippines
              </p>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-5 max-w-xl font-serif text-2xl leading-[1.15] tracking-tight text-ink-soft md:text-3xl">
                Building production AI systems
                <br className="hidden sm:block" /> with{" "}
                <em className="font-serif italic ember-underline text-ink">
                  reasoning you can audit
                </em>
                .
              </p>
            </Reveal>

            <Reveal delay={220}>
              <h1
                id="hero-name"
                className="mt-10 font-serif font-normal leading-[0.96] tracking-[-0.025em] text-ink"
                style={{
                  fontSize: "clamp(2.75rem, 10vw, 7rem)",
                  fontVariationSettings: '"opsz" 144, "SOFT" 30',
                }}
              >
                Christian{" "}
                <em
                  className="italic"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  James
                </em>
                <br />
                Aldea.
              </h1>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-10 max-w-[52ch] text-[18px] leading-[1.65] text-ink">
                I work end-to-end — orchestration pipelines, vector retrieval,
                lead intake, scoring, dispatch — pairing n8n, Make, and Zapier
                with custom Python services and Claude, GPT, and Groq. The
                difference is what most AI tooling skips: a reasoning trail you
                can audit before you ship.
              </p>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-[10px] bg-ink px-5 py-3.5 text-[13px] font-medium text-canvas transition-transform duration-200 active:scale-[0.98]"
                >
                  Book a call
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-canvas/12 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[1px]">
                    <ArrowUpRight size={13} />
                  </span>
                </a>

                <a
                  href="#chat"
                  className="group inline-flex items-center gap-3 rounded-[10px] border border-hairline-strong bg-surface px-5 py-3.5 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-ink/30 active:scale-[0.98]"
                >
                  Chat with my AI
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/[0.04] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[2px]">
                    <ArrowDown size={13} />
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={260}
            className="md:col-span-4 lg:col-span-5 md:flex md:flex-col md:items-end md:justify-start"
          >
            <div className="flex items-start gap-5 md:flex-col md:items-end md:gap-4">
              <figure className="shrink-0">
                <div className="relative h-[140px] w-[140px] overflow-hidden rounded-[16px] border border-hairline transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ink/30 md:h-[160px] md:w-[160px]">
                  <Image
                    src="/avatar.jpg"
                    alt="Christian James Aldea"
                    fill
                    sizes="160px"
                    priority
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Manila · UTC+8
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={520}
          as="footer"
          className="mt-auto pt-20 md:pt-24"
        >
          <div className="flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              <span>Reasoning trail</span>
              <span aria-hidden className="h-px w-6 bg-hairline-strong" />
              <span className="text-ink-soft">Brief</span>
              <span aria-hidden className="h-px w-4 bg-hairline" />
              <span className="text-ink-soft">Validate</span>
              <span aria-hidden className="h-px w-4 bg-hairline" />
              <span className="text-ink-soft">Generate</span>
              <span aria-hidden className="h-px w-4 bg-hairline" />
              <span className="inline-flex items-center gap-1.5 text-ink">
                <span
                  aria-hidden
                  className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
                />
                Render
              </span>
            </div>
            <a
              href="#chat"
              aria-label="Scroll to the chat section"
              className="inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted transition-colors duration-200 hover:text-ink sm:self-auto"
            >
              Scroll
              <ArrowDown size={12} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
