import { NextResponse } from "next/server";
import { z } from "zod";
import { generateSummary } from "@/lib/ai";

const schema = z.object({
  input: z.string().min(10)
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid prompt" }, { status: 400 });
  }

  const summary = await generateSummary(parsed.data.input);
  return NextResponse.json({ summary });
}
