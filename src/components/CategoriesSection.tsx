import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";
import { RevealOnScroll } from "./RevealOnScroll";

export function CategoriesSection() {
  const [vegetables, greens, spices, dried] = CATEGORIES;

  return (
    <section
      id="categories"
      className="border-t border-[#dfd8ca] bg-[#faf7f0] py-20 sm:py-24"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Category Preview
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1c221d] sm:text-4xl lg:text-[2.5rem]">
              Fresh Produce to Dried Specialties
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1c442d] transition-colors hover:text-[#153522]"
          >
            Browse Products Page
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Varied 4-Category Editorial Layout: Row 1 (7/5), Row 2 (5/7) */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Link
            href={`/products/${vegetables.slug}`}
            className="group block min-w-0 lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#e9efe5]">
              <PrototypeImage
                src={vegetables.imageUrl}
                alt={vegetables.imageAlt}
                fallbackLabel={vegetables.name}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#dfd8ca] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
                  {vegetables.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1c221d] transition-colors group-hover:text-[#1c442d]">
                  {vegetables.name}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c442d]">
                Browse
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            href={`/products/${greens.slug}`}
            className="group block min-w-0 lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#e9efe5] lg:aspect-[5/3.68]">
              <PrototypeImage
                src={greens.imageUrl}
                alt={greens.imageAlt}
                fallbackLabel={greens.name}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#dfd8ca] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c442d]">
                  {greens.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1c221d] transition-colors group-hover:text-[#1c442d]">
                  {greens.name}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c442d]">
                Browse
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>

        {/* Row 2: Spices (5 cols) + Dried & Processed Products (7 cols) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Link
            href={`/products/${spices.slug}`}
            className="group block min-w-0 lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#e9efe5] lg:aspect-[5/3.68]">
              <PrototypeImage
                src={spices.imageUrl}
                alt={spices.imageAlt}
                fallbackLabel={spices.name}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#dfd8ca] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
                  {spices.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1c221d] transition-colors group-hover:text-[#1c442d]">
                  {spices.name}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c442d]">
                Browse
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            href={`/products/${dried.slug}`}
            className="group block min-w-0 lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#e9efe5]">
              <PrototypeImage
                src={dried.imageUrl}
                alt={dried.imageAlt}
                fallbackLabel={dried.name}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#dfd8ca] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c442d]">
                  {dried.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1c221d] transition-colors group-hover:text-[#1c442d]">
                  {dried.name}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c442d]">
                Browse
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </RevealOnScroll>
    </section>
  );
}
