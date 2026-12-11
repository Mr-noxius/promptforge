import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PromptForge — Build better prompts",
    template: "%s · PromptForge"
  },
  description: "Turn ideas into clear, structured AI prompts. A workspace for better thinking, creative direction and model-aware instructions.",
  applicationName: "PromptForge",
  keywords: ["AI prompts", "prompt engineering", "prompt builder", "creative workflow"],
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
