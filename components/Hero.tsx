"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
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

const LETTERS_1 = "DIMSUM".split("");
const LETTERS_2 = "MAS ADNAN".split("");

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Background parallax — image drifts up as user scrolls ── */
      if (bgImageRef.current && sectionRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      /* ── Overlay darkens slightly on scroll ── */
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

      /* ── Magnetic CTA buttons ── */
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
      {/* ── Background photo (parallax) ──────── */}
      <div ref={bgImageRef} className="absolute inset-0 scale-110" style={{ transformOrigin: "center center" }}>
        <Image
          src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1400&h=900&fit=crop&q=85"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* ── Overlay layers ───────────────────── */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          opacity: 0.6,
          background: "linear-gradient(to bottom, rgba(17,16,16,0.72) 0%, rgba(17,16,16,0.85) 60%, rgba(17,16,16,0.98) 100%)",
        }}
      />
      {/* Red glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 90% 55% at 50% 105%, rgba(193,51,51,0.35) 0%, transparent 65%)",
        }}
      />
      {/* Gold glint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 35% 35% at 85% 12%, rgba(212,168,67,0.16) 0%, transparent 55%)",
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
          animate={{ opacity: 0.55, y: 0 }}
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

        {/* Emoji source */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-8xl mb-5"
          aria-hidden
        >
          🥟
        </motion.div>

        {/* Brand name — per-letter stagger */}
        <div className="mb-5">
          {/* DIMSUM */}
          <div className="overflow-hidden flex justify-center gap-[0.03em] mb-0.5">
            {LETTERS_1.map((char, i) => (
              <motion.span
                key={`d-${i}`}
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + i * 0.055,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-extrabold leading-none tracking-tight text-5xl md:text-7xl lg:text-8xl text-gold inline-block"
              >
                {char}
              </motion.span>
            ))}
          </div>
          {/* MAS ADNAN */}
          <div className="overflow-hidden flex justify-center gap-[0.02em]">
            {LETTERS_2.map((char, i) => (
              <motion.span
                key={`m-${i}`}
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.35 + i * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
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
          className="mb-9"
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
          transition={{ delay: 1.05, duration: 0.55 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            ref={waRef}
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-crimson text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide select-none"
            style={{ boxShadow: "0 0 40px rgba(193,51,51,0.5), 0 4px 16px rgba(0,0,0,0.3)" }}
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
