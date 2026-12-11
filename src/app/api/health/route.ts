import { NextResponse } from "next/server";
import { PROMPT_TEMPLATES } from "@/lib/templates";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "PromptForge",
    engine: {
      name: "PromptForge specialist compiler",
      mode: "deterministic-prototype",
      trainedModelAvailable: false
    },
    templates: {
      count: PROMPT_TEMPLATES.length,
      slugs: PROMPT_TEMPLATES.map((template) => template.slug)
    }
  });
}
