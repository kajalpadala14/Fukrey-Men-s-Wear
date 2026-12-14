import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { StoreProvider } from "@/hooks/useStore";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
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
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#171717]">
        <SmoothScrollProvider>
          <StoreProvider>{children}</StoreProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
