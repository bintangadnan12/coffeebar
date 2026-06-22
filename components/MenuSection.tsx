"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FOOD_MENU, DRINK_MENU, formatIDR, WA_BASE } from "@/lib/data";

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
    badge === "Premium"
      ? { bg: "#D4A843", text: "#111010" }
      : badge === "Best Seller"
      ? { bg: "#C13333", text: "#ffffff" }
      : { bg: "#1E5FA8", text: "#ffffff" };

  return (
    <span
      className="absolute top-3 right-3 text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full z-10"
      style={{ background: style.bg, color: style.text }}
    >
      {badge}
    </span>
  );
}

function FoodCard({ item }: { item: (typeof FOOD_MENU)[number] }) {
  const [imgError, setImgError] = useState(false);
  const waMsg = encodeURIComponent(`Halo Mas Adnan, saya mau pesan ${item.name}`);
  const waUrl = `${WA_BASE}${waMsg}`;

  return (
    <motion.article
      data-card
      whileHover={{
        y: -6,
        transition: { type: "spring", stiffness: 320, damping: 22 },
      }}
      className="glass rounded-2xl overflow-hidden flex flex-col group cursor-default"
    >
      {/* Card photo */}
      <div
        className="relative h-36 overflow-hidden"
        style={{
          background: imgError
            ? `linear-gradient(135deg, ${item.gradFrom} 0%, ${item.gradTo} 100%)`
            : undefined,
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
          <div className="absolute inset-0 flex items-center justify-center text-4xl">
            {item.emoji}
          </div>
        )}
        {/* Image overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(17,16,16,0.7) 0%, transparent 55%)" }}
        />
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(212,168,67,0.1) 0%, transparent 70%)",
          }}
        />
        {item.badge && <BadgeChip badge={item.badge} />}
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-bold text-ink text-sm leading-snug">{item.name}</h3>
          <span className="text-gold font-extrabold text-sm shrink-0 whitespace-nowrap">
            {formatIDR(item.price)}
          </span>
        </div>
        <p className="text-muted text-xs leading-relaxed flex-1 mb-4">{item.desc}</p>
        <motion.a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.96 }}
          className="block w-full text-center py-2.5 rounded-full text-xs font-semibold border border-crimson/35 text-crimson hover:bg-crimson hover:text-white hover:border-crimson transition-all duration-250"
        >
          Pesan Sekarang
        </motion.a>
      </div>
    </motion.article>
  );
}

function DrinkCard({ item }: { item: (typeof DRINK_MENU)[number] }) {
  const waMsg = encodeURIComponent(`Halo Mas Adnan, saya mau pesan ${item.name}`);
  const waUrl = `${WA_BASE}${waMsg}`;

  return (
    <motion.div
      data-card
      whileHover={{
        y: -3,
        transition: { type: "spring", stiffness: 320, damping: 22 },
      }}
      className="glass rounded-xl p-4 flex items-center gap-4"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        {item.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-ink text-sm truncate">{item.name}</div>
        <div className="text-gold font-bold text-sm">{formatIDR(item.price)}</div>
      </div>
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.88 }}
        className="shrink-0 w-8 h-8 rounded-full border border-crimson/35 flex items-center justify-center text-crimson hover:bg-crimson hover:text-white hover:border-crimson transition-all text-xs"
      >
        →
      </motion.a>
    </motion.div>
  );
}

export function MenuSection() {
  return (
    <section id="menu" className="py-20 md:py-28 px-5">
      <div className="max-w-6xl mx-auto">
        {/* Food */}
        <SectionHead
          eyebrow="Menu Makanan"
          title={<>Menu Andalan <span style={{ color: "#D4A843" }}>Kami</span></>}
          sub="Semua dibuat fresh, dikukus saat kamu pesan. Kualitas nyata, harga bersahabat."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-20">
          {FOOD_MENU.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>

        {/* Drinks */}
        <SectionHead
          eyebrow="Menu Minuman"
          title={<>Minuman <span style={{ color: "#D4A843" }}>Segar</span></>}
          sub="Pelengkap sempurna untuk menikmati dimsum Anda."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DRINK_MENU.map((item) => (
            <DrinkCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
