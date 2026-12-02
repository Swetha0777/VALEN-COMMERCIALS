import type { Metadata } from "next";
import { ResetPasswordClient } from "@/components/ResetPasswordClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reset Password | VELAN COMMERCIALS",
  description:
    "Set a new administrator password for VELAN COMMERCIALS management portal.",
};

interface AdminResetPasswordPageProps {
  searchParams: Promise<{
    error?: string;
    error_code?: string;
    error_description?: string;
  }>;
}

export default async function AdminResetPasswordPage({
  searchParams,
}: AdminResetPasswordPageProps) {
  const resolved = await searchParams;

  return (
    <ResetPasswordClient
      initialErrorCode={resolved.error_code ?? resolved.error ?? null}
      initialErrorDescription={resolved.error_description ?? null}
    />
  );
}
