"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProductCatalog } from "@/components/ProductCatalog";
import { ProductModal } from "@/components/ProductModal";
import { PurchaseGuide, type OrderLine } from "@/components/PurchaseGuide";
import { Footer } from "@/components/Footer";

interface SariWangiStoreProps {
  products: Product[];
}

export function SariWangiStore({ products }: SariWangiStoreProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orderMap, setOrderMap] = useState<Record<string, number>>({});
  const [activeSection, setActiveSection] = useState("beranda");
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Active section scroll spy
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sectionIds = ["beranda", "varian-produk", "harga", "cara-pembelian"];
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (nodes.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    nodes.forEach((node) => spy.observe(node));
    return () => spy.disconnect();
  }, []);

  // Scroll reveal fallback only when native CSS scroll-driven view() is unsupported
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    const supportsScrollTimeline =
      window.CSS?.supports?.("(animation-timeline: view()) and (animation-range: entry)") ?? false;

    if (
      supportsScrollTimeline ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal-on-scroll"));
    revealNodes.forEach((el) => el.classList.add("reveal-fallback-pending"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealNodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const orderLines = useMemo<OrderLine[]>(() => {
    const lines: OrderLine[] = [];
    for (const product of products) {
      const qty = orderMap[product.id] ?? 0;
      if (qty > 0) {
        lines.push({ product, quantity: qty });
      }
    }
    return lines;
  }, [orderMap, products]);

  const totalOrderCount = useMemo(
    () => orderLines.reduce((sum, item) => sum + item.quantity, 0),
    [orderLines]
  );

  const lowestPrice = useMemo(
    () => Math.min(...products.map((item) => item.price)),
    [products]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const handleAddToOrder = useCallback(
    (product: Product, quantity: number) => {
      setOrderMap((prev) => ({
        ...prev,
        [product.id]: Math.min(99, (prev[product.id] ?? 0) + quantity),
      }));
      showToast(`${quantity}x ${product.name} (${product.packSize}) ditambahkan ke ringkasan beli.`);

      const buySection = document.getElementById("cara-pembelian");
      if (buySection) {
        buySection.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
    },
    [showToast]
  );

  const handleStepQuantity = useCallback((productId: string, delta: number) => {
    setOrderMap((prev) => {
      const nextQty = (prev[productId] ?? 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[productId];
        return rest;
      }
      return { ...prev, [productId]: Math.min(99, nextQty) };
    });
  }, []);

  const handleClearOrder = useCallback(() => {
    setOrderMap({});
    showToast("Ringkasan pilihan telah dikosongkan.");
  }, [showToast]);

  return (
    <>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-maroon focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-surface focus:shadow-lg"
      >
        Langsung ke konten utama
      </a>

      <Navbar activeSection={activeSection} totalOrderCount={totalOrderCount} />

      <main id="konten-utama">
        <HeroSection variantCount={products.length} lowestPrice={lowestPrice} />
        <AboutSection />
        <ProductCatalog products={products} onSelectProduct={setSelectedProduct} />
        <PurchaseGuide
          orderLines={orderLines}
          onStepQuantity={handleStepQuantity}
          onClearOrder={handleClearOrder}
        />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
        onAddToOrder={handleAddToOrder}
      />

      {/* Floating Feedback Toast */}
      <div
        id="sw-toast"
        role="status"
        aria-live="polite"
        data-visible={toastVisible ? "true" : "false"}
        className="sw-toast fixed right-4 bottom-5 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl border border-leaf/25 bg-ink px-4 py-3 text-sm font-medium text-surface shadow-xl sm:right-6"
      >
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white"
          aria-hidden="true"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 5 5L20 7" />
          </svg>
        </span>
        <span id="sw-toast-message">{toastMessage}</span>
      </div>
    </>
  );
}
