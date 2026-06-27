"use client";

import { motion } from "framer-motion";
import { WHY_US } from "@/lib/data";

export function WhyUs() {
  return (
    <section id="kenapa" className="py-20 md:py-28 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-2">Kenapa Kami</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">
            Lebih dari Sekadar <span style={{ color: "#D4A843" }}>Kopi Biasa</span>
          </h2>
          <p className="text-muted text-sm max-w-sm mx-auto">
            Kami percaya bahwa pengalaman terbaik ada pada detail yang paling kecil.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                style={{ background: "rgba(45,106,45,0.12)", border: "1px solid rgba(45,106,45,0.2)" }}
              >
                {item.icon}
              </div>
              <h3 className="font-bold text-ink text-sm mb-2">{item.title}</h3>
              <p className="text-muted text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
