import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ScentBazaar PK | Premium Original Imported Perfumes in Pakistan",
  description: "Shop 100% original imported luxury perfumes in Pakistan. Free nationwide shipping, Cash on Delivery (COD) available, and secure mobile wallets like JazzCash, Easypaisa, NayaPay, and SadaPay.",
  keywords: "Buy perfumes online in Pakistan, Original perfumes Pakistan, Best fragrance store Pakistan, COD perfumes PK, Dior, Creed, YSL, Chanel perfumes Pakistan",
  openGraph: {
    title: "ScentBazaar PK | Premium Luxury Perfumes",
    description: "Explore Dior, Creed, YSL, and Chanel luxury fragrance collections. 100% authentic scents, COD nationwide.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-beige text-brand-black selection:bg-brand-gold selection:text-brand-black">
        {children}
      </body>
    </html>
  );
}
