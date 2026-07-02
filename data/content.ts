/**
 * Landing page content — scraped from https://www.sapphireserenityadiwerna.com/
 * (Sapphire Serenity Adiwerna). Raw scrape lives in data/scraped-sapphire-serenity.json.
 *
 * Presentation concerns (icons, images, animation delays) stay in the
 * components; this module owns the copy so it can be edited in one place.
 */

export const site = {
  brand: "Sapphire Serenity Adiwerna",
  locationBadge: "Adiwerna, Kab. Tegal",
} as const;

export const nav = {
  links: [
    { label: "Tentang Kami", href: "#tentang-kami" },
    { label: "Konsep", href: "#konsep" },
    { label: "Tipe Rumah", href: "#unit" },
    { label: "Fasilitas", href: "#fasilitas" },
    { label: "Lokasi", href: "#lokasi" },
  ],
  cta: { label: "Hubungi Kami", href: "#contact" },
} as const;

export const hero = {
  title: "Selaras. Seimbang.",
  titleAccent: "Serenity",
  subtitle:
    "Rumah yang menghadirkan ketenangan untuk raga dan pikiran. Hunian modern dan estetik di Jl. Raya Singkil Kaliwadas, Adiwerna.",
  ctaPrimary: { label: "Hubungi Kami", href: "#contact" },
  ctaSecondary: { label: "Lihat Tipe Rumah", href: "#unit" },
  stat: { label: "Keluarga Sapphire", value: "1000+" },
} as const;

export const about = {
  eyebrow: "Tentang Kami",
  body: "Berada di Jl. Raya Singkil Kaliwadas, Kaliwadas, Kec. Adiwerna, Sapphire Serenity Adiwerna menghadirkan perumahan Adiwerna yang modern, estetik, dan fungsional. Dirancang dengan konsep Selaras. Seimbang. Serenity. Hunian ini menyatukan kenyamanan dan tata ruang optimal, sekaligus memudahkan akses ke Tegal, Slawi, tol, sekolah, dan pusat aktivitas kota.",
  stats: [
    { value: "9", label: "Lokasi Terbaik di Jawa Bagian Selatan" },
    { value: "10000+", label: "Keluarga Sapphire" },
    { value: "9", label: "Proyek Unggulan" },
    { value: "19", label: "Tahun Pengalaman" },
  ],
} as const;

export const konsep = {
  eyebrow: "Arsitektur",
  title: "Konsep Desain Sapphire Serenity",
  subtitle:
    "Rumah yang dirancang dengan konsep responsif iklim tropis, memadukan estetika modern dengan kenyamanan maksimal.",
  feature: {
    title: "Konsep Desain Responsif Iklim",
    body: "Bentuk atap, orientasi bangunan, dan sistem pelindung matahari yang dirancang menyeluruh untuk hunian yang sejuk dan sehat sepanjang tahun.",
  },
  cards: [
    {
      title: "Pencahayaan & Ventilasi Alami",
      body: "Bukaan yang optimal menghadirkan cahaya dan sirkulasi udara alami ke seluruh ruangan.",
    },
    {
      title: "Sistem Pelindung Matahari",
      body: "Desain fasad dan bukaan yang mengurangi panas berlebih sepanjang hari.",
    },
  ],
  specTitle: "Konsep Fasad & Ruang Terbuka",
  specs: [
    "Konsep responsif iklim tropis",
    "Material bangunan berkualitas",
    "Pencahayaan & ventilasi udara alami",
    "Ruang terbuka open plan",
  ],
} as const;

export type Unit = {
  name: string;
  tag: string;
  tagColor: "primary" | "secondary" | "outline";
  desc: string;
  bed: number;
  bath: number;
  luasBangunan: number;
  lantaiLabel: string;
};

