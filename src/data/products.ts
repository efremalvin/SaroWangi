export type CategoryId = "semua" | "teh-asli" | "teh-rasa" | "teh-melati";

export interface Product {
  id: string;
  name: string;
  packSize: string;
  netWeight: string;
  category: Exclude<CategoryId, "semua">;
  categoryLabel: string;
  price: number;
  description: string;
  servingTip: string;
  image: string;
  imageAlt: string;
  featuredTag: string;
  accentTone?: "maroon" | "leaf";
}

export interface CategoryFilter {
  id: CategoryId;
  label: string;
}

// Nomor WhatsApp resmi (mudah diganti di satu tempat)
export const WHATSAPP_NUMBER = "6281200000000";

export const CATEGORY_FILTERS: CategoryFilter[] = [
  { id: "semua", label: "Semua" },
  { id: "teh-asli", label: "Teh Asli" },
  { id: "teh-rasa", label: "Teh Rasa & Rempah" },
  { id: "teh-melati", label: "Teh Melati" },
];

export const PRODUCTS: Product[] = [
  {
    id: "teh-asli-25",
    name: "SariWangi 100% Teh Asli",
    packSize: "Isi 25 Kantong",
    netWeight: "46,25 g (25 × 1,85 g)",
    category: "teh-asli",
    categoryLabel: "Teh Asli",
    price: 7500,
    description:
      "Teh hitam celup 100% teh asli pilihan Indonesia dengan warna seduhan pas, aroma khas, dan rasa segar nikmat.",
    servingTip:
      "Seduh 1 kantong teh dalam 200 ml air panas (90–95°C) selama 2–3 menit. Nikmat disajikan hangat dengan atau tanpa gula.",
    image: "/images/produk/teh-asli-25.jpg",
    imageAlt:
      "Kemasan kotak SariWangi 100% Teh Asli isi 25 kantong teh celup",
    featuredTag: "Terlaris",
    accentTone: "maroon",
  },
  {
    id: "teh-asli-50",
    name: "SariWangi Teh Asli",
    packSize: "Isi 50 Kantong",
    netWeight: "92,5 g (50 × 1,85 g)",
    category: "teh-asli",
    categoryLabel: "Teh Asli",
    price: 14500,
    description:
      "Kemasan besar isi 50 kantong teh celup yang lebih hemat untuk persediaan teh hangat keluarga di rumah.",
    servingTip:
      "Ideal untuk menyeduh satu teko keluarga: gunakan 2–3 kantong teh dalam 600 ml air panas selama 3 menit.",
    image: "/images/produk/teh-asli-50.jpg",
    imageAlt:
      "Kemasan besar SariWangi Teh Asli isi 50 kantong teh celup pilihan Indonesia",
    featuredTag: "Hemat Keluarga",
    accentTone: "maroon",
  },
  {
    id: "teh-hijau-25",
    name: "SariWangi 100% Teh Hijau",
    packSize: "Isi 25 Kantong",
    netWeight: "37,5 g (25 × 1,5 g)",
    category: "teh-asli",
    categoryLabel: "Teh Hijau · Asli",
    price: 8000,
    description:
      "100% daun teh hijau asli Indonesia dengan kebaikan alami yang ringan, segar, dan kaya antioksidan.",
    servingTip:
      "Gunakan air hangat 75–80°C dan seduh selama 2 menit untuk menjaga kesegaran rasa serta manfaat antioksidan alami.",
    image: "/images/produk/teh-hijau-25.jpg",
    imageAlt:
      "Kemasan kotak SariWangi 100% Teh Hijau isi 25 kantong teh celup",
    featuredTag: "Kaya Antioksidan",
    accentTone: "leaf",
  },
  {
    id: "teh-melati-2x25",
    name: "SariWangi Teh Melati (Paket 2x)",
    packSize: "2 Box × 25 Kantong",
    netWeight: "2 × 46,25 g (Total 50 Kantong)",
    category: "teh-melati",
    categoryLabel: "Teh Melati",
    price: 22000,
    description:
      "Paket hemat 2 kotak perpaduan teh hitam pilihan dengan dua jenis bunga melati (melati putih & melati gambir) yang lebih legit dan beraroma segar.",
    servingTip:
      "Seduh dengan air panas 85–90°C selama 2–3 menit agar keharuman alami bunga melati tetap lembut dan harum.",
    image: "/images/produk/teh-melati-2x25.jpg",
    imageAlt:
      "Paket 2x SariWangi Teh Melati isi 25 kantong per kotak dengan melati putih dan melati gambir",
    featuredTag: "Paket Hemat 2x",
    accentTone: "leaf",
  },
  {
    id: "teh-mawar-25",
    name: "SariWangi Teh Mawar",
    packSize: "Isi 25 Kantong",
    netWeight: "45 g (25 × 1,8 g)",
    category: "teh-rasa",
    categoryLabel: "Teh Rasa & Rempah",
    price: 10500,
    description:
      "Perpaduan harum bunga mawar pilihan dengan teh hitam Indonesia dari alam yang lembut, hangat, dan menenangkan.",
    servingTip:
      "Seduh dalam 200 ml air panas selama 2–3 menit. Cocok dinikmati sore hari untuk menemani waktu santai dan obrolan hangat.",
    image: "/images/produk/teh-mawar-25.jpg",
    imageAlt:
      "Kemasan kotak SariWangi Teh Mawar isi 25 kantong teh celup",
    featuredTag: "Aroma Floral",
    accentTone: "maroon",
  },
  {
    id: "teh-jahe-kunyit-25",
    name: "SariWangi Teh Hitam Jahe & Kunyit",
    packSize: "Isi 25 Kantong",
    netWeight: "37,5 g (25 × 1,5 g)",
    category: "teh-rasa",
    categoryLabel: "Teh Rasa & Rempah",
    price: 12500,
    description:
      "Kehangatan rempah alami jahe dan kunyit yang berpadu harmonis dengan teh hitam pilihan untuk rasa nyaman di tubuh.",
    servingTip:
      "Seduh dalam 200 ml air mendidih selama 3 menit agar sari jahe dan kunyit terekstraksi sempurna. Nikmat ditambah sedikit madu.",
    image: "/images/produk/teh-jahe-kunyit-25.jpg",
    imageAlt:
      "Kemasan kotak SariWangi Teh Hitam Jahe dan Kunyit isi 25 kantong",
    featuredTag: "Hangat Rempah",
    accentTone: "maroon",
  },
  {
    id: "teh-kurma-madu-25",
    name: "SariWangi Teh Hitam Kurma & Madu",
    packSize: "Isi 25 Kantong",
    netWeight: "46,25 g (25 × 1,85 g)",
    category: "teh-rasa",
    categoryLabel: "Teh Rasa & Rempah",
    price: 11500,
    description:
      "Teh hitam celup dengan aroma manis khas perpaduan kurma dan madu yang kaya rasa serta menenangkan suasana.",
    servingTip:
      "Seduh 1 kantong teh dalam 200 ml air panas selama 3 menit. Pas disajikan hangat saat berkumpul bersama keluarga maupun momen spesial.",
    image: "/images/produk/teh-kurma-madu-25.jpg",
    imageAlt:
      "Kemasan kotak SariWangi Teh Hitam Kurma dan Madu isi 25 kantong",
    featuredTag: "Aroma Manis",
    accentTone: "maroon",
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;
}

export function buildWhatsAppUrl(lines: string[], total: number): string {
  const body = [
    "Halo SariWangi, saya ingin memesan produk berikut:",
    "",
    ...lines,
    "",
    `Estimasi Total: ${formatRupiah(total)}`,
    "",
    "Mohon informasi ketersediaan dan proses pembayarannya. Terima kasih!",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
}

export const DEFAULT_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Halo SariWangi, saya ingin menanyakan ketersediaan dan memesan Teh SariWangi."
)}`;
