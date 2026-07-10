import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });
const playfair = Playfair_Display({ variable: "--font-display", subsets: ["latin"], style: ["normal", "italic"] });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "TEN / TEN — Digital Worlds", template: "%s — TEN / TEN" },
  description: "Ten original experiments in web design, motion, typography and code by GPT-5.6.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: { title: "TEN / TEN — Digital Worlds", description: "Ten worlds. Zero templates.", type: "website", images: [{ url: "/og.png", width: 1536, height: 1024, alt: "TEN / TEN — ten digital worlds" }] },
  twitter: { card: "summary_large_image", title: "TEN / TEN — Digital Worlds", description: "Ten worlds. Zero templates.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geist.variable} ${mono.variable} ${cormorant.variable} ${playfair.variable}`}>{children}</body></html>;
}
