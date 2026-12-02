import type { SupabaseClient } from "@supabase/supabase-js";
import { ProductCategory, ProductItem } from "@/data/catalog";
import {
  categoryMatchesSlug,
  mapDbRowToProductItem,
  PRODUCTS_TABLE,
  SupabaseProductRow,
} from "@/lib/productMappers";
import { createClient as createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Fetches all active AND available products from Supabase `public.products`
 * for public pages (no login required).
 */
export async function fetchPublicProducts(): Promise<{
  products: ProductItem[];
  error: string | null;
}> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select(
        "id, name, category, slug, product_form, quantity, unit, image_url, description, available, active, created_at"
      )
      .eq("active", true)
      .eq("available", true)
      .order("created_at", { ascending: true });

    if (error) {
      return { products: [], error: error.message };
    }

    const rows = (data ?? []) as SupabaseProductRow[];
    return {
      products: rows.map(mapDbRowToProductItem),
      error: null,
    };
  } catch (err) {
    return {
      products: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to load products from the database.",
    };
  }
}

export async function fetchPublicProductsByCategory(
  category: ProductCategory
): Promise<{
  products: ProductItem[];
  error: string | null;
}> {
  const { products, error } = await fetchPublicProducts();
  if (error) {
    return { products: [], error };
  }

  return {
    products: products.filter((product) =>
      categoryMatchesSlug(product, category)
    ),
    error: null,
  };
}

export async function fetchPublicProductByCategoryAndSlug(
  category: ProductCategory,
  slug: string
): Promise<{
  product: ProductItem | null;
  error: string | null;
}> {
  const { products, error } = await fetchPublicProductsByCategory(category);
  if (error) {
    return { product: null, error };
  }

  const matched =
    products.find(
      (item) => item.slug.toLowerCase() === slug.trim().toLowerCase()
    ) ?? null;

  return { product: matched, error: null };
}

/**
 * Fetches ALL products (including Out of Stock and Hidden rows) for the
 * authenticated Admin Dashboard.
 */
export async function fetchAllProductsForAdmin(
  supabase: SupabaseClient
): Promise<{
  products: ProductItem[];
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select(
        "id, name, category, slug, product_form, quantity, unit, image_url, description, available, active, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      return { products: [], error: error.message };
    }

    const rows = (data ?? []) as SupabaseProductRow[];
    return {
      products: rows.map(mapDbRowToProductItem),
      error: null,
    };
  } catch (err) {
    return {
      products: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to load admin product catalogue.",
    };
  }
}
