import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        muted: "#737373",
        canvas: "#f7f8fa",
        line: "#e9eaee",
        brand: "#6558e8"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(20, 20, 40, 0.045)"
      }
    }
  },
  plugins: []
};

export default config;
