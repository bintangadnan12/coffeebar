"use client";

import { motion } from "framer-motion";
import { WA_LINK } from "@/lib/data";

const INFO = [
  {
    icon: "🕐",
    title: "Jam Operasional",
    lines: ["Senin – Sabtu: 07.00 – 21.00", "Minggu: 08.00 – 18.00 WIB"],
  },
  {
    icon: "📍",
    title: "Lokasi",
    lines: ["Jl. [Nama Jalan] No. XX", "Kel. [Nama Kelurahan], Kota [Nama]"],
  },
  {
    icon: "📲",
    title: "Kontak",
    lines: ["+62 823-1935-3075", "WA Only · Respon < 5 menit"],
  },
];

export function Footer() {
  return (
    <footer
      id="kontak"
      className="relative overflow-hidden"
      style={{ background: "#0A0907" }}
    >
      {/* Red ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(193,51,51,0.18) 0%, transparent 70%)",
        }}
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
          <span className="text-6xl md:text-7xl block mb-5">🥟</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-ink mb-4 leading-tight">
            Lapar? Mau Dimsum?
            <br />
            <span style={{ color: "#D4A843" }}>Chat Mas Adnan Sekarang!</span>
          </h2>
          <p className="text-muted text-sm mb-8 max-w-sm mx-auto">
            Pesan langsung via WhatsApp. Respon cepat, dimsum segera kukus untuk Anda.
          </p>
          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 text-white font-bold px-10 py-5 rounded-full text-base"
            style={{
              background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
              boxShadow: "0 0 44px rgba(37,211,102,0.32)",
            }}
          >
            <span className="text-2xl">💬</span>
            Chat &amp; Pesan Sekarang
          </motion.a>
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
                <div key={line} className="text-muted text-xs leading-relaxed">
                  {line}
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted">
          <div>© {new Date().getFullYear()} Dimsum Mas Adnan. All rights reserved.</div>
          <div className="font-semibold italic" style={{ color: "rgba(212,168,67,0.55)" }}>
            Kukus Fresh, Rasa Juara 🥟
          </div>
        </div>
      </div>
    </footer>
  );
}
