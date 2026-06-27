"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "./CartContext";
import { formatIDR } from "@/lib/data";

export function MiniCart() {
  const { items, add, remove, clear, total, count, sendToWA } = useCart();
  const [open, setOpen] = useState(false);

  if (count === 0 && !open) return null;

  return (
    <>
      {/* ── Floating cart button ── */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-5 z-40 flex items-center gap-2 text-white text-sm font-bold px-4 py-3 rounded-full shadow-lg"
        style={{
          background: "linear-gradient(135deg, #C13333 0%, #8B1A1A 100%)",
          boxShadow: "0 0 32px rgba(193,51,51,0.45)",
          display: count === 0 ? "none" : "flex",
        }}
      >
        🛒
        <span className="w-5 h-5 bg-gold text-[#111010] text-[10px] font-extrabold rounded-full flex items-center justify-center">
          {count}
        </span>
        Pesanan
      </motion.button>

      {/* ── Drawer ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm flex flex-col"
              style={{ background: "#141210" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
                <h2 className="font-extrabold text-ink text-lg">🛒 Pesanan Saya</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="text-muted hover:text-ink transition-colors text-xl leading-none"
                >
                  ✕
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                {items.length === 0 ? (
                  <p className="text-muted text-sm text-center mt-10">Keranjang kosong</p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="glass rounded-xl p-3 flex items-center gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-ink font-semibold text-sm truncate">{item.name}</div>
                        <div className="text-gold text-xs font-bold">{formatIDR(item.price)}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => remove(item.id)}
                          className="w-7 h-7 rounded-full border border-white/15 text-muted hover:border-crimson hover:text-crimson transition-colors text-sm flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="text-ink font-bold text-sm w-4 text-center">{item.qty}</span>
                        <button
                          onClick={() => add(item)}
                          className="w-7 h-7 rounded-full border border-white/15 text-muted hover:border-gold hover:text-gold transition-colors text-sm flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-5 py-5 border-t border-white/8 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted text-sm">Total</span>
                    <span className="text-gold font-extrabold text-lg">{formatIDR(total)}</span>
                  </div>
                  <button
                    onClick={() => { sendToWA(); setOpen(false); }}
                    className="w-full py-4 rounded-full font-bold text-white text-sm flex items-center justify-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                      boxShadow: "0 0 28px rgba(37,211,102,0.3)",
                    }}
                  >
                    💬 Kirim Semua ke WhatsApp
                  </button>
                  <button
                    onClick={clear}
                    className="w-full py-2 text-muted text-xs hover:text-crimson transition-colors"
                  >
                    Hapus semua
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
