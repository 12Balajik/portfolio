import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Balaji Kommuru | Cinematic UX Portfolio",
  description: "Premium immersive portfolio for Balaji Kommuru, UI/UX Designer and product design specialist."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-void font-sans text-white antialiased`}>{children}</body>
    </html>
  );
}
