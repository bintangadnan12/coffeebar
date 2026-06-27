"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("coffeebar_loaded")) {
      setShow(false);
      return;
    }
    sessionStorage.setItem("coffeebar_loaded", "1");
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
        >
          {/* Outer gold ring */}
          <motion.div
            className="absolute w-28 h-28 rounded-full"
            style={{
              border: "1px solid rgba(212,168,67,0.15)",
              borderTopColor: "#D4A843",
              borderRightColor: "#D4A843",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
          {/* Inner green ring */}
          <motion.div
            className="absolute w-20 h-20 rounded-full"
            style={{
              border: "1px solid rgba(45,106,45,0.12)",
              borderBottomColor: "#2D6A2D",
              borderLeftColor: "#2D6A2D",
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          />

          {/* Center content */}
          <motion.div
            className="flex flex-col items-center gap-2 z-10"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <motion.span
              className="text-4xl"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              ☕
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="text-[10px] tracking-[0.35em] uppercase font-semibold text-gold"
            >
              CoffeeBar
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
