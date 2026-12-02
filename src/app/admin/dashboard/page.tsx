import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { CATEGORIES } from "@/data/catalog";
import { fetchAllProductsForAdmin } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard | VELAN COMMERCIALS",
  description:
    "Business and admin management UI for VELAN COMMERCIALS products and categories.",
};

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/admin/login");
  }

  const { products, error: loadError } = await fetchAllProductsForAdmin(supabase);

  return (
    <AdminDashboardClient
      initialCategories={CATEGORIES}
      initialProducts={products}
      initialLoadError={loadError}
    />
  );
}
