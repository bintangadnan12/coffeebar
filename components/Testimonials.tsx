"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-2">Testimoni</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">
            Kata Mereka yang <span style={{ color: "#D4A843" }}>Sudah Mencoba</span>
          </h2>
          <p className="text-muted text-sm max-w-sm mx-auto">
            Ribuan cangkir kopi, ratusan senyum puas — ini cerita mereka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass rounded-2xl p-6 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-gold text-sm">★</span>
                ))}
              </div>

              <p className="text-muted text-sm leading-relaxed flex-1 mb-5 italic">&ldquo;{t.text}&rdquo;</p>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-ink text-sm">{t.name}</div>
                  <div className="text-muted text-xs">{t.handle}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Maps note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center glass-gold rounded-2xl py-4 px-6"
        >
          <p className="text-gold text-xs font-semibold">
            ⭐ Rating bintang 5 di Google Maps · Tinggalkan review positif, dapat 1 cup Lemon Brizz gratis!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
