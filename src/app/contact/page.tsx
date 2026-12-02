import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { ContactSection } from "@/components/ContactSection";
import { fetchPublicProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Enquiry | VELAN COMMERCIALS",
  description:
    "Contact VELAN COMMERCIALS for supermarket and food-product enquiries, availability information, and business supply discussions.",
};

interface ContactPageProps {
  searchParams: Promise<{ product?: string; category?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const { products: publicProducts } = await fetchPublicProducts();

  const matchedProduct = params.product
    ? publicProducts.find(
        (item) => item.slug.toLowerCase() === params.product?.toLowerCase()
      )
    : undefined;

  const formattedProductParam = params.product
    ? params.product
        .split("-")
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : undefined;

  const initialTopic =
    matchedProduct?.name ??
    formattedProductParam ??
    params.category ??
    "General Product Enquiry";

  return (
    <PublicShell>
      <ContactSection
        initialTopic={initialTopic}
        availableProductNames={publicProducts.map((product) => product.name)}
      />
    </PublicShell>
  );
}
