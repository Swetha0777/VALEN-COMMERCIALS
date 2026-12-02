import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { ProductsOverviewClient } from "@/components/ProductsOverviewClient";
import { CATEGORIES, getCategoryBySlug } from "@/data/catalog";
import { fetchPublicProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products | VELAN COMMERCIALS",
  description:
    "Browse VELAN COMMERCIALS product categories—Vegetables, Greens, Spices, and Dried & Processed Products.",
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedParams = await searchParams;
  if (resolvedParams.category) {
    const matched = getCategoryBySlug(resolvedParams.category);
    if (matched) {
      redirect(`/products/${matched.slug}`);
    }
  }

  const { products, error } = await fetchPublicProducts();

  return (
    <PublicShell>
      <section className="bg-[#faf7f0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl border-b border-[#dfd8ca] pb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Product Catalogue
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#1c221d] sm:text-5xl">
              Browse by Category
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4d594f] sm:text-lg">
              Select a product category below to view all available products
              within that range.
            </p>
          </div>

          <ProductsOverviewClient
            categories={CATEGORIES}
            products={products}
            loadError={error}
          />
        </div>
      </section>
    </PublicShell>
  );
}
