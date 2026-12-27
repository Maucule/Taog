import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import "./landing.css";

const display = Anton({ subsets: ["latin"], variable: "--font-display", weight: "400" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Taog ",
  description: "A presentation system for independent labels and the next thing they make.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
