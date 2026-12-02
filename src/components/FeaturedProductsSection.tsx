import React from "react";
import Link from "next/link";
import { fetchPublicProducts } from "@/lib/products";
import { ArrowRightIcon } from "./Icons";
import { ProductCard } from "./ProductCard";
import { RevealOnScroll } from "./RevealOnScroll";

export async function FeaturedProductsSection() {
  const { products, error } = await fetchPublicProducts();

  // Prioritize Dried & Processed items first, then other active+available products (max 3).
  const driedProcessed = products.filter(
    (product) => product.categorySlug === "dried-processed"
  );
  const others = products.filter(
    (product) => product.categorySlug !== "dried-processed"
  );
  const featuredProducts = [...driedProcessed, ...others].slice(0, 3);

  return (
    <section
      id="products"
      className="border-y border-[#dfd8ca] bg-[#f3efe4] py-20 sm:py-24"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#dcd4c4] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Featured Products
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1c221d] sm:text-4xl lg:text-[2.5rem]">
              Dried &amp; Processed Specialties
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1c442d] transition-colors hover:text-[#153522]"
          >
            View All Products
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {error ? (
          <div className="mt-10 rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-6 py-8 text-center text-sm text-[#8b2d22]">
            Unable to load featured products right now. Browse categories or
            enquire directly with us.
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-md border border-[#dcd4c4] bg-white/70 px-6 py-10 text-center">
            <p className="font-serif text-xl font-semibold text-[#1c221d]">
              Featured products are being updated.
            </p>
            <p className="mt-2 text-sm text-[#4d594f]">
              Browse our product categories or contact VELAN COMMERCIALS for
              current supply availability.
            </p>
          </div>
        )}
      </RevealOnScroll>
    </section>
  );
}
