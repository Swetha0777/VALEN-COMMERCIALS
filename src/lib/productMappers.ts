import {
  CATEGORIES,
  PRODUCT_UNITS,
  ProductCategory,
  ProductItem,
  ProductUnit,
} from "@/data/catalog";
import { ProductCategorySlug } from "@/lib/productImages";

export const PRODUCTS_TABLE = "Products";

export interface SupabaseProductRow {
  id: string;
  name: string;
  category: string;
  slug: string;
  product_form: string | null;
  quantity: number | string | null;
  unit: string | null;
  image_url: string | null;
  description: string | null;
  available: boolean;
  active: boolean;
  created_at: string;
}

export interface ProductMutationInput {
  name: string;
  category: string;
  slug: string;
  product_form: string | null;
  quantity: number;
  unit: ProductUnit;
  image_url: string | null;
  description: string;
  available: boolean;
  active: boolean;
}

function normalizeUnit(rawUnit: string | null | undefined): ProductUnit {
  const candidate = (rawUnit ?? "").trim().toLowerCase() as ProductUnit;
  return PRODUCT_UNITS.includes(candidate) ? candidate : "kg";
}

function resolveCategoryMeta(rawCategory: string): {
  name: string;
  slug: ProductCategorySlug;
} {
  const normalized = rawCategory.trim().toLowerCase();
  const matched = CATEGORIES.find(
    (cat) =>
      cat.name.toLowerCase() === normalized ||
      cat.slug.toLowerCase() === normalized ||
      cat.shortName.toLowerCase() === normalized
  );

  if (matched) {
    return { name: matched.name, slug: matched.slug };
  }

  return {
    name: rawCategory.trim() || "Vegetables",
    slug: "vegetables",
  };
}

export function mapDbRowToProductItem(row: SupabaseProductRow): ProductItem {
  const categoryMeta = resolveCategoryMeta(row.category);
  const parsedQty = Number(row.quantity ?? 0);
  const trimmedImageUrl = row.image_url?.trim() || "";
  const descriptionText = row.description?.trim() || "";

  return {
    id: String(row.id),
    name: row.name,
    category: categoryMeta.name,
    categorySlug: categoryMeta.slug,
    slug: row.slug,
    image: trimmedImageUrl,
    imageAlt: row.name,
    description: descriptionText,
    detailDescription: descriptionText,
    form: row.product_form?.trim() || "Wholesale & Retail Supply",
    uses: [],
    quantity: Number.isFinite(parsedQty) && parsedQty >= 0 ? parsedQty : 0,
    unit: normalizeUnit(row.unit),
    available: Boolean(row.available),
    active: Boolean(row.active),
    isFeatured: false,
    isIllustrativeImage: !trimmedImageUrl,
    createdAt: row.created_at,
  };
}

export function categoryMatchesSlug(
  product: ProductItem,
  category: ProductCategory
): boolean {
  return (
    product.categorySlug === category.slug ||
    product.category.toLowerCase() === category.name.toLowerCase()
  );
}
