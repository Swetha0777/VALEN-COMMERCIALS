export const LOCAL_RESET_REDIRECT_URL =
  "http://localhost:3000/admin/reset-password";
export const PRODUCTION_RESET_REDIRECT_URL =
  "https://velan-commercials.vercel.app/admin/reset-password";

/**
 * Returns only the exact allowlisted Supabase recovery redirect URL for the
 * current environment (never arbitrary preview deployment domains).
 */
export function getAdminResetRedirectUrl(): string {
  if (typeof window !== "undefined") {
    const { hostname } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return LOCAL_RESET_REDIRECT_URL;
    }
    return PRODUCTION_RESET_REDIRECT_URL;
  }

  return process.env.NODE_ENV === "development"
    ? LOCAL_RESET_REDIRECT_URL
    : PRODUCTION_RESET_REDIRECT_URL;
}

export function formatResetRequestError(rawMessage: string): string {
  const lower = rawMessage.toLowerCase();
  if (
    lower.includes("invalid format") ||
    lower.includes("unable to validate email")
  ) {
    return "Please enter a valid admin email address.";
  }
  if (lower.includes("too many requests") || lower.includes("rate limit")) {
    return "Too many password reset requests. Please wait a moment and try again.";
  }
  return rawMessage || "Unable to send the password reset email. Please try again.";
}

export function formatUpdatePasswordError(rawMessage: string): string {
  const lower = rawMessage.toLowerCase();
  if (lower.includes("different from the old password")) {
    return "Your new password must be different from your current password.";
  }
  if (lower.includes("at least") || lower.includes("should be")) {
    return rawMessage;
  }
  if (
    lower.includes("session") ||
    lower.includes("expired") ||
    lower.includes("token") ||
    lower.includes("auth")
  ) {
    return "Your session is invalid or has expired. Please sign in again or request a fresh reset link.";
  }
  return rawMessage || "Could not update your password. Please try again.";
}
