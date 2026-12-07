import Image from "next/image";
import { formatRupiah } from "@/data/products";

interface HeroSectionProps {
  variantCount: number;
  lowestPrice: number;
}

export function HeroSection({ variantCount, lowestPrice }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="hero-backdrop relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Hero Copy */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-leaf/25 bg-leaf-soft/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-leaf-deep">
            <svg
              className="h-3.5 w-3.5 text-leaf"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span>Tradisi Teh Asli Indonesia Sejak 1973</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.12] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Hangatnya Kebersamaan dalam Setiap <span className="text-maroon">Seduhan</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Dipetik dari pucuk daun teh pilihan perkebunan Indonesia, SariWangi menghadirkan rasa nikmat, warna seduhan merah keemasan, dan aroma autentik yang mempererat setiap momen hangat bersama keluarga.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#varian-produk"
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold text-surface shadow-md shadow-maroon/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-maroon-deep hover:shadow-lg sm:text-base"
            >
              <span>Lihat Varian Produk</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a
              href="#tentang"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-warm bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-maroon/40 hover:text-maroon sm:text-base"
            >
              <span>Kenali Kualitasnya</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border-warm/90 pt-7">
            <div>
              <dt className="text-xs font-medium text-ink-muted">Daun Teh Asli</dt>
              <dd className="mt-1 font-serif text-xl font-bold text-maroon sm:text-2xl">100%</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">Varian Pilihan</dt>
              <dd className="mt-1 font-serif text-xl font-bold text-maroon sm:text-2xl">
                {variantCount} Varian
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">Harga Mulai</dt>
              <dd className="mt-1 font-serif text-xl font-bold tabular-nums text-leaf-deep sm:text-2xl">
                {formatRupiah(lowestPrice)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Hero Visual */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-surface p-2.5 shadow-2xl shadow-maroon/10 sm:p-3.5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-parchment">
              <Image
                src="/images/hero-tea.svg"
                alt="Secangkir teh hangat SariWangi berwarna merah keemasan dengan uap lembut dan daun teh segar di atas meja kayu hangat"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating Heritage Note */}
          <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-border-warm bg-surface/95 px-4 py-3.5 shadow-lg shadow-maroon/10 backdrop-blur-sm sm:absolute sm:right-6 sm:-bottom-5 sm:mt-0 sm:max-w-xs">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-leaf-deep"
              aria-hidden="true"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div className="text-xs leading-snug">
              <p className="font-bold text-ink">Aroma &amp; Rasa Terjaga</p>
              <p className="mt-0.5 text-ink-muted">
                Diproses higienis untuk seduhan mantap setiap hari.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
