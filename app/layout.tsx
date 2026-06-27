import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CoffeeBar — Kopi Spesial, Suasana Nyaman",
  description: "CoffeeBar menyajikan kopi pilihan dengan latte art cantik, pastry segar, dan cheesecake premium. Order via ShopeeFood, GoFood, atau langsung ke tempat kami di Majalaya.",
  keywords: ["coffee", "kopi", "coffeebar", "latte", "cappuccino", "majalaya", "bandung"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
