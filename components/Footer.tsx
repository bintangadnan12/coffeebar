"use client";

import { motion } from "framer-motion";
import { WA_LINK, SHOPEEFOOD_LINK, GOFOOD_LINK, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/data";

const INFO = [
  {
    icon: "🕐",
    title: "Jam Operasional",
    lines: ["Senin – Sabtu: 07.00 – 22.00", "Minggu: 08.00 – 21.00 WIB"],
  },
  {
    icon: "📍",
    title: "Lokasi",
    lines: ["Jl. Raya Panyadap No. 83", "Majalaya, Kab. Bandung"],
  },
  {
    icon: "📲",
    title: "Kontak",
    lines: ["+62 823-1935-3075", "WA Only · Respon < 5 menit"],
  },
];

export function Footer() {
  return (
    <footer id="kontak" className="relative overflow-hidden" style={{ background: "#050A05" }}>
      {/* Green ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(45,106,45,0.18) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 py-16 md:py-20">
        {/* Hero CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-6xl md:text-7xl block mb-5">☕</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-ink mb-4 leading-tight">
            Hari Ini Belum Ngopi?
            <br />
            <span style={{ color: "#D4A843" }}>Kami Siap Melayani Anda!</span>
          </h2>
          <p className="text-muted text-sm mb-8 max-w-sm mx-auto">
            Datang langsung atau order online — kopi terbaik selalu siap untuk Anda.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-3 text-white font-bold px-8 py-4 rounded-full text-sm"
              style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)", boxShadow: "0 0 44px rgba(37,211,102,0.28)" }}
            >
              <span className="text-xl">💬</span>
              Chat via WhatsApp
            </motion.a>
            <motion.a
              href={SHOPEEFOOD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 rounded-full text-sm"
              style={{ background: "rgba(238,77,45,0.15)", border: "1px solid rgba(238,77,45,0.3)", color: "#EE4D2D" }}
            >
              🛒 ShopeeFood
            </motion.a>
            <motion.a
              href={GOFOOD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 rounded-full text-sm"
              style={{ background: "rgba(0,170,19,0.12)", border: "1px solid rgba(0,170,19,0.25)", color: "#00AA13" }}
            >
              🏍️ GoFood
            </motion.a>
          </div>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {INFO.map((info, i) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="glass rounded-xl p-5 text-center"
            >
              <span className="text-2xl block mb-2">{info.icon}</span>
              <div className="font-semibold text-ink text-sm mb-2">{info.title}</div>
              {info.lines.map((line) => (
                <div key={line} className="text-muted text-xs leading-relaxed">{line}</div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Social */}
        <div className="text-center mb-8">
          <p className="text-muted text-xs mb-3">Ikuti kami di Instagram untuk promo terbaru</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass-gold px-5 py-2.5 rounded-full text-sm font-semibold text-gold hover:text-gold-light transition-colors"
          >
            📸 {INSTAGRAM_HANDLE}
          </a>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted">
          <div>© {new Date().getFullYear()} CoffeeBar. All rights reserved.</div>
          <div className="font-semibold italic" style={{ color: "rgba(212,168,67,0.55)" }}>
            Specialty Coffee · Majalaya, Bandung ☕
          </div>
        </div>
      </div>
    </footer>
  );
}
