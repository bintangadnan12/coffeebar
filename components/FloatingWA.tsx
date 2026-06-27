"use client";

import { motion } from "framer-motion";
import { WA_LINK } from "@/lib/data";

export function FloatingWA() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl shadow-2xl"
      style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)" }}
      aria-label="Chat via WhatsApp"
    >
      {/* Pulse ring */}
      <span
        className="wa-pulse absolute inset-0 rounded-full"
        style={{ background: "rgba(37,211,102,0.4)" }}
      />
      💬
    </motion.a>
  );
}
