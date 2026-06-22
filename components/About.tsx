"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_PHOTOS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { val: 3, suffix: "+", label: "Tahun Pengalaman" },
  { val: 8, suffix: "+", label: "Varian Menu" },
  { val: 500, suffix: "+", label: "Pelanggan Puas" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    el.textContent = "0" + suffix;

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        if (hasRun.current) return;
        hasRun.current = true;
        gsap.to({ val: 0 }, {
          val: to,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: function () {
            el.textContent = Math.round(this.targets()[0].val) + suffix;
          },
        });
      },
    });
  }, [to, suffix]);

  return <span ref={ref}>{to + suffix}</span>;
}

export function About() {
  return (
    <section id="tentang" className="py-20 md:py-28 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

          {/* ── Photo mosaic ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main large photo */}
            <div className="relative aspect-[4/5] max-w-[360px] mx-auto rounded-3xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
              <Image
                src={HERO_PHOTOS[0].src}
                alt={HERO_PHOTOS[0].alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 360px"
              />
              {/* Warm gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(17,16,16,0.55) 0%, transparent 50%)" }}
              />
            </div>

            {/* Floating second photo — bottom-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.28, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-6 -right-4 md:-right-10 w-36 h-28 rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: "2px solid rgba(212,168,67,0.25)" }}
            >
              <Image
                src={HERO_PHOTOS[1].src}
                alt={HERO_PHOTOS[1].alt}
                fill
                className="object-cover"
                sizes="144px"
              />
            </motion.div>

            {/* Floating third photo — top-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: -12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.42, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-4 -right-4 md:-right-8 w-28 h-24 rounded-2xl overflow-hidden shadow-xl"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <Image
                src={HERO_PHOTOS[2].src}
                alt={HERO_PHOTOS[2].alt}
                fill
                className="object-cover"
                sizes="112px"
              />
            </motion.div>

            {/* 4.9★ badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="absolute -bottom-3 left-0 md:-left-6 glass-gold rounded-2xl px-5 py-4 text-center z-10"
            >
              <div className="text-gold font-extrabold text-2xl">4.9 ★</div>
              <div className="text-muted text-xs mt-0.5">Rating Pelanggan</div>
            </motion.div>
          </motion.div>

          {/* ── Text ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-3" data-fade>
              Tentang Kami
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ink leading-tight mb-5" data-fade>
              Dari Dapur Kecil,
              <br />
              <span style={{ color: "#D4A843" }}>Rasa yang Berbicara</span>
            </h2>
            <div className="space-y-3 text-muted text-sm leading-relaxed" data-fade>
              <p>
                Dimsum Mas Adnan lahir dari kecintaan mendalam terhadap cita rasa dimsum autentik — yang terasa homemade, bukan produksi massal.
              </p>
              <p>
                Setiap dimsum dibuat langsung oleh Mas Adnan dengan bahan segar yang dibeli setiap pagi dari pasar. Tidak ada bahan yang disimpan lebih dari satu hari.
              </p>
              <p>
                Dari dapur penuh cinta ini, kami melayani ratusan pelanggan dengan satu janji:{" "}
                <strong className="text-ink font-semibold">kukus fresh, rasa juara, harga bersahabat.</strong>
              </p>
            </div>

            {/* Stats with counter animation */}
            <div className="flex gap-8 mt-8 pt-6 border-t border-white/[0.08]">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-extrabold text-gold text-2xl">
                    <CountUp to={s.val} suffix={s.suffix} />
                  </div>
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