/** Tipe rumah — from the "Tipe Rumah" tab on the source site. */
export const units: Unit[] = [
  {
    name: "Tipe 40",
    tag: "40 m²",
    tagColor: "outline",
    desc: "Efisiensi ruang maksimal, cocok untuk keluarga muda.",
    bed: 2,
    bath: 1,
    luasBangunan: 40,
    lantaiLabel: "1 Lantai",
  },
  {
    name: "Tipe 55",
    tag: "55 m²",
    tagColor: "outline",
    desc: "Dua kamar dengan tata ruang yang lega dan nyaman.",
    bed: 2,
    bath: 2,
    luasBangunan: 55,
    lantaiLabel: "1 Lantai",
  },
  {
    name: "Tipe 60",
    tag: "60 m²",
    tagColor: "primary",
    desc: "Tiga kamar untuk keluarga yang terus berkembang.",
    bed: 3,
    bath: 2,
    luasBangunan: 60,
    lantaiLabel: "1 Lantai",
  },
  {
    name: "Tipe 85",
    tag: "85 m²",
    tagColor: "outline",
    desc: "Hunian lapang dengan tiga kamar dan tiga kamar mandi.",
    bed: 3,
    bath: 3,
    luasBangunan: 85,
    lantaiLabel: "1 Lantai",
  },
  {
    name: "Tipe 90",
    tag: "90 m²",
    tagColor: "secondary",
    desc: "Tipe terbesar, ruang premium untuk gaya hidup Anda.",
    bed: 3,
    bath: 3,
    luasBangunan: 90,
    lantaiLabel: "1 Lantai",
  },
];

export const unitSection = {
  eyebrow: "Pilihan Hunian",
  title: "Siteplan & Tipe Rumah",
  subtitle:
    "Temukan rumah impian Anda di Sapphire Serenity Adiwerna dengan berbagai tipe yang dirancang khusus untuk memenuhi kebutuhan dan gaya hidup Anda.",
} as const;

export const fasilitas = {
  eyebrow: "Hunian Seimbang untuk Hidup yang Lebih Tenang",
  title: "Fasilitas Eksklusif",
  items: [
    { label: "Sistem Keamanan 24/7", sub: "One Gate System, CCTV & Patroli" },
    { label: "Privasi Penghuni Terjaga", sub: "Jauh dari Kebisingan" },
    { label: "Akses Jalan Lebar", sub: "Jalan Utama 8m, Lingkungan 6m" },
    { label: "Taman & Ruang Terbuka Hijau", sub: "Udara Sejuk & Asri" },
  ],
} as const;

export const lokasi = {
  eyebrow: "Lokasi",
  title: "Akses Mudah, Terhubung dengan Segala Kebutuhan",
  subtitle:
    "Akses mudah ke berbagai fasilitas umum di Adiwerna, Tegal, dan sekitarnya.",
  items: [
    { menit: "1 Menit", desc: "SMPN 4 Adiwerna & SDN 2 Kaliwadas" },
    { menit: "3 Menit", desc: "RSI PKU Muhammadiyah Tegal & Lotte Mart Tegal" },
    { menit: "8 Menit", desc: "Exit Tol Tegal & Pasar Banjaran" },
    { menit: "10 Menit", desc: "Polsek Adiwerna" },
  ],
} as const;

export const testimonials = [
  {
    name: "Sriwijayanti",
    role: "Indonesia",
    text: '"Lagi cari-cari rumah buat usaha, biar lokasinya gampang dicari. Ehh ketemu sama Sapphire Serenity Adiwerna yang lokasinya strategis banget. Bismillah mantapkan diri buat ambil di sini."',
  },
] as const;

export const cta = {
  eyebrow: "Mulai Perjalanan Anda",
  title: "Tinggal Lebih Tenang, Hidup Lebih Berkualitas",
  subtitle:
    "Waktunya pindah ke hunian yang nyaman, aman, dan sesuai gaya Anda. Cek unitnya sekarang juga!",
  ctaPrimary: {
    label: "Whatsapp Kami",
    href: "https://wa.me/628112727256?text=Halo,%20saya%20tertarik%20dengan%20properti%20Sapphire%20Serenity%20Adiwerna",
  },
  ctaSecondary: { label: "Dapatkan Promo", href: "#unit" },
} as const;

export const footer = {
  address:
    "Jl. Raya Singkil Kaliwadas, Kaliwadas, Kec. Adiwerna, Kab. Tegal. Perumahan modern di jantung Adiwerna.",
  copyright: "© 2026 Sapphire Serenity Adiwerna by Sapphire Grup.",
  socials: ["Instagram", "Facebook", "YouTube"],
} as const;
