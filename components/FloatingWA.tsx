"use client";

import { motion } from "framer-motion";
import { WA_LINK } from "@/lib/data";

export function FloatingWA() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.8, type: "spring", stiffness: 180, damping: 18 }}
      className="fixed bottom-6 right-5 md:bottom-8 md:right-8 z-50"
    >
      {/* Pulse rings */}
      <div
        className="wa-pulse absolute inset-0 rounded-full"
        style={{ background: "rgba(37,211,102,0.22)" }}
      />
      <div
        className="wa-pulse absolute inset-0 rounded-full"
        style={{ background: "rgba(37,211,102,0.12)", animationDelay: "0.9s" }}
      />

      <motion.a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.88 }}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white text-2xl md:text-3xl"
        style={{
          background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
          boxShadow: "0 6px 28px rgba(37,211,102,0.45)",
        }}
        aria-label="Pesan via WhatsApp"
      >
        💬
      </motion.a>
    </motion.div>
  );
}
