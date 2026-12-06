import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELIA DENTAL & MAXILLOFACIAL INSTITUTE",
  description:
    "NABH-accredited dental and maxillofacial care in Chennai, Bengaluru, and Hyderabad. Implants, aligners, and painless root canal treatment with transparent INR fees and 0% EMI.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${display.variable} ${mono.variable}`}>
      <body className="bg-alabaster font-sans text-base font-normal text-obsidian antialiased">{children}</body>
    </html>
  );
}
