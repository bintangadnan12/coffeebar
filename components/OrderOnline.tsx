"use client";

import { motion } from "framer-motion";
import { SHOPEEFOOD_LINK, GOFOOD_LINK, WA_LINK } from "@/lib/data";

const PLATFORMS = [
  {
    name: "ShopeeFood",
    emoji: "🛒",
    desc: "Order lewat ShopeeFood — gratis ongkir dengan voucher tersedia tiap hari!",
    href: SHOPEEFOOD_LINK,
    color: "#EE4D2D",
    bg: "rgba(238,77,45,0.1)",
    border: "rgba(238,77,45,0.25)",
  },
  {
    name: "GoFood",
    emoji: "🏍️",
    desc: "Pesan via GoFood — driver GoJek siap antar kopi hangat langsung ke tangan Anda.",
    href: GOFOOD_LINK,
    color: "#00AA13",
    bg: "rgba(0,170,19,0.1)",
    border: "rgba(0,170,19,0.25)",
  },
  {
    name: "WhatsApp",
    emoji: "💬",
    desc: "Lebih suka ngobrol langsung? Chat kami di WhatsApp — respon kurang dari 5 menit.",
    href: WA_LINK,
    color: "#25D366",
    bg: "rgba(37,211,102,0.1)",
    border: "rgba(37,211,102,0.25)",
  },
];

export function OrderOnline() {
  return (
    <section id="order" className="py-20 md:py-28 px-5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-2">Order Online</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">
            Tidak Perlu <span style={{ color: "#D4A843" }}>Keluar Rumah</span>
          </h2>
          <p className="text-muted text-sm max-w-sm mx-auto">
            Nikmati kopi dan pastry kami langsung dari kenyamanan rumah Anda. Tiga cara mudah untuk memesan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLATFORMS.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }}
              className="rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer"
              style={{ background: p.bg, border: `1px solid ${p.border}` }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4"
                style={{ background: `${p.color}22`, border: `1px solid ${p.border}` }}
              >
                {p.emoji}
              </div>
              <h3 className="font-bold text-ink text-base mb-2">{p.name}</h3>
              <p className="text-muted text-xs leading-relaxed mb-5">{p.desc}</p>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full"
                style={{ background: p.color, color: "#fff" }}
              >
                Order Sekarang →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
