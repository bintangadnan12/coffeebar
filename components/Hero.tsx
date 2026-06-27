"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WA_LINK } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const WISPS: [number, number, number, number, number, number][] = [
  [4, 52, 38, 2.8, 0.0, 0.5],
  [3, 44, 46, 3.2, 0.7, 0.4],
  [5, 60, 52, 2.5, 1.3, 0.45],
  [3, 40, 58, 3.5, 0.4, 0.35],
  [4, 48, 43, 2.9, 1.8, 0.4],
  [2, 36, 35, 3.1, 2.4, 0.3],
];

const LETTERS_1 = "COFFEE".split("");
const LETTERS_2 = "BAR".split("");

const HOURS: Record<number, { open: number; close: number } | null> = {
  0: { open: 8, close: 21 },
  1: { open: 7, close: 22 },
  2: { open: 7, close: 22 },
  3: { open: 7, close: 22 },
  4: { open: 7, close: 22 },
  5: { open: 7, close: 22 },
  6: { open: 7, close: 22 },
};

function useCountdown() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    function compute() {
      const now = new Date();
      const day = now.getDay();
      const h = now.getHours();
      const m = now.getMinutes();
      const todayHours = HOURS[day];

      if (!todayHours) {
        setLabel("Tutup hari ini");
        return;
      }

      const { open, close } = todayHours;
      const nowMins = h * 60 + m;
      const openMins = open * 60;
      const closeMins = close * 60;

      if (nowMins < openMins) {
        const diff = openMins - nowMins;
        setLabel(`Buka pukul ${open}.00 · ${diff >= 60 ? `${Math.floor(diff / 60)} jam lagi` : `${diff} menit lagi`}`);
      } else if (nowMins < closeMins) {
        const diff = closeMins - nowMins;
        const hrs = Math.floor(diff / 60);
        const mins = diff % 60;
        setLabel(
          `Buka s.d. ${close}.00 · Sisa ${hrs > 0 ? `${hrs} jam ${mins > 0 ? `${mins} mnt` : ""}` : `${mins} mnt`}`
        );
      } else {
        setLabel("Sudah tutup hari ini · Buka besok pukul 07.00");
      }
    }

    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  return label;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLAnchorElement>(null);
  const countdown = useCountdown();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (videoRef.current && sectionRef.current) {
        gsap.to(videoRef.current, {
          yPercent: 25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (overlayRef.current && sectionRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0.75,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "50% top",
            scrub: true,
          },
        });
      }

      const magnets = [waRef.current, menuRef.current].filter(Boolean) as HTMLElement[];
      magnets.forEach((el) => {
        const handleMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) * 0.22;
          const dy = (e.clientY - cy) * 0.22;
          gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: "power2.out" });
        };
        const handleLeave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1,0.5)" });
        };
        el.addEventListener("mousemove", handleMove);
        el.addEventListener("mouseleave", handleLeave);
        return () => {
          el.removeEventListener("mousemove", handleMove);
          el.removeEventListener("mouseleave", handleLeave);
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-5 text-center"
    >
      {/* Background video */}
      <div className="absolute inset-0 scale-110" style={{ transformOrigin: "center center" }}>
        <video
          ref={videoRef}
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          opacity: 0.6,
          background: "linear-gradient(to bottom, rgba(8,15,8,0.75) 0%, rgba(8,15,8,0.88) 60%, rgba(8,15,8,0.98) 100%)",
        }}
      />
      {/* Green ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 90% 55% at 50% 105%, rgba(45,106,45,0.3) 0%, transparent 65%)",
        }}
      />
      {/* Gold glint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 35% 35% at 85% 12%, rgba(212,168,67,0.14) 0%, transparent 55%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* Steam wisps */}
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

        {/* Emoji */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-8xl mb-5"
          aria-hidden
        >
          ☕
        </motion.div>

        {/* Brand name */}
        <div className="mb-5">
          <div className="overflow-hidden flex justify-center gap-[0.03em] mb-0.5">
            {LETTERS_1.map((char, i) => (
              <motion.span
                key={`c-${i}`}
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.055, ease: [0.16, 1, 0.3, 1] }}
                className="font-extrabold leading-none tracking-tight text-5xl md:text-7xl lg:text-8xl text-gold inline-block"
              >
                {char}
              </motion.span>
            ))}
          </div>
          <div className="overflow-hidden flex justify-center gap-[0.02em]">
            {LETTERS_2.map((char, i) => (
              <motion.span
                key={`b-${i}`}
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.45 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="font-extrabold leading-none tracking-tight text-4xl md:text-6xl lg:text-7xl text-ink inline-block"
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.55 }}
          className="mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold/40" />
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-semibold">
              Specialty Coffee · Fresh Pastry · Premium Cheesecake
            </span>
            <div className="h-px w-10 bg-gold/40" />
          </div>
          <p className="text-muted text-sm md:text-base max-w-sm mx-auto leading-relaxed">
            Di mana setiap cangkir bercerita dan setiap momen jadi lebih bermakna.
            <br className="hidden md:block" />
            Kopi terbaik, suasana paling cozy.
          </p>
        </motion.div>

        {/* Live countdown */}
        {countdown && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.45 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-gold/25"
            style={{ background: "rgba(212,168,67,0.08)" }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gold text-xs font-semibold tracking-wide">{countdown}</span>
          </motion.div>
        )}

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.55 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            ref={waRef}
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide select-none"
            style={{ background: "#2D6A2D", boxShadow: "0 0 40px rgba(45,106,45,0.5), 0 4px 16px rgba(0,0,0,0.3)" }}
          >
            📲 Pesan Sekarang via WhatsApp
          </a>
          <a
            ref={menuRef}
            href="#menu"
            className="inline-flex items-center justify-center gap-2 glass text-ink px-8 py-4 rounded-full font-semibold text-sm hover:border-gold/30 transition-colors select-none"
          >
            Lihat Menu →
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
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
