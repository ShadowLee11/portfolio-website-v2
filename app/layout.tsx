import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Tanim Tasnam Preetom — Full-Stack & AI Engineer",
  description: "Advanced portfolio of Tanim Tasnam Preetom (ShadowLee11), Seoul-based full-stack & AI developer. 18 shipped projects: Redis from scratch, RAG, realtime systems.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
