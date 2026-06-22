"use client";

import { motion } from "framer-motion";

const STATS = [
  { val: "3+", label: "Tahun Pengalaman" },
  { val: "8+", label: "Varian Menu" },
  { val: "500+", label: "Pelanggan Puas" },
];

export function About() {
  return (
    <section id="tentang" className="py-20 md:py-28 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-[340px] mx-auto rounded-3xl glass overflow-hidden flex items-center justify-center">
              {/* Warm glow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 65%, rgba(193,51,51,0.18) 0%, transparent 65%)",
                }}
              />
              <motion.span
                className="text-[100px] relative z-10"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                🥟
              </motion.span>
              {/* Corner lanterns */}
              {["top-4 left-5", "top-4 right-5", "bottom-4 left-5", "bottom-4 right-5"].map((pos) => (
                <span key={pos} className={`absolute ${pos} text-xl opacity-25`}>
                  🏮
                </span>
              ))}
            </div>

            {/* Floating stat badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="absolute -bottom-3 -right-2 md:-right-8 glass-gold rounded-2xl px-5 py-4 text-center"
            >
              <div className="text-gold font-extrabold text-2xl">4.9 ★</div>
              <div className="text-muted text-xs mt-0.5">Rating Pelanggan</div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-3">
              Tentang Kami
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ink leading-tight mb-5">
              Dari Dapur Kecil,
              <br />
              <span style={{ color: "#D4A843" }}>Rasa yang Berbicara</span>
            </h2>
            <div className="space-y-3 text-muted text-sm leading-relaxed">
              <p>
                Dimsum Mas Adnan lahir dari kecintaan mendalam terhadap cita rasa dimsum yang autentik — yang terasa homemade, bukan produksi massal.
              </p>
              <p>
                Setiap dimsum dibuat langsung oleh Mas Adnan dengan bahan segar yang dibeli setiap pagi dari pasar. Tidak ada bahan yang disimpan lebih dari satu hari.
              </p>
              <p>
                Dari dapur penuh cinta ini, kami melayani ratusan pelanggan dengan satu janji:{" "}
                <strong className="text-ink font-semibold">kukus fresh, rasa juara, harga bersahabat.</strong>
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-8 pt-6 border-t border-white/8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-extrabold text-gold text-2xl">{s.val}</div>
                  <div className="text-muted text-xs mt-0.5 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
