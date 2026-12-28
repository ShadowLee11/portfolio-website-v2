import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "A D M Tanim Tasnam — Full-Stack & AI Engineer",
  description: "Advanced portfolio of A D M Tanim Tasnam (ShadowLee11), Seoul-based full-stack & AI developer. 18 shipped projects: Redis from scratch, RAG, realtime systems.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
