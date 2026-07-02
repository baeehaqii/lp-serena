import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#B91C1C",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sapphireserenityadiwerna.com"),
  title: {
    default: "Sapphire Serenity Adiwerna – Perumahan Modern di Adiwerna, Tegal",
    template: "%s | Sapphire Serenity Adiwerna",
  },
  description:
    "Hunian modern dan estetik di Jl. Raya Singkil Kaliwadas, Adiwerna. Tersedia Tipe 40, 55, 60, 85, dan 90. Konsep Selaras. Seimbang. Serenity, keamanan 24/7, lingkungan asri.",
  keywords: [
    "perumahan adiwerna",
    "rumah adiwerna",
    "sapphire serenity",
    "perumahan tegal",
    "rumah tegal",
    "properti adiwerna",
    "perumahan jawa tengah",
  ],
  authors: [{ name: "Sapphire Serenity Adiwerna" }],
  creator: "Sapphire Grup",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://www.sapphireserenityadiwerna.com",
    siteName: "Sapphire Serenity Adiwerna",
    title: "Sapphire Serenity Adiwerna – Perumahan Modern di Adiwerna, Tegal",
    description:
      "Selaras. Seimbang. Serenity. Hunian modern dan estetik di Adiwerna, dekat Tegal, Slawi, tol, sekolah, dan pusat aktivitas kota.",
    // og image auto-wired from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapphire Serenity Adiwerna – Perumahan Modern di Adiwerna, Tegal",
    description:
      "Selaras. Seimbang. Serenity. Hunian modern dan estetik di jantung Adiwerna.",
    // twitter image auto-wired from app/opengraph-image.tsx
  },
  icons: {
    icon: [{ url: "/logo&fav/fav.png", type: "image/png" }],
    shortcut: "/logo&fav/fav.png",
    apple: "/logo&fav/fav.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://www.sapphireserenityadiwerna.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={plusJakarta.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
