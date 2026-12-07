"use client";

import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_URL,
  formatRupiah,
  type Product,
} from "@/data/products";

export interface OrderLine {
  product: Product;
  quantity: number;
}

interface PurchaseGuideProps {
  orderLines: OrderLine[];
  onStepQuantity: (productId: string, delta: number) => void;
  onClearOrder: () => void;
}

export function PurchaseGuide({
  orderLines,
  onStepQuantity,
  onClearOrder,
}: PurchaseGuideProps) {
  const totalAmount = orderLines.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const whatsappCheckoutHref =
    orderLines.length > 0
      ? buildWhatsAppUrl(
          orderLines.map(
            (item) =>
              `- ${item.product.name} (${item.product.packSize}) x ${item.quantity} = ${formatRupiah(
                item.product.price * item.quantity
              )}`
          ),
          totalAmount
        )
      : DEFAULT_WHATSAPP_URL;

  return (
    <section
      id="cara-pembelian"
      className="border-t border-border-warm/80 bg-parchment/60 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-leaf uppercase">
            Mudah &amp; Praktis
          </p>
          <h2 className="mt-2.5 font-serif text-3xl font-bold text-ink sm:text-4xl">
            Cara Pembelian Teh SariWangi
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-ink-muted">
            Pesan stok teh hangat untuk keluarga Anda hanya dalam tiga langkah cepat melalui WhatsApp resmi atau marketplace pilihan.
          </p>
        </div>

        {/* 3-Step Guide */}
        <ol className="reveal-on-scroll mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Step 1 */}
          <li className="relative rounded-3xl border border-border-warm bg-surface p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon text-surface shadow-sm"
                aria-hidden="true"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </span>
              <span className="font-serif text-3xl font-bold text-maroon/20">01</span>
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-leaf uppercase">
              Langkah 1
            </p>
            <h3 className="mt-1 font-serif text-xl font-bold text-ink">
              Pilih Varian Favoritmu
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Pilih varian dan jumlah kemasan teh favoritmu dari katalog di atas sesuai kebutuhan stok di rumah.
            </p>
          </li>

          {/* Step 2 */}
          <li className="relative rounded-3xl border border-border-warm bg-surface p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf text-surface shadow-sm"
                aria-hidden="true"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <path d="M8 10h8" />
                  <path d="M8 14h5" />
                </svg>
              </span>
              <span className="font-serif text-3xl font-bold text-maroon/20">02</span>
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-leaf uppercase">
              Langkah 2
            </p>
            <h3 className="mt-1 font-serif text-xl font-bold text-ink">
              Pesan via WhatsApp atau Marketplace
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Klik tombol pesan melalui WhatsApp resmi atau pilih marketplace favorit yang paling nyaman untuk Anda.
            </p>
          </li>

          {/* Step 3 */}
          <li className="relative rounded-3xl border border-border-warm bg-surface p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-deep text-surface shadow-sm"
                aria-hidden="true"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <path d="M15 18H9" />
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                  <circle cx="17" cy="18" r="2" />
                  <circle cx="7" cy="18" r="2" />
                </svg>
              </span>
              <span className="font-serif text-3xl font-bold text-maroon/20">03</span>
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-leaf uppercase">
              Langkah 3
            </p>
            <h3 className="mt-1 font-serif text-xl font-bold text-ink">
              Selesaikan Pembayaran &amp; Nikmati
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Selesaikan pembayaran dan teh hangat siap diantar ke rumahmu untuk menemani waktu santai keluarga.
            </p>
          </li>
        </ol>

        {/* Dynamic Order Summary + Purchase Channel Links */}
        <div className="reveal-on-scroll mt-10 rounded-3xl border border-border-warm bg-surface p-6 shadow-md shadow-maroon/5 sm:p-8 lg:p-10">
          {orderLines.length > 0 && (
            <div
              id="order-summary-panel"
              className="mb-8 rounded-2xl border border-maroon/20 bg-maroon-soft/45 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-maroon/15 pb-3.5">
                <div>
                  <h3 className="font-serif text-xl font-bold text-maroon-deep">
                    Ringkasan Pilihanmu
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Daftar ini otomatis terisi saat Anda menekan tombol Pesan via WhatsApp di bawah.
                  </p>
                </div>
                <button
                  id="clear-order-btn"
                  type="button"
                  onClick={onClearOrder}
                  className="cursor-pointer rounded-full border border-maroon/25 bg-surface px-3.5 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-surface"
                >
                  Kosongkan Pilihan
                </button>
              </div>

              <ul id="order-summary-list" className="mt-4 divide-y divide-maroon/10">
                {orderLines.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-ink">{product.name}</p>
                      <p className="text-xs text-ink-muted">
                        {product.packSize} · {formatRupiah(product.price)}/paket
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-maroon/20 bg-surface p-0.5">
                        <button
                          type="button"
                          onClick={() => onStepQuantity(product.id, -1)}
                          aria-label={`Kurangi ${product.name} ${product.packSize}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-maroon-soft hover:text-maroon"
                        >
                          −
                        </button>
                        <span className="min-w-7 text-center text-xs font-bold tabular-nums text-ink">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onStepQuantity(product.id, 1)}
                          aria-label={`Tambah ${product.name} ${product.packSize}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-maroon-soft hover:text-maroon"
                        >
                          +
                        </button>
                      </div>
                      <span className="min-w-20 text-right font-semibold tabular-nums text-maroon">
                        {formatRupiah(product.price * quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-maroon/15 pt-4">
                <span className="text-sm font-semibold text-ink">Estimasi Total</span>
                <span
                  id="order-summary-total"
                  className="font-serif text-2xl font-bold tabular-nums text-maroon"
                >
                  {formatRupiah(totalAmount)}
                </span>
              </div>
            </div>
          )}

          {/* Purchase Channels */}
          <div className="text-center">
            <h3 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Saluran Pembelian Resmi
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted">
              Pilih saluran pembelian favoritmu di bawah ini. Kamu juga bisa memilih varian dari katalog agar detail pesanan otomatis terisi di WhatsApp.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {/* WhatsApp Official */}
              <a
                id="whatsapp-checkout-link"
                href={whatsappCheckoutHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#1F7A4C] px-5 py-4 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17613B] hover:shadow-md"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Pesan via WhatsApp</span>
              </a>

              {/* Tokopedia Official */}
              <a
                href="https://www.tokopedia.com/search?st=product&q=SariWangi%20Teh%20Celup%20Official"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-leaf/30 bg-leaf-soft px-5 py-4 text-sm font-bold text-leaf-deep transition-all duration-200 hover:-translate-y-0.5 hover:border-leaf hover:bg-leaf hover:text-white hover:shadow-md"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>Tokopedia Official</span>
              </a>

              {/* Shopee Mall */}
              <a
                href="https://shopee.co.id/search?keyword=SariWangi%20Teh%20Celup"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#D94E28]/30 bg-[#FFF1EC] px-5 py-4 text-sm font-bold text-[#B33917] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D94E28] hover:bg-[#D94E28] hover:text-white hover:shadow-md"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 7h14l-1.5 13h-11Z" />
                  <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                </svg>
                <span>Shopee Mall</span>
              </a>

              {/* Blibli */}
              <a
                href="https://www.blibli.com/cari/sariwangi%20teh"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#0072BC]/30 bg-[#EDF6FC] px-5 py-4 text-sm font-bold text-[#005994] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0072BC] hover:bg-[#0072BC] hover:text-white hover:shadow-md"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="18" height="14" x="3" y="6" rx="2" />
                  <path d="M7 6V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
                  <path d="M12 11v4" />
                  <path d="M10 13h4" />
                </svg>
                <span>Blibli Official</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
