"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";

const BOOKING_URL = "https://cal.com/jamesaldea/ai-automation-discovery-call";
const MODEL_LABEL = "llama-3.3-70b · groq";

const SUGGESTIONS = [
  "What tools do you work with?",
  "Tell me about Content Machine",
  "Can you help my business?",
] as const;

type Role = "user" | "assistant";

type Message = {
  id: string;
  role: Role;
  content: string;
  timestamp: string;
};

function timestamp(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function nextId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);
  const inputId = useId();
  const sessionId = useStableSessionId();

  useEffect(() => {
    const node = logRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [messages, streaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const send = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || streaming) return;

      setError(null);

      const userMsg: Message = {
        id: nextId(),
        role: "user",
        content: text,
        timestamp: timestamp(),
      };
      const assistantId = nextId();
      const assistantMsg: Message = {
        id: assistantId,
        role: "assistant",
        content: "",
        timestamp: timestamp(),
      };

      const history = [...messages, userMsg];
      setMessages([...history, assistantMsg]);
      setInput("");
      setStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map((m) => ({ role: m.role, content: m.content })),
          }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          const errText = (await res.text().catch(() => "")) || `Request failed (${res.status})`;
          throw new Error(errText);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (!chunk) continue;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: m.content + chunk } : m
            )
          );
        }
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
        const msg = err instanceof Error ? err.message : "Something went wrong.";
        setError(msg);
        // drop the empty assistant placeholder if it never received tokens
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.id === assistantId && last.content.length === 0) {
            return prev.slice(0, -1);
          }
          return prev;
        });
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [messages, streaming]
  );

  const onSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      void send(input);
    },
    [input, send]
  );

  const empty = messages.length === 0;
  const lastAssistantId = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].role === "assistant") return messages[i].id;
    }
    return null;
  }, [messages]);

  return (
    <section
      id="chat"
      aria-labelledby="chat-title"
      className="relative w-full"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 md:px-8 md:pt-32 md:pb-32 lg:pl-24">
        <Reveal as="header" className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            — 01 / Chat
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            <span
              aria-hidden
              className="relative inline-flex h-1.5 w-1.5"
            >
              <span className="absolute inset-0 inline-block animate-ping rounded-full bg-ember/60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-ember" />
            </span>
            {MODEL_LABEL}
          </span>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
                Live · streaming
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                id="chat-title"
                className="mt-5 font-serif font-normal leading-[1.02] tracking-[-0.02em] text-ink"
                style={{
                  fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
                  fontVariationSettings: '"opsz" 144, "SOFT" 30',
                }}
              >
                Chat with{" "}
                <em
                  className="italic"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  my AI
                </em>
                .
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.65] text-ink-soft">
                Trained on what I do, how I work, and the projects I&apos;ve
                shipped. Ask about services, the case studies, or what a
                project with me looks like.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-6 max-w-[44ch] font-mono text-[11px] leading-[1.7] uppercase tracking-[0.2em] text-ink-muted">
                Responses stream in real time and carry the same reasoning-trail
                signature as the rest of this site.
              </p>
            </Reveal>
          </div>

          <Reveal delay={180} className="md:col-span-7">
            <div className="overflow-hidden rounded-[18px] border border-hairline bg-surface shadow-[0_1px_0_rgba(255,255,255,0.7)_inset]">
              <div className="flex items-center justify-between border-b border-hairline px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                <span>Session · {sessionId ?? "——"}</span>
                <span className="flex items-center gap-1.5 text-ink-soft">
                  <span
                    aria-hidden
                    className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
                  />
                  Audit trail on
                </span>
              </div>

              <div
                ref={logRef}
                role="log"
                aria-live="polite"
                aria-label="Chat transcript"
                className="max-h-[460px] min-h-[300px] overflow-y-auto px-5 py-6 md:px-7"
              >
                {empty ? (
                  <EmptyState />
                ) : (
                  <ol className="flex flex-col gap-7">
                    {messages.map((m) => (
                      <li key={m.id} className="flex flex-col gap-2">
                        <MessageMeta
                          role={m.role}
                          time={m.timestamp}
                        />
                        <MessageBody
                          role={m.role}
                          content={m.content}
                          showCaret={
                            streaming &&
                            m.role === "assistant" &&
                            m.id === lastAssistantId
                          }
                        />
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {empty ? (
                <div className="flex flex-wrap gap-2 border-t border-hairline px-5 py-4 md:px-7">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      disabled={streaming}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline-strong bg-canvas px-4 py-2 text-[13px] text-ink-soft transition-colors duration-200 hover:border-ink/30 hover:text-ink disabled:opacity-50"
                    >
                      <span
                        aria-hidden
                        className="h-1 w-1 rounded-full bg-ember/70"
                      />
                      {s}
                    </button>
                  ))}
                </div>
              ) : null}

              <form
                onSubmit={onSubmit}
                className="flex items-end gap-2 border-t border-hairline px-3 py-3 md:px-4"
              >
                <label className="sr-only" htmlFor={inputId}>
                  Ask Christian&apos;s AI
                </label>
                <textarea
                  id={inputId}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send(input);
                    }
                  }}
                  rows={1}
                  placeholder={
                    streaming ? "Streaming response…" : "Ask anything…"
                  }
                  disabled={streaming}
                  className="block max-h-40 min-h-[44px] flex-1 resize-none bg-transparent px-3 py-2.5 text-[16px] leading-[1.55] text-ink placeholder:text-ink-muted focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={streaming || input.trim().length === 0}
                  className="group inline-flex h-11 items-center gap-2 rounded-[10px] bg-ink px-4 text-[12px] font-medium text-canvas transition-transform duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  Send
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-canvas/12 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[1px]">
                    <ArrowUpRight size={11} />
                  </span>
                </button>
              </form>
            </div>

            {error ? (
              <p
                role="alert"
                className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ember"
              >
                — error · {error}
              </p>
            ) : null}

            <p className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              <span>
                For specifics, book a discovery call —{" "}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink-soft hairline-underline hover:text-ink"
                >
                  cal.com/jamesaldea
                </a>
              </span>
              <span>Enter to send · Shift+Enter for newline</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function useStableSessionId(): string | null {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    setId(Math.random().toString(36).slice(2, 8).toUpperCase());
  }, []);
  return id;
}

