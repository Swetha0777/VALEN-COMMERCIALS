export type ProductCategorySlug =
  | "vegetables"
  | "greens"
  | "spices"
  | "dried-processed";

/**
 * Maps each category slug to its organized local asset directory under
 * /public/products/<category>/. Easily swapped for a Supabase Storage bucket URL later.
 */
export const PRODUCT_IMAGE_FOLDERS: Record<ProductCategorySlug, string> = {
  vegetables: "/products/vegetables",
  greens: "/products/greens",
  spices: "/products/spices",
  "dried-processed": "/products/dried-processed",
};

export interface ResolvedProductImage {
  src: string | null;
  alt: string;
  isIllustrativeFallback: boolean;
}

export interface FallbackImageSpec {
  targetFolder: string;
  suggestedFilename: string;
  label: string;
  isIllustrative: true;
}

/**
 * Resolves a product's image URL. When an admin-created product has no
 * uploaded image yet, marks it as an illustrative placeholder so the UI
 * never claims a fallback graphic is an actual product photograph.
 */
export function resolveProductImage(params: {
  name: string;
  imageUrl?: string | null;
  imageAlt?: string;
  isIllustrativeImage?: boolean;
}): ResolvedProductImage {
  const trimmed = params.imageUrl?.trim() ?? "";
  if (!trimmed) {
    return {
      src: null,
      alt: `${params.name} — illustrative placeholder image`,
      isIllustrativeFallback: true,
    };
  }

  return {
    src: trimmed,
    alt: params.imageAlt || params.name,
    isIllustrativeFallback: Boolean(params.isIllustrativeImage),
  };
}

/**
 * Prepares metadata for a future fallback/AI image-generation workflow when an
 * admin adds a product without uploading a photograph. Does not call an external API.
 */
export function generateFallbackProductImageSpec(
  productName: string,
  categorySlug: ProductCategorySlug
): FallbackImageSpec {
  const slug = productName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return {
    targetFolder: PRODUCT_IMAGE_FOLDERS[categorySlug],
    suggestedFilename: `${slug || "product"}-placeholder.png`,
    label: `${productName} (Illustrative Placeholder)`,
    isIllustrative: true,
  };
}
