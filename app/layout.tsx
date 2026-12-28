import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
export const metadata: Metadata = {
  title: "A D M Tanim Tasnam — Full-Stack & AI Engineer",
  description: "Advanced portfolio of A D M Tanim Tasnam (ShadowLee11), Seoul-based full-stack & AI developer. 18 shipped projects: Redis from scratch, RAG, realtime systems.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${mono.variable}`}><body>{children}</body></html>;
}
