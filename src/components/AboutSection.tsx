import Image from "next/image";

export function AboutSection() {
  return (
    <section id="tentang" className="border-y border-border-warm/80 bg-surface py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Visual */}
          <div className="reveal-on-scroll lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-border-warm bg-parchment p-2.5 shadow-lg shadow-maroon/5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about-tea.svg"
                  alt="Pucuk daun teh pilihan segar bersama kantong teh celup SariWangi yang menyeduh dalam gelas bening"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Storytelling & 3 Value Pillars */}
          <div className="reveal-on-scroll lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] text-leaf uppercase">
              Tentang Teh SariWangi
            </p>
            <h2 className="mt-2.5 font-serif text-3xl leading-tight font-bold text-ink sm:text-4xl">
              Kualitas Daun Teh Pilihan dalam Praktisnya Setiap Kantong Celup
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Sebagai pelopor teh celup kebanggaan Indonesia, SariWangi menjaga keseimbangan antara warisan cita rasa teh asli pilihan dan kemudahan penyajian modern. Setiap kantong dirancang agar sari daun teh larut sempurna hanya dalam hitungan menit.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {/* Pillar 1 */}
              <article className="rounded-2xl border border-border-warm bg-cream/70 p-5 transition-colors hover:border-maroon/30">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-soft text-leaf-deep"
                  aria-hidden="true"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </span>
                <h3 className="mt-4 font-serif text-lg font-bold text-ink">Daun Teh Pilihan</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Berasal dari pucuk daun teh segar berkualitas tinggi yang dipetik dan diolah dengan standar ketat.
                </p>
              </article>

              {/* Pillar 2 */}
              <article className="rounded-2xl border border-border-warm bg-cream/70 p-5 transition-colors hover:border-maroon/30">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-maroon-soft text-maroon"
                  aria-hidden="true"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                    <line x1="6" x2="6" y1="2" y2="4" />
                    <line x1="10" x2="10" y1="2" y2="4" />
                    <line x1="14" x2="14" y1="2" y2="4" />
                  </svg>
                </span>
                <h3 className="mt-4 font-serif text-lg font-bold text-ink">Aroma &amp; Rasa Khas</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Menghasilkan seduhan teh berwarna merah kecokelatan pekat dengan keharuman yang menenangkan.
                </p>
              </article>

              {/* Pillar 3 */}
              <article className="rounded-2xl border border-border-warm bg-cream/70 p-5 transition-colors hover:border-maroon/30">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-soft text-leaf-deep"
                  aria-hidden="true"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <h3 className="mt-4 font-serif text-lg font-bold text-ink">
                  Kantong Celup Praktis
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Kantong teh celup berpori halus memudahkan sirkulasi air panas agar sari teh cepat terekstraksi.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
