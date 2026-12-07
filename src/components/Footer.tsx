export function Footer() {
  return (
    <footer className="bg-maroon-dark text-cream/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#beranda" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 text-cream"
                aria-hidden="true"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </span>
              <span className="font-serif text-2xl font-bold text-surface">SariWangi</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/80">
              Menemani jutaan keluarga Indonesia dengan kehangatan teh celup asli berkualitas sejak 1973. Dipilih dari daun teh terbaik untuk cita rasa dan aroma yang selalu dirindukan.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.2em] text-cream/70 uppercase">
              Tautan Cepat
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#beranda" className="text-cream/85 transition-colors hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="text-cream/85 transition-colors hover:text-white">
                  Tentang SariWangi
                </a>
              </li>
              <li>
                <a
                  href="#varian-produk"
                  className="text-cream/85 transition-colors hover:text-white"
                >
                  Varian Produk
                </a>
              </li>
              <li>
                <a href="#harga" className="text-cream/85 transition-colors hover:text-white">
                  Daftar Harga
                </a>
              </li>
              <li>
                <a
                  href="#cara-pembelian"
                  className="text-cream/85 transition-colors hover:text-white"
                >
                  Cara Pembelian
                </a>
              </li>
            </ul>
          </div>

          {/* Consumer Care */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-[0.2em] text-cream/70 uppercase">
              Layanan Konsumen
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-cream/70"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Bebas Pulsa: 0-800-1-558000 (Senin–Jumat, 08.00–17.00 WIB)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-cream/70"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>layanan.konsumen@sariwangi-katalog.id</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-cream/70"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Jakarta, Indonesia — Produk Asli &amp; Terjamin Higienis</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-7 text-xs text-cream/70 sm:flex-row">
          <p>&copy; 2026 Teh SariWangi. Seluruh hak cipta dilindungi.</p>
          <p>Harga tertera adalah estimasi ritel dan dapat berbeda di tiap kanal pembelian.</p>
        </div>
      </div>
    </footer>
  );
}
