import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dimsum Mas Adnan — Kukus Fresh Setiap Hari",
  description:
    "Dimsum homemade berkualitas premium, kukus fresh setiap hari. Siomay, Hakau, Lumpia Udang, Mentai, dan banyak lagi. Pesan via WhatsApp sekarang!",
  keywords:
    "dimsum, siomay ayam, hakau udang, lumpia udang, dimsum mentai, dimsum homemade, pesan dimsum",
  openGraph: {
    title: "Dimsum Mas Adnan",
    description: "Dimsum homemade kukus fresh setiap hari. Tanpa pengawet, bahan pilihan.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={font.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
