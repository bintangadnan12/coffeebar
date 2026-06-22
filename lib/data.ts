export const WA_NUMBER = "6282319353075";
export const WA_BASE = `https://wa.me/${WA_NUMBER}?text=`;
export const WA_LINK = `${WA_BASE}${encodeURIComponent("Halo Mas Adnan, saya mau pesan dimsum")}`;

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(n);

export const FOOD_MENU = [
  {
    id: 1,
    name: "Siomay Ayam",
    price: 18000,
    emoji: "🥟",
    desc: "Siomay lembut isi ayam cincang pilihan, dikukus sempurna hingga kenyal merata",
    badge: null as string | null,
    from: "#3B1E14",
    to: "#2A1410",
  },
  {
    id: 2,
    name: "Hakau Udang",
    price: 22000,
    emoji: "🦐",
    desc: "Kulit transparan tipis kenyal, isi udang segar premium pilihan yang baru datang",
    badge: "Best Seller" as string | null,
    from: "#1E1435",
    to: "#140F2A",
  },
  {
    id: 3,
    name: "Lumpia Udang",
    price: 20000,
    emoji: "🌯",
    desc: "Kulit lumpia renyah keemasan, isi campuran udang segar dan sayuran crisp",
    badge: null as string | null,
    from: "#2E2010",
    to: "#1E1508",
  },
  {
    id: 4,
    name: "Kaki Naga",
    price: 25000,
    emoji: "🍗",
    desc: "Bola daging ayam dililitkan di tulang, digoreng hingga keemasan dan gurih sempurna",
    badge: null as string | null,
    from: "#2A1A0E",
    to: "#1A0E06",
  },
  {
    id: 5,
    name: "Dimsum Mentai",
    price: 35000,
    emoji: "✨",
    desc: "Dimsum kukus premium dengan topping saus mentai keju yang creamy, lumer saat dimakan",
    badge: "Premium" as string | null,
    from: "#2A2010",
    to: "#1A1408",
  },
  {
    id: 6,
    name: "Pangsit Goreng",
    price: 15000,
    emoji: "🍤",
    desc: "Kulit pangsit digoreng crispy sempurna, isi campuran ayam dan udang yang gurih",
    badge: null as string | null,
    from: "#1E1C14",
    to: "#14120A",
  },
  {
    id: 7,
    name: "Siomay Jumbo",
    price: 28000,
    emoji: "🥟",
    desc: "Porsi 3x lebih besar dari biasa — kenyang, puas, harga tetap bersahabat",
    badge: "Jumbo" as string | null,
    from: "#1A1428",
    to: "#10091A",
  },
  {
    id: 8,
    name: "Bakpao Mini",
    price: 18000,
    emoji: "🍮",
    desc: "Roti kukus fluffy dan lembut, tersedia isian cokelat, kacang hijau, atau ayam BBQ",
    badge: null as string | null,
    from: "#221618",
    to: "#16100E",
  },
] as const;

export const DRINK_MENU = [
  { id: 1, name: "Es Teh Manis", price: 5000, emoji: "🍵" },
  { id: 2, name: "Es Jeruk", price: 7000, emoji: "🍊" },
  { id: 3, name: "Teh Tarik", price: 8000, emoji: "🧋" },
  { id: 4, name: "Es Lemon Tea", price: 8000, emoji: "🍋" },
  { id: 5, name: "Kopi Susu", price: 10000, emoji: "☕" },
  { id: 6, name: "Air Mineral", price: 3000, emoji: "💧" },
] as const;

export const WHY_US = [
  {
    icon: "🌿",
    title: "Bahan Fresh Setiap Hari",
    desc: "Belanja ke pasar setiap pagi. Tidak ada bahan yang dipakai lebih dari satu hari — dijamin segar.",
  },
  {
    icon: "🚫",
    title: "Tanpa Pengawet & MSG Berlebih",
    desc: "100% bebas pengawet buatan dan pewarna sintetis. Aman untuk anak-anak dan keluarga.",
  },
  {
    icon: "🧼",
    title: "Dapur Higienis",
    desc: "Standar kebersihan tinggi, peralatan disterilkan setiap hari, pengolahan bahan dilakukan sendiri.",
  },
  {
    icon: "⚡",
    title: "Pengiriman Cepat & Mudah",
    desc: "Pesan via WhatsApp, siap dalam 30–60 menit. Area sekitar tanpa minimum order.",
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rina Kusuma",
    handle: "Pelanggan Setia · 3 bulan",
    rating: 5,
    text: "Siomay dan hakau-nya enak banget! Kulitnya tipis tapi kenyel, isinya banyak. Udah jadi langganan tetap. Harga juga sangat ramah di kantong — pas buat cemilan sekeluarga!",
    initials: "RK",
    color: "#C13333",
  },
  {
    id: 2,
    name: "Budi Santoso",
    handle: "Pertama coba → ketagihan",
    rating: 5,
    text: "Awalnya ragu pesan, tapi setelah coba langsung ketagihan. Dimsum mentainya JUARA — sausnya creamy dan lumer. Dipanaskan lagi besoknya masih enak. Wajib coba!",
    initials: "BS",
    color: "#1E5FA8",
  },
  {
    id: 3,
    name: "Dewi Maharani",
    handle: "Ibu Rumah Tangga",
    rating: 5,
    text: "Cocok banget buat cemilan keluarga. Anak-anak suka pangsit gorengnya, suami ketagihan siomay jumbonya. Satu orderan langsung habis dalam 10 menit. Pasti order lagi!",
    initials: "DM",
    color: "#1A7A4A",
  },
] as const;
