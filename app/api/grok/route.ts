import { NextResponse } from "next/server";

/**
 * Optional Grok Bot proxy routes.
 *
 * GROK_BOT_TRIGGER: When a Pulse Watcher routine fires, the bot (or a cron
 * webhook) should POST here with { action: "digest", payload } so the app can
 * store / display the digest. Bots stay advisory — never hold keys or sign.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const action = body.action ?? "ping";

  if (action === "upsert_watcher") {
    return NextResponse.json({
      ok: true,
      stored: body.watcher ?? null,
      note: "Persisted in-memory only for scaffold. Connect to Grok Bot routine API.",
    });
  }

  if (action === "digest") {
    return NextResponse.json({
      ok: true,
      digest: body.payload ?? {
        title: "Pulse Watcher digest",
        bullets: ["No payload provided — returning stub."],
        source: "grok-bot",
      },
    });
  }

  return NextResponse.json({
    ok: true,
    action,
    message: "Grok Bot proxy alive",
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoints: ["POST upsert_watcher", "POST digest"],
  });
}
