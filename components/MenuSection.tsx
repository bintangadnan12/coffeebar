"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS, MenuCategory, formatIDR, WA_BASE } from "@/lib/data";
import { useCart } from "./CartContext";

type FilterCat = "Semua" | MenuCategory;
const CATS: { key: FilterCat; label: string; emoji: string }[] = [
  { key: "Semua", label: "Semua", emoji: "✨" },
  { key: "Hot Coffee", label: "Hot Coffee", emoji: "☕" },
  { key: "Iced Coffee", label: "Iced Coffee", emoji: "🧊" },
  { key: "Non Coffee", label: "Non Coffee", emoji: "🍵" },
  { key: "Pastry", label: "Pastry", emoji: "🥐" },
  { key: "Cheesecake", label: "Cheesecake", emoji: "🍰" },
];

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="text-center mb-10" data-fade>
      <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-2">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">{title}</h2>
      {sub && <p className="text-muted text-sm max-w-sm mx-auto">{sub}</p>}
    </div>
  );
}

function BadgeChip({ badge }: { badge: string }) {
  const style =
    badge === "Best Seller" ? { bg: "#D4A843", text: "#111010" }
    : badge === "Signature" || badge === "Eksklusif" ? { bg: "#2D6A2D", text: "#ffffff" }
    : badge === "Favorit" ? { bg: "#1E5FA8", text: "#ffffff" }
    : badge === "Viral" ? { bg: "#C13333", text: "#ffffff" }
    : badge === "Termurah" ? { bg: "#7A3D8A", text: "#ffffff" }
    : { bg: "#555", text: "#fff" };

  return (
    <span
      className="absolute top-3 right-3 text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full z-10"
      style={{ background: style.bg, color: style.text }}
    >
      {badge}
    </span>
  );
}

function MenuCard({ item }: { item: (typeof MENU_ITEMS)[number] }) {
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  const handleAdd = () => {
    add({ id: item.id, name: item.name, price: item.price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      layout
      data-card
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }}
      className="glass rounded-2xl overflow-hidden flex flex-col group cursor-default"
    >
      <div
        className="relative h-36 overflow-hidden"
        style={{
          background: imgError ? `linear-gradient(135deg, ${item.gradFrom} 0%, ${item.gradTo} 100%)` : undefined,
        }}
      >
        {!imgError ? (
          <Image
            src={item.photo}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-4xl">{item.emoji}</div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(8,15,8,0.7) 0%, transparent 55%)" }}
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "radial-gradient(circle at 50% 50%, rgba(212,168,67,0.1) 0%, transparent 70%)" }}
        />
        {item.badge && <BadgeChip badge={item.badge} />}
        <span
          className="absolute bottom-3 left-3 text-[8px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded-full"
          style={{ background: "rgba(0,0,0,0.55)", color: "rgba(212,168,67,0.85)", border: "1px solid rgba(212,168,67,0.2)" }}
        >
          {item.category}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-bold text-ink text-sm leading-snug">{item.name}</h3>
          <span className="text-gold font-extrabold text-sm shrink-0 whitespace-nowrap">{formatIDR(item.price)}</span>
        </div>
        <p className="text-muted text-xs leading-relaxed flex-1 mb-4">{item.desc}</p>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleAdd}
          className="block w-full text-center py-2.5 rounded-full text-xs font-semibold border transition-all duration-250"
          style={
            added
              ? { background: "#25D366", borderColor: "#25D366", color: "#fff" }
              : { borderColor: "rgba(45,106,45,0.45)", color: "#3D8A3D" }
          }
        >
          {added ? "✓ Ditambahkan!" : "+ Tambah ke Pesanan"}
        </motion.button>
      </div>
    </motion.article>
  );
}

export function MenuSection() {
  const [activeCat, setActiveCat] = useState<FilterCat>("Semua");

  const filtered = activeCat === "Semua" ? MENU_ITEMS : MENU_ITEMS.filter((x) => x.category === activeCat);

  return (
    <section id="menu" className="py-20 md:py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHead
          eyebrow="Menu Kami"
          title={<>Pilihan untuk <span style={{ color: "#D4A843" }}>Setiap Selera</span></>}
          sub="Dari kopi bold yang membangunkan jiwa hingga dessert manis yang memanjakan — semuanya ada di sini."
        />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATS.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveCat(cat.key)}
              whileTap={{ scale: 0.94 }}
              className="px-5 py-2 rounded-full text-xs font-bold tracking-wide border transition-all duration-200"
              style={
                activeCat === cat.key
                  ? { background: "#D4A843", borderColor: "#D4A843", color: "#111010" }
                  : { background: "transparent", borderColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.55)" }
              }
            >
              {cat.emoji} {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Order via WA note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-muted text-xs mb-3">Tambahkan ke keranjang lalu pesan sekarang</p>
          <a
            href={`${WA_BASE}${encodeURIComponent("Halo CoffeeBar, saya mau pesan dari menu")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-full text-sm font-semibold"
            style={{ background: "#2D6A2D", boxShadow: "0 0 24px rgba(45,106,45,0.35)" }}
          >
            📲 Konfirmasi Pesanan via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
