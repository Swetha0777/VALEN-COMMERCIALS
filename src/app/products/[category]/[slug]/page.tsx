import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getCategoryBySlug } from "@/data/catalog";
import { fetchPublicProductByCategoryAndSlug } from "@/lib/products";

export const dynamic = "force-dynamic";

interface ProductDetailsPageProps {
  params: Promise<{ category: string; slug: string }>;
}

function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const matchedCategory = getCategoryBySlug(category);
  if (!matchedCategory) {
    return { title: "Category Not Found | VELAN COMMERCIALS" };
  }

  const { product } = await fetchPublicProductByCategoryAndSlug(
    matchedCategory,
    slug
  );
  const titleName = product?.name ?? formatSlugTitle(slug);

  return {
    title: `${titleName} | ${matchedCategory.name} | VELAN COMMERCIALS`,
    description:
      product?.description ??
      `${titleName} in ${matchedCategory.name} from VELAN COMMERCIALS.`,
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { category, slug } = await params;
  const matchedCategory = getCategoryBySlug(category);

  if (!matchedCategory) {
    notFound();
  }

  const { product, error } = await fetchPublicProductByCategoryAndSlug(
    matchedCategory,
    slug
  );

  return (
    <PublicShell>
      <ProductDetailClient
        category={matchedCategory}
        product={product}
        loadError={error}
      />
    </PublicShell>
  );
}
