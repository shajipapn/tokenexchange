import type { Metadata } from "next";
import "./globals.css";
import '@rainbow-me/rainbowkit/styles.css';
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Web3 Token Exchange - Swap Crypto with Ease",
  description: "A modern Web3 token exchange platform built with Next.js and blockchain technology",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
