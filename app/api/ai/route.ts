import { NextResponse } from "next/server";

/**
 * Lightweight AI assistance stub.
 * TODO: Swap in a real LLM (xAI / OpenAI) with market context + optional signals.
 * Keep responses clearly labeled as non-advice.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const mode = body.mode ?? "ask";

  if (mode === "market_summary" && body.market) {
    const yes = Number(body.market.yesPrice ?? 0.5);
    const lean = yes >= 0.55 ? "YES-leaning" : yes <= 0.45 ? "NO-leaning" : "roughly balanced";
    const summary = `${body.market.name} is currently ${lean} at ${(yes * 100).toFixed(1)}% YES. Time remaining and liquidity matter more than the mid alone — treat this as a framing aid, not advice.`;
    return NextResponse.json({
      summary,
      disclaimer: "Non-advice. For demo / hackathon scaffolding only.",
    });
  }

  const prompt = String(body.prompt ?? "");
  const message = prompt
    ? `Stub response for: “${prompt.slice(0, 160)}”. Wire /api/ai to your LLM of choice. Suggested size and edge alerts should stay optional and clearly labeled non-advice.`
    : "Send a prompt or market_summary payload.";

  return NextResponse.json({ message, summary: message });
}
