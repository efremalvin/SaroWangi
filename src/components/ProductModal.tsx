"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { buildWhatsAppUrl, formatRupiah, type Product } from "@/data/products";
import { attachDialogFallbacks, closeTopLayer } from "@/lib/dialogHelpers";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToOrder: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToOrder }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const cleanupFallbacks = attachDialogFallbacks(dialog);
    const handleNativeClose = () => {
      onClose();
    };
    dialog.addEventListener("close", handleNativeClose);

    return () => {
      cleanupFallbacks();
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setQuantity(1);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      void closeTopLayer(dialog);
    }
  }, [product]);

  const handleRequestClose = () => {
    void closeTopLayer(dialogRef.current);
  };

  const handleConfirmAdd = async () => {
    if (!product) return;
    const selectedProduct = product;
    const selectedQty = quantity;
    await closeTopLayer(dialogRef.current);
    onAddToOrder(selectedProduct, selectedQty);
  };

  const subtotal = product ? product.price * quantity : 0;
  const directWhatsappUrl = product
    ? buildWhatsAppUrl(
        [
          `- ${product.name} (${product.packSize}) x ${quantity} = ${formatRupiah(subtotal)}`,
        ],
        subtotal
      )
    : "#";

  return (
    <dialog
      ref={dialogRef}
      id="product-modal"
      className="sw-modal"
      aria-labelledby="modal-product-title"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="relative flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-2xl">
        {/* Close Button */}
        <button
          id="modal-close-btn"
          type="button"
          autoFocus
          onClick={handleRequestClose}
          aria-label="Tutup detail produk"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-surface/95 text-ink-muted shadow-sm backdrop-blur-sm transition-colors hover:border-maroon hover:text-maroon"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {product && (
          <div className="grid overflow-y-auto md:grid-cols-12">
            {/* Modal Product Image */}
            <div className="bg-parchment/60 p-6 sm:p-7 md:col-span-5 md:flex md:items-center md:justify-center">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border-warm bg-white shadow-sm">
                <Image
                  id="modal-product-image"
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 90vw, 320px"
                  className="object-contain p-4"
                />
              </div>
            </div>

            {/* Modal Product Details */}
            <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span
                    id="modal-product-badge"
                    className="inline-flex items-center rounded-full bg-leaf-soft px-3 py-1 text-xs font-semibold text-leaf-deep"
                  >
                    {product.categoryLabel}
                  </span>
                  <span
                    id="modal-product-pack"
                    className="inline-flex items-center rounded-full bg-parchment px-3 py-1 text-xs font-semibold text-ink-muted"
                  >
                    {product.packSize}
                  </span>
                </div>

                <h1
                  id="modal-product-title"
                  className="mt-3 font-serif text-2xl leading-snug font-bold text-ink sm:text-3xl"
                >
                  {product.name}
                </h1>

                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                  <p
                    id="modal-product-price"
                    className="font-serif text-2xl font-bold tabular-nums text-maroon"
                  >
                    {formatRupiah(product.price)}
                  </p>
                  <span className="text-xs font-medium text-ink-muted">
                    Berat bersih: {product.netWeight}
                  </span>
                </div>

                <p
                  id="modal-product-desc"
                  className="mt-3 text-sm leading-relaxed text-ink-muted"
                >
                  {product.description}
                </p>

                <div className="mt-4 rounded-2xl border border-border-warm bg-cream/80 p-3.5 text-xs leading-relaxed text-ink-muted">
                  <p className="font-bold text-leaf-deep">Saran Penyajian</p>
                  <p id="modal-product-tip" className="mt-1">
                    {product.servingTip}
                  </p>
                </div>
              </div>

              {/* Quantity Selector + Actions */}
              <div className="mt-6 border-t border-border-warm pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-ink-muted">Jumlah Kemasan</span>
                    <p
                      id="modal-subtotal"
                      className="font-serif text-lg font-bold tabular-nums text-ink"
                    >
                      Subtotal: {formatRupiah(subtotal)}
                    </p>
                  </div>

                  <div className="inline-flex items-center rounded-full border border-border-warm bg-cream p-1">
                    <button
                      id="qty-decrease"
                      type="button"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-surface hover:text-maroon ${
                        quantity <= 1 ? "cursor-not-allowed opacity-40" : ""
                      }`}
                    >
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                      </svg>
                    </button>
                    <span
                      id="qty-value"
                      className="min-w-9 text-center text-sm font-bold tabular-nums text-ink"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      id="qty-increase"
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      aria-label="Tambah jumlah"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-surface hover:text-maroon"
                    >
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    id="modal-add-summary"
                    type="button"
                    onClick={() => void handleConfirmAdd()}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-surface shadow-sm transition-colors hover:bg-maroon-deep"
                  >
                    <span>Tambah &amp; Lanjut Beli</span>
                  </button>

                  <a
                    id="modal-whatsapp-direct"
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-leaf/35 bg-leaf-soft px-5 py-3 text-sm font-semibold text-leaf-deep transition-colors hover:bg-leaf hover:text-white"
                  >
                    <span>Pesan via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