function MessageMeta({ role, time }: { role: Role; time: string }) {
  const label = role === "assistant" ? "Christian" : "You";
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
      <span className="tabular-nums">{time}</span>
      <span aria-hidden className="h-px w-3 bg-hairline" />
      {role === "assistant" ? (
        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rounded-full bg-ember"
        />
      ) : null}
      <span className={role === "assistant" ? "text-ink-soft" : ""}>
        {label}
      </span>
    </div>
  );
}

function MessageBody({
  role,
  content,
  showCaret,
}: {
  role: Role;
  content: string;
  showCaret: boolean;
}) {
  const classes =
    role === "assistant"
      ? "max-w-[60ch] whitespace-pre-wrap text-[18px] leading-[1.65] text-ink"
      : "max-w-[60ch] whitespace-pre-wrap text-[18px] leading-[1.65] text-ink-soft";
  return (
    <p className={classes}>
      {content}
      {showCaret ? <ThinkingCaret /> : null}
    </p>
  );
}

function ThinkingCaret() {
  return (
    <span
      aria-label="Generating response"
      className="ml-[2px] inline-block translate-y-[1px] font-mono text-[14px] text-ink animate-caret-blink"
    >
      ▍
    </span>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-start gap-3 py-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
        — Ready
      </span>
      <p className="max-w-[44ch] text-[18px] leading-[1.65] text-ink">
        Pick a suggestion below, or type a question. I&apos;ll answer in the
        first person and stream the response in real time.
      </p>
    </div>
  );
}
