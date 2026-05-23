import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const answer = String(body.answer ?? "");
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const signals = ["risk", "coverage", "logs", "trace", "contract", "rollback", "metric", "owner", "tradeoff"].filter((word) => answer.toLowerCase().includes(word));
  const overall = Math.min(96, Math.max(42, 42 + Math.round(wordCount * 0.18) + signals.length * 4));

  return NextResponse.json({
    overall,
    signals,
    feedback: signals.length >= 4
      ? "Strong senior-level structure. Add measurable release criteria and post-incident prevention details."
      : "Add concrete telemetry, root-cause steps, ownership, and release-risk decision criteria.",
  });
}
