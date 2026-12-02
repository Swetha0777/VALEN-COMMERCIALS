import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "./env";

function redirectWithCookies(
  targetPath: string,
  request: NextRequest,
  sourceResponse: NextResponse
) {
  const url = request.nextUrl.clone();
  url.pathname = targetPath;
  url.search = "";

  const redirectResponse = NextResponse.redirect(url);
  sourceResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });
  return redirectResponse;
}

/**
 * Refreshes the Supabase session cookie on incoming requests and enforces
 * route protection for the admin portal while keeping public routes open.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const { supabaseUrl, supabasePublishableKey } = getSupabaseEnv();

  const supabase = createServerClient(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const isAuthenticated = Boolean(data?.claims?.sub);
  const { pathname } = request.nextUrl;

  if (
    !isAuthenticated &&
    (pathname === "/admin" || pathname.startsWith("/admin/dashboard"))
  ) {
    return redirectWithCookies("/admin/login", request, supabaseResponse);
  }

  if (
    isAuthenticated &&
    (pathname === "/admin" || pathname === "/admin/login")
  ) {
    return redirectWithCookies("/admin/dashboard", request, supabaseResponse);
  }

  return supabaseResponse;
}
