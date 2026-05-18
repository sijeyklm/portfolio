import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";

const BOOKING_URL = "https://cal.com/jamesaldea/ai-automation-discovery-call";
const EMAIL = "hello@jamesaldea.com";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/christian-james-aldea-635a5232a/";
const GITHUB_URL = "https://github.com/sijeyklm";

type Endpoint = {
  num: string;
  label: string;
  display: string;
  href: string;
};

const ENDPOINTS: Endpoint[] = [
  {
    num: "02",
    label: "Email",
    display: EMAIL,
    href: `mailto:${hello@jamesaldea.com}`,
  },
  {
    num: "03",
    label: "LinkedIn",
    display: "linkedin.com/in/christian-james-aldea",
    href: LINKEDIN_URL,
  },
  {
    num: "04",
    label: "GitHub",
    display: "github.com/sijeyklm",
    href: GITHUB_URL,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:px-8 md:pt-32 md:pb-40 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 06 / Contact
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            Endpoints · 04
          </span>
        </Reveal>

        <div className="mt-12 max-w-2xl md:mt-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
              Get in touch
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              id="contact-title"
              className="mt-5 font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
                fontVariationSettings: '"opsz" 144, "SOFT" 30',
              }}
            >
              Let&apos;s{" "}
              <em
                className="italic"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
              >
                build
              </em>
              .
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-[52ch] text-[18px] leading-[1.65] text-ink">
              Production AI work. Discovery calls are free — bring a problem,
              leave with a plan.
            </p>
          </Reveal>
        </div>

        <Reveal delay={300} className="mt-14 border-t border-hairline md:mt-20">
          <PrimaryRow />
          {ENDPOINTS.map((e) => (
            <EndpointRow key={e.num} endpoint={e} />
          ))}
        </Reveal>

        <Reveal delay={400} className="mt-24 md:mt-32">
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            <span aria-hidden className="h-px flex-1 bg-hairline" />
            <span>— End of index · 06 / 06</span>
            <span aria-hidden className="h-px flex-1 bg-hairline" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PrimaryRow() {
  return (
    <div className="border-b border-hairline">
      <div className="grid grid-cols-12 items-start gap-x-6 gap-y-6 py-12 md:gap-x-8 md:py-14">
        <div className="col-span-12 md:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            <span className="tabular-nums">01</span>
            <span aria-hidden className="h-px w-4 bg-hairline" />
            <span>Book a call</span>
            <span
              aria-hidden
              className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-ember"
            />
          </p>
          <h3
            className="mt-4 font-serif font-normal leading-[1.05] tracking-[-0.018em] text-ink"
            style={{
              fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
              fontVariationSettings: '"opsz" 36, "SOFT" 30',
            }}
          >
            Free 30-min discovery call.
          </h3>
          <p className="mt-3 max-w-[48ch] text-[18px] leading-[1.65] text-ink-soft">
            Most projects start here. Walk me through what you&apos;re building,
            I&apos;ll tell you what&apos;s feasible, what isn&apos;t, and where
            the audit-trail actually pays back.
          </p>
        </div>

        <div className="col-span-12 md:col-span-5 md:flex md:items-end md:justify-end">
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
        </div>
      </div>
    </div>
  );
}

function EndpointRow({ endpoint }: { endpoint: Endpoint }) {
  const external = endpoint.href.startsWith("http");
  return (
    <div className="border-b border-hairline">
      <div className="grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-7 md:gap-x-8 md:py-8">
        <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted tabular-nums md:col-span-1">
          {endpoint.num}
        </span>
        <span className="col-span-10 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted md:col-span-3">
          {endpoint.label}
        </span>
        <div className="col-span-12 md:col-span-8 md:flex md:justify-end">
          <a
            href={endpoint.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="group inline-flex min-h-[44px] items-center gap-2 py-2 text-[16px] leading-[1.6] text-ink-soft transition-colors duration-200 hover:text-ink"
          >
            <span className="hairline-underline">{endpoint.display}</span>
            <span className="inline-flex h-4 w-4 items-center justify-center text-ink-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[1px] group-hover:text-ink">
              <ArrowUpRight size={12} />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
