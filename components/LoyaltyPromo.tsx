"use client";

import { motion } from "framer-motion";

const CUPS = Array.from({ length: 8 }, (_, i) => i);

export function LoyaltyPromo() {
  return (
    <section className="py-20 md:py-24 px-5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(45,106,45,0.15) 0%, rgba(212,168,67,0.08) 100%)",
            border: "1px solid rgba(45,106,45,0.25)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(212,168,67,0.07) 0%, transparent 70%)" }}
          />

          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
            {/* Left: text */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-3">
                Program Loyalitas
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-ink mb-4 leading-tight">
                Beli 8 Cup,
                <br />
                <span style={{ color: "#D4A843" }}>Dapat 1 Cup Gratis!</span>
              </h2>
              <p className="text-muted text-sm leading-relaxed mb-5 max-w-sm">
                Setiap transaksi offline akan dicap di kartu loyalitas Anda. Tunjukkan kartu ke tim kami saat bertransaksi — berlaku untuk semua menu kecuali promo.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center md:justify-start text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  Berlaku transaksi offline
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />
                  Bebas pilih menu apapun
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" />
                  Tidak berlaku untuk menu promo
                </span>
              </div>
            </div>

            {/* Right: loyalty card visual */}
            <div className="shrink-0">
              <div
                className="rounded-2xl p-6 text-center"
                style={{
                  background: "rgba(45,106,45,0.2)",
                  border: "1px solid rgba(212,168,67,0.2)",
                  minWidth: 220,
                }}
              >
                <p className="text-gold text-[9px] tracking-[0.3em] uppercase font-bold mb-4">Kartu Loyalitas</p>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {CUPS.map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                      style={{
                        background: i < 6 ? "rgba(45,106,45,0.4)" : "rgba(255,255,255,0.05)",
                        border: `1px solid ${i < 6 ? "rgba(45,106,45,0.5)" : "rgba(255,255,255,0.1)"}`,
                      }}
                    >
                      {i < 6 ? "☕" : "○"}
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-xl py-2 px-4 text-xs font-bold"
                  style={{ background: "rgba(212,168,67,0.15)", color: "#D4A843", border: "1px solid rgba(212,168,67,0.25)" }}
                >
                  ☕ FREE →
                </div>
                <p className="text-muted text-[10px] mt-3">6 / 8 — masih butuh 2 lagi!</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
