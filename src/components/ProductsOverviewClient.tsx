import React from "react";
import Link from "next/link";
import { ProductCategory, ProductItem } from "@/data/catalog";
import { categoryMatchesSlug } from "@/lib/productMappers";
import { PrototypeImage } from "./PrototypeImage";
import { ArrowRightIcon } from "./Icons";

interface ProductsOverviewClientProps {
  categories: ProductCategory[];
  products: ProductItem[];
  loadError?: string | null;
}

export function ProductsOverviewClient({
  categories,
  products,
  loadError,
}: ProductsOverviewClientProps) {
  return (
    <>
      {loadError && (
        <div
          role="alert"
          className="mt-8 rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-sm text-[#8b2d22]"
        >
          Unable to load live product counts right now. Showing category directory.
        </div>
      )}

      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-12">
        {categories.map((category) => {
          const categoryProducts = products.filter((product) =>
            categoryMatchesSlug(product, category)
          );

          return (
            <Link
              key={category.id}
              href={`/products/${category.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#e9efe5]">
                <PrototypeImage
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  fallbackLabel={category.name}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 48vw"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col border-b border-[#dfd8ca] pb-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
                    {category.subtitle}
                  </p>
                  <span className="text-xs font-medium text-[#536256]">
                    {categoryProducts.length}{" "}
                    {categoryProducts.length === 1 ? "Product" : "Products"}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1c221d] transition-colors group-hover:text-[#1c442d] sm:text-3xl">
                  {category.name}
                </h2>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4d594f] sm:text-base">
                  {category.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c442d]">
                  View {category.shortName} Products
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
