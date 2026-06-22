"use client";

import { motion } from "framer-motion";
import { WA_LINK } from "@/lib/data";

/* Steam wisp data: [width, height, left%, duration, delay, opacity] */
const WISPS: [number, number, number, number, number, number][] = [
  [4, 52, 38, 2.8, 0.0, 0.5],
  [3, 44, 46, 3.2, 0.7, 0.4],
  [5, 60, 52, 2.5, 1.3, 0.45],
  [3, 40, 58, 3.5, 0.4, 0.35],
  [4, 48, 43, 2.9, 1.8, 0.4],
];

const TITLE = ["DIMSUM", "MAS ADNAN"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-5 text-center"
    >
      {/* ── Background layers ─────────────────── */}
      <div className="absolute inset-0 bg-bg" />
      {/* Red glow at bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 50% 105%, rgba(193,51,51,0.28) 0%, transparent 65%)",
        }}
      />
      {/* Gold glint top-right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 35% 35% at 85% 12%, rgba(212,168,67,0.14) 0%, transparent 55%)",
        }}
      />
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Lantern accents ───────────────────── */}
      {[
        { side: "left-4 md:left-10", delay: 0.9 },
        { side: "right-4 md:right-10", delay: 1.1 },
      ].map(({ side, delay }) => (
        <motion.span
          key={side}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 0.45, y: 0 }}
          transition={{ delay, duration: 1 }}
          className={`absolute top-24 ${side} text-4xl md:text-5xl pointer-events-none`}
        >
          🏮
        </motion.span>
      ))}

      {/* ── Main content ──────────────────────── */}
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* Steam wisps — signature element */}
        <div className="relative h-14 mb-1">
          {WISPS.map(([w, h, left, dur, delay, opacity], i) => (
            <div
              key={i}
              className="steam-wisp"
              style={{
                width: w,
                height: h,
                left: `${left}%`,
                bottom: 0,
                background: `rgba(212,168,67,${opacity})`,
                animationDuration: `${dur}s`,
                animationDelay: `${delay}s`,
              }}
            />
          ))}
        </div>

        {/* Emoji + steam source */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-8xl mb-5"
          aria-hidden
        >
          🥟
        </motion.div>

        {/* Brand name — stagger per word */}
        <div className="mb-5">
          {TITLE.map((word, wi) => (
            <div key={word} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.65,
                  delay: 0.25 + wi * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`font-extrabold leading-none tracking-tight ${
                  wi === 0
                    ? "text-5xl md:text-7xl lg:text-8xl text-gold"
                    : "text-4xl md:text-6xl lg:text-7xl text-ink"
                }`}
              >
                {word}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Divider + tagline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.55 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold/40" />
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-semibold">
              Homemade · Kukus Fresh · Tanpa Pengawet
            </span>
            <div className="h-px w-10 bg-gold/40" />
          </div>
          <p className="text-muted text-sm md:text-base max-w-sm mx-auto leading-relaxed">
            Dari dapur Mas Adnan langsung ke meja makan Anda.
            <br className="hidden md:block" />
            Rasa nyata, harga bersahabat.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.55 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 bg-crimson text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide"
            style={{ boxShadow: "0 0 36px rgba(193,51,51,0.45)" }}
          >
            📲 Pesan Sekarang via WhatsApp
          </motion.a>
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 glass text-ink px-8 py-4 rounded-full font-semibold text-sm hover:border-gold/30 transition-colors"
          >
            Lihat Menu →
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-faint text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
