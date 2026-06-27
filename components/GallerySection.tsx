"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&q=85", alt: "Latte art cantik dalam cangkir keramik" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop&q=85", alt: "Cappuccino dengan foam susu sempurna" },
  { src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop&q=85", alt: "Croissant almon renyah keemasan" },
  { src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&h=600&fit=crop&q=85", alt: "Cheesecake creamy berlapis sempurna" },
  { src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop&q=85", alt: "Iced Latte segar dengan es batu" },
  { src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop&q=85", alt: "Cheesecake matcha premium" },
  { src: "https://images.unsplash.com/photo-1593443320739-77f74939d0da?w=800&h=600&fit=crop&q=85", alt: "Iced Arjasari dengan caramel drizzle" },
  { src: "https://images.unsplash.com/photo-1549903072-7e6e0bedb7fb?w=800&h=600&fit=crop&q=85", alt: "Croissant chocolate lumer di dalam" },
  { src: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=800&h=600&fit=crop&q=85", alt: "Matcha latte hangat menenangkan jiwa" },
];

export function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + PHOTOS.length) % PHOTOS.length));
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % PHOTOS.length));

  return (
    <section id="galeri" className="py-20 md:py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-2">Galeri</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">
            Indah untuk <span style={{ color: "#D4A843" }}>Dipandang</span>
          </h2>
          <p className="text-muted text-sm max-w-sm mx-auto">Setiap menu kami layak difoto — klik untuk memperbesar.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {PHOTOS.map((photo, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setLightbox(i)}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-zoom-in"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.45)" }}
              >
                <span className="text-white text-2xl">🔍</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)" }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-2xl overflow-hidden"
              style={{ maxHeight: "80vh" }}
            >
              <Image
                src={PHOTOS[lightbox].src}
                alt={PHOTOS[lightbox].alt}
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-5 py-3"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)" }}
              >
                <p className="text-white text-sm font-medium">{PHOTOS[lightbox].alt}</p>
              </div>
            </motion.div>

            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass text-ink font-bold flex items-center justify-center hover:text-gold transition-colors"
            >
              ‹
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass text-ink font-bold flex items-center justify-center hover:text-gold transition-colors"
            >
              ›
            </button>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full glass text-muted hover:text-ink transition-colors flex items-center justify-center text-sm"
            >
              ✕
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
              {PHOTOS.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{ background: i === lightbox ? "#D4A843" : "rgba(255,255,255,0.3)" }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
