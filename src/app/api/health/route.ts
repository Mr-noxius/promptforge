import { NextResponse } from "next/server";
import { getAvailableProviders } from "@/lib/ai/providers";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "PromptForge",
    providers: getAvailableProviders().map(({ id, label, configured }) => ({
      id, label, configured
    }))
  });
}
