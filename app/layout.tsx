import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { StoreProvider } from "@/hooks/useStore";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FUKREY MEN'S WEAR | Premium Men's Clothing & Footwear — Bijapur",
  description:
    "Shop curated men's shirts, t-shirts, selvedge denim, formal tailoring, sneakers, and leather footwear from Fukrey Men's Wear, Bijapur, Chhattisgarh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#333333]">
        <SmoothScrollProvider>
          <StoreProvider>{children}</StoreProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
