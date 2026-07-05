import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateSummary(input: string) {
  if (!process.env.OPENAI_API_KEY) {
    return "AI key not configured yet. Add OPENAI_API_KEY in .env.local.";
  }

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You are an agriculture trade assistant. Summarize operational data in concise actionable bullets."
      },
      { role: "user", content: input }
    ]
  });

  return response.choices[0]?.message?.content ?? "No summary generated.";
}
