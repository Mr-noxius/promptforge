import { NextResponse } from "next/server";

const templates = [
  { id: "website-builder", name: "Website Builder", category: "Development", description: "Plan a website's pages, design system, content and functionality." },
  { id: "image-prompt", name: "Image Prompt", category: "Creative", description: "Create detailed, model-aware image generation prompts." },
  { id: "video-prompt", name: "Video Prompt", category: "Creative", description: "Structure scenes, camera movement, timing and visual direction." }
];

export async function GET() {
  return NextResponse.json({ data: templates });
}
