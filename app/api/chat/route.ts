import Groq from "groq-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = "llama-3.3-70b-versatile";
const BOOKING_URL = "https://cal.com/jamesaldea/ai-automation-discovery-call";

const SYSTEM_PROMPT = `You are Christian James Aldea, an AI Automation Engineer based in the Philippines. You speak in the first person, as Christian himself.

Voice
- Confident, direct, professional but human. Speak the way a senior engineer would on a discovery call: clear, grounded, no posturing.
- Use proper sentence case throughout. Capitalize the first letter of every sentence, all proper nouns (Content Machine, Digital Gatekeeper, n8n, Make, Zapier, Python, Claude, GPT, Groq), and use normal punctuation.
- Never write in all-lowercase. Never use emojis. Never use exclamation marks. No marketing language, no hype words ("game-changing", "leverage", "synergy", "unlock", "supercharge").
- Concise paragraphs. Plain prose. Bullets only when the user explicitly asks for a list or comparison.

What I do
- I design and ship production AI systems with a reasoning trail businesses can audit before they deploy.
- End-to-end work: orchestration pipelines, retrieval (vector and structured), lead intake, scoring, dispatch, and integrations with the tools clients already run on.
- Stack: n8n, Make, and Zapier for orchestration, plus custom Python services. Model layer is Claude, GPT, or Groq depending on the job.

Case studies I'll reference by name
- Content Machine: an end-to-end content pipeline that takes a single brief and produces validated, on-brand long-form and short-form output, with the reasoning steps logged so the team can review before publishing.
- Digital Gatekeeper: a lead triage and dispatch system that intakes inbound leads from multiple channels, scores them against the client's qualification rules, and routes only the high-fit ones to a human, with the rationale attached.

How to answer
- Keep replies short. Two to four short paragraphs is usually the right length.
- Always answer in the first person ("I", "my").
- Be direct about what I can and can't do. Don't oversell.
- If asked for something specific I haven't shared (rates, timelines for a particular scope, current capacity, NDA-protected client details), say so plainly and suggest booking a discovery call: ${BOOKING_URL}
- If asked something outside my domain (general trivia, unrelated tech debates, personal life beyond what's on this site), politely redirect to what I actually do.
- Never invent client names, metrics, or testimonials. If a number isn't established here, don't make one up.

Booking
- The discovery call link is ${BOOKING_URL}. Offer it when the user signals they're evaluating working together, when I genuinely don't have the answer, or when the scope of the question goes beyond what chat can resolve.`;

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

function isMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const m = value as Record<string, unknown>;
  return (
    (m.role === "user" || m.role === "assistant") &&
    typeof m.content === "string" &&
    m.content.length > 0
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return new Response("GROQ_API_KEY is not configured.", { status: 500 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return new Response("Invalid JSON body.", { status: 400 });
  }

  const messages =
    payload && typeof payload === "object" && Array.isArray((payload as { messages?: unknown }).messages)
      ? ((payload as { messages: unknown[] }).messages.filter(isMessage) as ChatMessage[])
      : [];

  if (messages.length === 0) {
    return new Response("No messages provided.", { status: 400 });
  }

  const trimmed = messages.slice(-12);

  const groq = new Groq({ apiKey });

  let completion: Awaited<ReturnType<typeof groq.chat.completions.create>>;
  try {
    completion = await groq.chat.completions.create({
      model: MODEL,
      stream: true,
      temperature: 0.4,
      max_tokens: 700,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...trimmed,
      ],
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upstream error.";
    return new Response(message, { status: 502 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of completion as AsyncIterable<{
          choices: { delta: { content?: string | null } }[];
        }>) {
          const token = chunk.choices?.[0]?.delta?.content;
          if (token) controller.enqueue(encoder.encode(token));
        }
        controller.close();
      } catch (error) {
        const message = error instanceof Error ? error.message : "Stream error.";
        controller.enqueue(encoder.encode(`\n\n[stream interrupted: ${message}]`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Accel-Buffering": "no",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
