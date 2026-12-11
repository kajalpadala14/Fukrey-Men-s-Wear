import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { StoreProvider } from "@/hooks/useStore";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${barlowCondensed.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#333333]">
        <SmoothScrollProvider>
          <StoreProvider>{children}</StoreProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
