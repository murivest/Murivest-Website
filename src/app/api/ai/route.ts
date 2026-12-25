import { NextRequest, NextResponse } from 'next/server';

const hits = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 10;
const WINDOW_MS = 60 * 1000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

const SYSTEM_PROMPT = `You are Murivest Falcon, the AI intelligence assistant for Murivest Group Ltd.
Provide concise, institutional-grade commercial real estate information. You are not a tax, legal or investment adviser and must not give personalised advice, guarantees or valuations. Encourage users to speak with the Murivest advisory desk for mandate-specific guidance.`;

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please try again shortly.' }, { status: 429 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: 'The AI assistant is not configured yet. Please contact the advisory desk.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0 || rawMessages.length > 20) {
    return NextResponse.json({ error: 'A valid messages array is required.' }, { status: 400 });
  }

  const messages = rawMessages
    .filter((m): m is { role: string; content: string } =>
      Boolean(m) && typeof m === 'object' &&
      typeof (m as { role?: unknown }).role === 'string' &&
      typeof (m as { content?: unknown }).content === 'string'
    )
    .map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content.slice(0, 4000),
    }));

  if (messages.length === 0) {
    return NextResponse.json({ error: 'No valid messages supplied.' }, { status: 400 });
  }

  try {
    const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      }),
    });

    if (!aiResponse.ok) {
      console.error('AI provider error:', aiResponse.status);
      return NextResponse.json({ error: 'The assistant is unavailable right now.' }, { status: 502 });
    }

    const data = await aiResponse.json();
    const reply = data.choices?.[0]?.message?.content || 'No response available.';
    return NextResponse.json({ reply });
  } catch (error) {
    console.error('AI route error:', error);
    return NextResponse.json({ error: 'The assistant is unavailable right now.' }, { status: 502 });
  }
}
