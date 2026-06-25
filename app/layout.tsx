import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Greenstones Coffee — Heritage Coffee Space di Surabaya",
  description:
    "Greenstones Coffee, coffee shop heritage minimalis di Genteng, Surabaya. Suasana tenang di gedung bersejarah, cocok untuk WFC & meeting klien.",
  keywords: [
    "coffee shop Surabaya", "cafe modern industrial Surabaya", "kopi Surabaya",
    "Greenstones Coffee Surabaya", "cafe estetik Surabaya",
  ],
  openGraph: {
    title: "Greenstones Coffee — Heritage Coffee Space",
    description: "Ruang kopi heritage di Genteng, Surabaya.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
