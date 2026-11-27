import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "RoJha Solutions — Websites, Android & iOS Apps, Site Fixes",
  description:
    "RoJha Solutions builds websites and Android & iOS apps on demand, and fixes broken websites fast. No team required — just a call.",
  openGraph: {
    title: "RoJha Solutions",
    description: "Websites, Android & iOS apps on demand. Broken site? We fix it.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
