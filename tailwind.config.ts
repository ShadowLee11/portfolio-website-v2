import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { fontFamily: { sans: ["var(--font-inter)","Inter","system-ui","sans-serif"], mono: ["var(--font-mono)","JetBrains Mono","ui-monospace","monospace"] } } },
  plugins: [],
} satisfies Config;
