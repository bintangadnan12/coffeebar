"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12" data-fade>
          <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-3">
            Testimoni
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-4">
            Kata Mereka yang{" "}
            <span style={{ color: "#D4A843" }}>Sudah Coba</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.id}
              data-card
              whileHover={{
                y: -5,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="glass rounded-2xl p-6 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <span key={si} className="text-gold text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted text-sm leading-relaxed italic flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-ink text-sm font-semibold">{t.name}</div>
                  <div className="text-muted text-xs">{t.handle}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
