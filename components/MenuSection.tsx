"use client";

import { motion } from "framer-motion";
import { FOOD_MENU, DRINK_MENU, formatIDR, WA_BASE } from "@/lib/data";

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="text-center mb-10"
    >
      <p className="text-gold text-[10px] tracking-[0.38em] uppercase font-semibold mb-2">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">{title}</h2>
      {sub && <p className="text-muted text-sm max-w-sm mx-auto">{sub}</p>}
    </motion.div>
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
      className="absolute top-3 right-3 text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full"
      style={{ background: style.bg, color: style.text }}
    >
      {badge}
    </span>
  );
}

function FoodCard({
  item,
  delay,
}: {
  item: (typeof FOOD_MENU)[number];
  delay: number;
}) {
  const waMsg = encodeURIComponent(`Halo Mas Adnan, saya mau pesan ${item.name}`);
  const waUrl = `${WA_BASE}${waMsg}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.48, delay }}
      whileHover={{
        y: -5,
        transition: { type: "spring", stiffness: 320, damping: 22 },
      }}
      className="glass rounded-2xl overflow-hidden flex flex-col group"
    >
      {/* Card top — emoji on gradient */}
      <div
        className="relative h-32 flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${item.from} 0%, ${item.to} 100%)` }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(212,168,67,0.07) 0%, transparent 70%)",
          }}
        />
        <motion.span
          whileHover={{ scale: 1.15, rotate: 6 }}
          transition={{ type: "spring", stiffness: 350 }}
          className="text-5xl select-none"
        >
          {item.emoji}
        </motion.span>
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

function DrinkCard({
  item,
  delay,
}: {
  item: (typeof DRINK_MENU)[number];
  delay: number;
}) {
  const waMsg = encodeURIComponent(`Halo Mas Adnan, saya mau pesan ${item.name}`);
  const waUrl = `${WA_BASE}${waMsg}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.44, delay }}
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
          title={
            <>
              Menu Andalan <span style={{ color: "#D4A843" }}>Kami</span>
            </>
          }
          sub="Semua dibuat fresh, dikukus saat kamu pesan. Kualitas nyata, harga bersahabat."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-20">
          {FOOD_MENU.map((item, i) => (
            <FoodCard key={item.id} item={item} delay={i * 0.06} />
          ))}
        </div>

        {/* Drinks */}
        <SectionHead
          eyebrow="Menu Minuman"
          title={
            <>
              Minuman <span style={{ color: "#D4A843" }}>Segar</span>
            </>
          }
          sub="Pelengkap sempurna untuk menikmati dimsum Anda."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DRINK_MENU.map((item, i) => (
            <DrinkCard key={item.id} item={item} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}
