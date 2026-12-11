import { NextResponse } from "next/server";
import { PROMPT_TEMPLATES } from "@/lib/templates";

export async function GET() {
  const data = PROMPT_TEMPLATES.map(({ slug, name, category, short, description, outcome, deliverables }) => ({
    slug,
    name,
    category,
    short,
    description,
    outcome,
    deliverables
  }));

  return NextResponse.json({ data, count: data.length });
}
