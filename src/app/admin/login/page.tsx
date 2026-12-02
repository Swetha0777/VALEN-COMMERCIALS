import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginClient } from "@/components/AdminLoginClient";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login | VELAN COMMERCIALS",
  description:
    "Admin login interface for VELAN COMMERCIALS business and product management.",
};

export default async function AdminLoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/admin/dashboard");
  }

  return <AdminLoginClient />;
}
