import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELIA DENTAL & MAXILLOFACIAL INSTITUTE",
  description:
    "NABH-accredited dental and maxillofacial care in Chennai, Bengaluru, and Hyderabad. Implants, aligners, and painless root canal treatment with transparent INR fees and 0% EMI.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="bg-alabaster font-sans text-obsidian antialiased">{children}</body>
    </html>
  );
}
