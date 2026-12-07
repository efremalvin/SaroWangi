import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Teh SariWangi — Hangatnya Kebersamaan dalam Setiap Seduhan",
  description:
    "Katalog resmi dan panduan pembelian Teh SariWangi. Temukan 7 varian teh pilihan Indonesia: 100% Teh Asli, Teh Hijau, Teh Melati, Teh Mawar, Jahe & Kunyit, serta Kurma & Madu.",
  keywords: [
    "Teh SariWangi",
    "SariWangi Teh Asli",
    "SariWangi Teh Melati",
    "SariWangi Teh Hijau",
    "SariWangi Teh Mawar",
    "SariWangi Jahe Kunyit",
    "SariWangi Kurma Madu",
    "Katalog Teh Indonesia",
  ],
  openGraph: {
    title: "Teh SariWangi — Hangatnya Kebersamaan dalam Setiap Seduhan",
    description:
      "Katalog interaktif dan daftar harga resmi 7 varian Teh SariWangi asli Indonesia.",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/produk/teh-asli-25.jpg",
        width: 800,
        height: 800,
        alt: "Teh SariWangi 100% Teh Asli",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased selection:bg-maroon/15 selection:text-maroon-deep">
        {children}
      </body>
    </html>
  );
}
