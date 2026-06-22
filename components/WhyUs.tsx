"use client";

import { motion } from "framer-motion";
import { WHY_US } from "@/lib/data";

export function WhyUs() {
  return (
    <section
      id="kenapa"
      className="py-20 md:py-28 px-5"
      style={{
        background:
          "linear-gradient(180deg, #111010 0%, #16100E 50%, #111010 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-3">
            Kenapa Pilih Kami
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-4">
            Komitmen Kami <span style={{ color: "#D4A843" }}>untuk Kamu</span>
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto">
            Bukan sekadar dimsum — pengalaman makan yang aman, enak, dan memuaskan untuk seluruh keluarga.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {WHY_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                scale: 1.02,
                transition: { type: "spring", stiffness: 320, damping: 22 },
              }}
              className="glass rounded-2xl p-6 flex gap-5 items-start"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{
                  background: "rgba(193,51,51,0.1)",
                  border: "1px solid rgba(193,51,51,0.18)",
                }}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-ink text-sm mb-1.5">{item.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
