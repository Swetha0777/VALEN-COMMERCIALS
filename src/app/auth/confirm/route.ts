import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

function getSafeRedirectPath(rawNext: string | null): string {
  if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
    return "/admin/reset-password";
  }
  return rawNext;
}

/**
 * Handles Supabase Auth email confirmation / recovery redirects containing
 * `token_hash` and `type` (e.g. `type=recovery`) on the server before rendering
 * `/admin/reset-password`, preventing client double-verification races and PKCE
 * cross-browser issues.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const nextPath = getSafeRedirectPath(searchParams.get("next"));

  if (tokenHash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });

    if (!error) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = nextPath;
      redirectUrl.search = "";
      return NextResponse.redirect(redirectUrl);
    }
  }

  const errorRedirect = request.nextUrl.clone();
  errorRedirect.pathname = "/admin/reset-password";
  errorRedirect.search =
    "?error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired";
  return NextResponse.redirect(errorRedirect);
}
