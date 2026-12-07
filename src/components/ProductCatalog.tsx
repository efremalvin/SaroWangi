"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  CATEGORY_FILTERS,
  type CategoryId,
  type Product,
  formatRupiah,
} from "@/data/products";

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function ProductCatalog({ products, onSelectProduct }: ProductCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryId>("semua");

  const filterCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      semua: products.length,
      "teh-asli": 0,
      "teh-rasa": 0,
      "teh-melati": 0,
    };
    for (const product of products) {
      counts[product.category] += 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      activeFilter === "semua"
        ? products
        : products.filter((product) => product.category === activeFilter),
    [activeFilter, products]
  );

  return (
    <section id="varian-produk" className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-leaf uppercase">Katalog Resmi</p>
          <h2 className="mt-2.5 font-serif text-3xl font-bold text-ink sm:text-4xl">
            Varian Produk &amp; Daftar Harga
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-ink-muted">
            Temukan 7 varian Teh SariWangi favorit keluarga Anda — dari 100% teh asli klasik, teh hijau, melati, hingga mawar, jahe kunyit, dan kurma madu.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          id="category-filters"
          role="group"
          aria-label="Filter kategori varian teh"
          className="reveal-on-scroll mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                data-filter={filter.id}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className="filter-btn inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-warm bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:border-maroon/40 hover:text-maroon"
              >
                <span>{filter.label}</span>
                <span className="filter-count rounded-full bg-parchment px-2 py-0.5 text-xs font-bold tabular-nums text-ink-muted">
                  {filterCounts[filter.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Screen-reader live filter announcement */}
        <p id="catalog-status" className="sr-only" aria-live="polite">
          Menampilkan {filteredProducts.length} varian Teh SariWangi.
        </p>

        {/* Product Cards Grid */}
        <div
          id="product-grid"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((product, index) => {
            const badgeColorClass =
              product.accentTone === "leaf"
                ? "bg-leaf-soft text-leaf-deep"
                : "bg-maroon-soft text-maroon";

            return (
              <article
                key={`${activeFilter}-${product.id}`}
                style={{ animationDelay: `${index * 45}ms` }}
                className="product-card card-enter group flex flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-sm"
              >
                {/* Crisp white studio stage so real packshot photos never crop */}
                <div className="relative aspect-[4/3] overflow-hidden border-b border-border-warm/60 bg-white">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="product-card-img object-contain p-5"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-full ${badgeColorClass} px-3 py-1 text-xs font-semibold shadow-xs`}
                  >
                    {product.categoryLabel}
                  </span>
                  <span className="absolute top-3.5 right-3.5 rounded-full border border-border-warm/70 bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-xs">
                    {product.featuredTag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-leaf-deep">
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
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                    <span>{product.packSize}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl leading-snug font-bold text-ink">
                    {product.name}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-warm/80 pt-4">
                    <div>
                      <p className="text-[11px] font-medium text-ink-muted">Estimasi Harga</p>
                      <p className="font-serif text-xl font-bold tabular-nums text-maroon">
                        {formatRupiah(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-maroon px-4 py-2.5 text-sm font-semibold text-surface shadow-xs transition-all duration-200 hover:bg-maroon-deep hover:shadow-md"
                    >
                      <span>Pilih Produk</span>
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
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ================================================================
            RINGKASAN DAFTAR HARGA (#harga)
            ================================================================ */}
        <div
          id="harga"
          className="reveal-on-scroll mt-18 rounded-3xl border border-border-warm bg-surface p-6 shadow-sm sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border-warm pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-leaf uppercase">
                Transparan &amp; Terjangkau
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Ringkasan Daftar Harga
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Estimasi harga ritel untuk seluruh {products.length} varian Teh SariWangi sesuai kemasan.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-maroon-soft px-3.5 py-1.5 text-xs font-semibold text-maroon">
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <span>Harga dalam Rupiah (IDR)</span>
            </span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-warm text-xs font-bold tracking-wider text-ink-muted uppercase">
                  <th scope="col" className="py-3.5 pr-4">
                    Varian Produk
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Kategori
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Kemasan
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right">
                    Estimasi Harga
                  </th>
                  <th scope="col" className="py-3.5 pl-4 text-right">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody id="price-table-body" className="divide-y divide-border-warm/70 text-sm">
                {products.map((product) => (
                  <tr key={product.id} className="transition-colors hover:bg-cream/70">
                    <td className="py-4 pr-4 font-semibold text-ink">{product.name}</td>
                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-full bg-leaf-soft px-2.5 py-0.5 text-xs font-semibold text-leaf-deep">
                        {product.categoryLabel}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-ink-muted">{product.packSize}</td>
                    <td className="px-4 py-4 text-right font-serif text-base font-bold tabular-nums text-maroon">
                      {formatRupiah(product.price)}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex cursor-pointer items-center rounded-full border border-maroon/30 bg-surface px-3.5 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-surface"
                      >
                        Pilih
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
