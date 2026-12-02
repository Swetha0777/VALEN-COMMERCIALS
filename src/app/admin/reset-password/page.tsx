import type { Metadata } from "next";
import { ResetPasswordClient } from "@/components/ResetPasswordClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reset Password | VELAN COMMERCIALS",
  description:
    "Set a new administrator password for VELAN COMMERCIALS management portal.",
};

export default function AdminResetPasswordPage() {
  return <ResetPasswordClient />;
}
