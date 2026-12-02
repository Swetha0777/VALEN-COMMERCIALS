import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { CategoryProductBrowser } from "@/components/CategoryProductBrowser";
import { CATEGORIES, getCategoryBySlug } from "@/data/catalog";
import { fetchPublicProductsByCategory } from "@/lib/products";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const matched = getCategoryBySlug(categorySlug);
  if (!matched) {
    return { title: "Category Not Found | VELAN COMMERCIALS" };
  }
  return {
    title: `${matched.name} | VELAN COMMERCIALS`,
    description: matched.description,
  };
}

export default async function CategoryProductsPage({
  params,
}: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const matchedCategory = getCategoryBySlug(categorySlug);

  if (!matchedCategory) {
    notFound();
  }

  const { products: categoryProducts, error } =
    await fetchPublicProductsByCategory(matchedCategory);

  return (
    <PublicShell>
      <section className="bg-[#faf7f0] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#536256]"
          >
            <Link href="/" className="hover:text-[#1c442d]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-[#1c442d]">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1c221d]">{matchedCategory.name}</span>
          </nav>

          {/* Category Header */}
          <div className="border-b border-[#dfd8ca] pb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a5b2e]">
              {matchedCategory.subtitle}
            </p>

            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1c221d] sm:text-5xl">
                  {matchedCategory.name}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#4d594f] sm:text-lg">
                  {matchedCategory.description}
                </p>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#536256]">
                {categoryProducts.length}{" "}
                {categoryProducts.length === 1 ? "Product" : "Products"}{" "}
                Available
              </p>
            </div>

            {/* Category Navigation Bar */}
            <div
              aria-label="Product categories"
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              <Link
                href="/products"
                className="rounded-md border border-[#dcd4c4] bg-white px-3.5 py-2 text-xs font-medium text-[#2c382e] transition-colors hover:border-[#1c442d] hover:text-[#1c442d]"
              >
                All Categories
              </Link>
              {CATEGORIES.map((cat) => {
                const isCurrent = cat.slug === matchedCategory.slug;
                return (
                  <Link
                    key={cat.id}
                    href={`/products/${cat.slug}`}
                    className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                      isCurrent
                        ? "bg-[#1c442d] text-[#faf7f0]"
                        : "border border-[#dcd4c4] bg-white text-[#2c382e] hover:border-[#1c442d] hover:text-[#1c442d]"
                    }`}
                  >
                    {cat.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Live Search + Active & Available Products from Supabase */}
          <CategoryProductBrowser
            categoryName={matchedCategory.name}
            products={categoryProducts}
            loadError={error}
          />
        </div>
      </section>
    </PublicShell>
  );
}
