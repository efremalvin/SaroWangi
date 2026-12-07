"use client";

import { useEffect, useRef, useState } from "react";
import { attachDialogFallbacks, closeTopLayer } from "@/lib/dialogHelpers";

interface NavbarProps {
  activeSection: string;
  totalOrderCount: number;
}

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda" },
  { id: "varian-produk", label: "Varian Produk" },
  { id: "harga", label: "Harga" },
  { id: "cara-pembelian", label: "Cara Pembelian" },
];

export function Navbar({ activeSection, totalOrderCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const cleanupFallbacks = attachDialogFallbacks(dialog);
    const handleClose = () => setIsDrawerOpen(false);
    dialog.addEventListener("close", handleClose);

    return () => {
      cleanupFallbacks();
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    void closeTopLayer(drawerRef.current);
  };

  return (
    <>
      <header
        id="site-header"
        className={`site-header sticky top-0 z-40 border-b border-border-warm/70 bg-surface/85 backdrop-blur-md ${
          isScrolled ? "is-scrolled" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <a href="#beranda" className="group inline-flex items-center gap-2.5 focus-visible:rounded-md">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon text-surface shadow-sm transition-transform duration-300 group-hover:scale-105"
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
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold tracking-tight text-maroon">
                SariWangi
              </span>
              <span className="text-[10px] font-semibold tracking-[0.18em] text-leaf uppercase">
                Teh Asli Indonesia
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link text-sm font-semibold transition-colors hover:text-maroon ${
                    isActive ? "is-active text-ink" : "text-ink-muted"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Order Badge + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <a
              href="#cara-pembelian"
              id="nav-cta-beli"
              className="hidden cursor-pointer items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-surface shadow-sm transition-all duration-200 hover:bg-maroon-deep hover:shadow-md md:inline-flex"
            >
              <span>Beli Sekarang</span>
              {totalOrderCount > 0 && (
                <span
                  id="nav-order-badge"
                  className="inline-flex min-w-5 items-center justify-center rounded-full bg-surface px-1.5 py-0.5 text-xs font-bold tabular-nums text-maroon"
                  aria-label={`${totalOrderCount} produk terpilih`}
                >
                  {totalOrderCount}
                </span>
              )}
            </a>

            <button
              id="mobile-menu-open"
              type="button"
              onClick={openDrawer}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-surface text-ink transition-colors hover:border-maroon/40 hover:text-maroon md:hidden"
              aria-label="Buka menu navigasi"
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-drawer"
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
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={drawerRef}
        id="mobile-drawer"
        className="sw-drawer shadow-2xl"
        aria-label="Menu navigasi"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex items-center justify-between border-b border-border-warm px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl font-bold text-maroon">SariWangi</span>
            <span className="rounded-full bg-leaf-soft px-2 py-0.5 text-[10px] font-semibold tracking-wider text-leaf-deep uppercase">
              Resmi
            </span>
          </div>
          <button
            id="mobile-menu-close"
            type="button"
            autoFocus
            onClick={closeDrawer}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-warm text-ink-muted transition-colors hover:border-maroon hover:text-maroon"
            aria-label="Tutup menu navigasi"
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
        </div>

        <nav aria-label="Navigasi mobile" className="flex flex-1 flex-col gap-1 px-4 py-6">
          {[
            { href: "#beranda", label: "Beranda" },
            { href: "#tentang", label: "Tentang SariWangi" },
            { href: "#varian-produk", label: "Varian Produk" },
            { href: "#harga", label: "Daftar Harga" },
            { href: "#cara-pembelian", label: "Cara Pembelian" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeDrawer}
              className="rounded-xl px-4 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-maroon-soft hover:text-maroon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="border-t border-border-warm p-5">
          <a
            href="#cara-pembelian"
            onClick={closeDrawer}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3.5 text-sm font-semibold text-surface shadow-sm transition-colors hover:bg-maroon-deep"
          >
            <span>Beli Sekarang</span>
            {totalOrderCount > 0 && (
              <span
                id="drawer-order-badge"
                className="rounded-full bg-surface px-2 py-0.5 text-xs font-bold tabular-nums text-maroon"
              >
                {totalOrderCount}
              </span>
            )}
          </a>
        </div>
      </dialog>
    </>
  );
}
