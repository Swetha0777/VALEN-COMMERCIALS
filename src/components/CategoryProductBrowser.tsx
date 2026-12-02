"use client";

import React, { useState } from "react";
import { ProductItem } from "@/data/catalog";
import { CloseIcon } from "./Icons";
import { ProductCard } from "./ProductCard";
import { WhatsAppSlot } from "./WhatsAppSlot";
import { EmailSlot } from "./EmailSlot";

interface CategoryProductBrowserProps {
  categoryName: string;
  products: ProductItem[];
  loadError?: string | null;
}

/**
 * Client-side live search filter + scrollable product grid powered by
 * products loaded from Supabase.
 */
export function CategoryProductBrowser({
  categoryName,
  products,
  loadError,
}: CategoryProductBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");

  if (loadError) {
    return (
      <div className="mt-12 border-y border-[#e5c7c2] bg-[#fdf2f0] px-6 py-12 text-center sm:px-10">
        <p className="font-serif text-2xl font-semibold text-[#8b2d22]">
          Unable to load {categoryName.toLowerCase()} right now.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#6b342d]">
          Please refresh the page or reach out to VELAN COMMERCIALS directly for
          current product availability.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppSlot
            variant="primary"
            label="Enquire on WhatsApp"
            productName={categoryName}
          />
          <EmailSlot
            mode="enquiry"
            variant="light"
            label="Send Enquiry"
            productName={categoryName}
          />
        </div>
      </div>
    );
  }

  const trimmed = searchQuery.trim().toLowerCase();
  const filteredProducts = trimmed
    ? products.filter((product) =>
        product.name.toLowerCase().includes(trimmed)
      )
    : products;

  const placeholderText = `Search ${categoryName.toLowerCase()}...`;

  if (products.length === 0) {
    return (
      <div className="mt-12 border-y border-[#dfd8ca] bg-[#f3efe4]/55 px-6 py-14 text-center sm:px-10">
        <p className="font-serif text-2xl font-semibold text-[#1c221d]">
          No products are currently available in this category.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4d594f]">
          Reach out to VELAN COMMERCIALS via WhatsApp or email to enquire about{" "}
          {categoryName.toLowerCase()} availability.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppSlot
            variant="primary"
            label="Enquire on WhatsApp"
            productName={categoryName}
          />
          <EmailSlot
            mode="enquiry"
            variant="light"
            label="Send Enquiry"
            productName={categoryName}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10">
      {/* Category Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <label htmlFor="category-search" className="sr-only">
            {placeholderText}
          </label>
          <input
            id="category-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={placeholderText}
            className="w-full rounded-md border border-[#d6cfc0] bg-white px-4 py-3 pr-10 text-sm text-[#1c221d] placeholder:text-[#7c857d] transition-colors focus:border-[#1c442d] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#536256] hover:bg-[#f3efe4] hover:text-[#1c221d]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#667268]">
          Showing {filteredProducts.length} of {products.length}{" "}
          {products.length === 1 ? "Product" : "Products"}
        </p>
      </div>

      {/* Scrollable Product Grid (supports unlimited products seamlessly) */}
      {filteredProducts.length > 0 ? (
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border-y border-[#dfd8ca] bg-[#f3efe4]/45 px-6 py-12 text-center">
          <p className="font-serif text-xl font-semibold text-[#1c221d]">
            No {categoryName.toLowerCase()} matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 inline-flex items-center rounded-md border border-[#c8c0ae] bg-white px-4 py-2 text-xs font-semibold text-[#1c221d] hover:border-[#1c442d]"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}
