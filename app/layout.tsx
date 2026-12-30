import type { Metadata } from "next";
import { Special_Elite } from "next/font/google"; // 👈 import the font
import "./globals.css";

const specialElite = Special_Elite({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-special-elite", // optional if you want it in Tailwind theme
});

export const metadata: Metadata = {
  title: "Dženan Ramić – Portfolio",
  description: "Web aplikacije i stranice Dženana Ramića",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs">
      <body className={`${specialElite.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
