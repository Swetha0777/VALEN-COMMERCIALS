import React from "react";
import { CATEGORIES } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

interface CategoriesSectionProps {
  onSelectCategoryEnquiry: (categoryName: string) => void;
}

export function CategoriesSection({
  onSelectCategoryEnquiry,
}: CategoriesSectionProps) {
  return (
    <section id="categories" className="bg-[#faf9f5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1e4d2b]">
              Our Range
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18221b] sm:text-4xl">
              Product Categories
            </h2>
            <p className="mt-3 text-base text-[#4a5a4e]">
              Explore the core food categories supplied by VELAN COMMERCIALS,
              spanning daily fresh produce, culinary spices, and dried food
              products.
            </p>
          </div>
          <a
            href="#contact"
            onClick={() => onSelectCategoryEnquiry("General Category Enquiry")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4d2b] transition-colors hover:text-[#14361d]"
          >
            Request Availability Info
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e6df] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c2d1bc] hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef3eb]">
                <PrototypeImage
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  fallbackLabel={category.name}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#1e4d2b] shadow-2xs backdrop-blur-xs">
                  {category.accentLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-[#5c6d60]">
                  {category.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#18221b]">
                  {category.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4a5a4e]">
                  {category.description}
                </p>
                <div className="mt-4 pt-3 border-t border-[#f0f3ee]">
                  <a
                    href="#contact"
                    onClick={() => onSelectCategoryEnquiry(category.name)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1e4d2b] transition-colors group-hover:text-[#14361d]"
                  >
                    Enquire
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
