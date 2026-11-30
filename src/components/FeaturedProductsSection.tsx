"use client";

import React, { useEffect, useState } from "react";
import { FEATURED_PRODUCTS, FeaturedProduct } from "@/data/catalog";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CloseIcon,
  EyeIcon,
} from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

interface FeaturedProductsSectionProps {
  onEnquireProduct: (productName: string) => void;
}

export function FeaturedProductsSection({
  onEnquireProduct,
}: FeaturedProductsSectionProps) {
  const [selectedProduct, setSelectedProduct] =
    useState<FeaturedProduct | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct]);

  return (
    <section
      id="products"
      className="border-y border-[#e2e6df] bg-[#f1f5ee]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1e4d2b]">
            Featured Showcase
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18221b] sm:text-4xl">
            Featured Dried &amp; Processed Products
          </h2>
          <p className="mt-3 text-base text-[#4a5a4e]">
            Highlight products available for customer viewing and commercial
            supply enquiries. Select any item to review details or start an
            enquiry.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {FEATURED_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#dce3d7] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef3eb]">
                <PrototypeImage
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  fallbackLabel={product.name}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#1e4d2b] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                    {product.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#b45309]">
                    {product.form}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold text-[#18221b]">
                  {product.name}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4a5a4e]">
                  {product.shortDescription}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#f0f3ee] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#cfd9ca] bg-[#faf9f5] px-4 py-2.5 text-xs font-semibold text-[#18221b] transition-colors hover:border-[#1e4d2b] hover:bg-[#f1f5ee]"
                  >
                    <EyeIcon className="h-3.5 w-3.5" />
                    View Details
                  </button>

                  <a
                    href="#contact"
                    onClick={() => onEnquireProduct(product.name)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1e4d2b] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#14361d]"
                  >
                    Enquire
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Detail Modal (Showcase only - no pricing or cart) */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101c13]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#dce3d7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#18221b] shadow-sm transition-colors hover:bg-[#f1f5ee]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#eef3eb]">
              <PrototypeImage
                src={selectedProduct.imageUrl}
                alt={selectedProduct.imageAlt}
                fallbackLabel={selectedProduct.name}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 600px"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#f1f5ee] px-3 py-1 text-xs font-semibold text-[#1e4d2b]">
                  {selectedProduct.category}
                </span>
                <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-xs font-semibold text-[#92400e]">
                  {selectedProduct.form}
                </span>
              </div>

              <h3
                id="modal-product-title"
                className="mt-3 text-2xl font-bold text-[#18221b]"
              >
                {selectedProduct.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4a5a4e] sm:text-base">
                {selectedProduct.detailDescription}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6d60]">
                  Common Culinary &amp; Supply Uses
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProduct.uses.map((use) => (
                    <li
                      key={use}
                      className="flex items-start gap-2.5 text-sm text-[#2c3b30]"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1e4d2b]" />
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#e2e6df] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-full border border-[#d4ddd0] px-5 py-2.5 text-sm font-medium text-[#3b4a3f] transition-colors hover:bg-[#f1f5ee]"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => {
                    onEnquireProduct(selectedProduct.name);
                    setSelectedProduct(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1e4d2b] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14361d]"
                >
                  Enquire About {selectedProduct.name}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
