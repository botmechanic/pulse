import { NextResponse } from "next/server";
import { listPhoenixMarketsWithMarks } from "@/lib/phoenix";

/** Server proxy for Phoenix markets (avoids browser CORS when needed). */
export async function GET() {
  const markets = await listPhoenixMarketsWithMarks();
  return NextResponse.json({ markets });
}
