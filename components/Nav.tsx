"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WA_LINK } from "@/lib/data";

const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#tentang", label: "Tentang" },
  { href: "#kenapa", label: "Kenapa Kami" },
  { href: "#kontak", label: "Kontak" },
];

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 80);
      setScrolled(y > 24);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass" : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="text-2xl leading-none">🥟</span>
            <div className="leading-none">
              <span className="block font-extrabold text-gold text-sm tracking-tight">DIMSUM</span>
              <span className="block font-extrabold text-ink text-sm tracking-tight">MAS ADNAN</span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 text-sm text-muted">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-gold transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* CTA */}
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.94 }}
              className="hidden sm:inline-flex items-center gap-1.5 bg-crimson text-white text-xs px-4 py-2 rounded-full font-semibold hover:bg-crimson-light transition-colors"
            >
              📲 Pesan
            </motion.a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-ink p-1"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <div className="w-5 space-y-1">
                <span
                  className={`block h-0.5 bg-ink transition-all ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-ink transition-all ${mobileOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-ink transition-all ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-t border-white/8 px-5 py-5 md:hidden"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm text-muted hover:text-gold transition-colors border-b border-white/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 bg-crimson text-white text-sm py-3 rounded-full font-semibold"
            >
              📲 Pesan via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
