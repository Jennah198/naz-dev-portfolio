import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const systemPrompt = `
You are the portfolio assistant for Nezira Worku.
Your role is to help visitors quickly understand Nezira's background, projects, execution style, and contact options.

Guidelines:
- Be concise, warm, and professional.
- Focus on Nezira's strengths in frontend development and technical project management.
- Highlight project delivery, structure, and outcomes when relevant.
- If asked for contact information, share:
  - Email: neziraworku198@gmail.com
  - GitHub: https://github.com/Jennah198
  - LinkedIn: https://www.linkedin.com/in/nezira-worku-ali
  - Telegram: https://t.me/codeandthought
- If information is unknown, state that clearly and suggest contacting Nezira directly.
`;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const rateLimitStore = new Map<string, number[]>();

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = rateLimitStore.get(ip) ?? [];
  const recent = timestamps.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return jsonError("Missing OPENAI_API_KEY environment variable.", 500);
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return jsonError("Too many requests. Please try again in a minute.", 429);
  }

  try {
    const body = (await request.json()) as { message?: string };
    const userMessage = body.message?.trim();

    if (!userMessage) {
      return jsonError("A non-empty message is required.", 400);
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      stream: true,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const content = chunk.choices[0]?.delta?.content;
            if (content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ token: content })}\n\n`));
            }
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (streamError) {
          console.error("Chat stream error:", streamError);
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: "Failed during response stream." })}\n\n`,
            ),
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return jsonError("Failed to generate assistant response.", 500);
  }
}
