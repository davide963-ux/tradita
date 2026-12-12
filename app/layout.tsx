import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";

// latin-ext is required for Albanian ë / ç.
const display = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = Lora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MBRESA — Project Albania Experience",
  description:
    "Eksperienca autentike shqiptare në Tiranë: gatim tradicional, sofër shqiptare, histori dhe mikpritje si në kohët e vjetra.",
};

export const viewport: Viewport = {
  themeColor: "#7d1a17",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sq" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
