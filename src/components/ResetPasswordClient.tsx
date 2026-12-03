"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  formatResetRequestError,
  formatUpdatePasswordError,
  getAdminResetRedirectUrl,
} from "@/lib/supabase/authHelpers";
import { ArrowRightIcon, CheckCircleIcon } from "./Icons";

// Deduplicate one-time token/code verifications across React StrictMode
// double-mounts so a single-use recovery credential is never consumed twice.
const pendingTokenVerifications = new Map<
  string,
  Promise<{ error: string | null }>
>();

const pendingCodeExchanges = new Map<
  string,
  Promise<{ hasSession: boolean; error: string | null }>
>();

function verifyRecoveryTokenOnce(
  tokenHash: string
): Promise<{ error: string | null }> {
  const existing = pendingTokenVerifications.get(tokenHash);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: "recovery",
    });
    return { error: error ? error.message : null };
  })();

  pendingTokenVerifications.set(tokenHash, promise);
  return promise;
}

function exchangeCodeOnce(
  code: string
): Promise<{ hasSession: boolean; error: string | null }> {
  const existing = pendingCodeExchanges.get(code);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const supabase = createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    return {
      hasSession: Boolean(data?.session),
      error: error ? error.message : null,
    };
  })();

  pendingCodeExchanges.set(code, promise);
  return promise;
}

function formatLinkErrorMessage(
  errorCode: string | null,
  rawErrorDescription: string | null
): string {
  if (errorCode === "otp_expired") {
    return "This password reset link has expired or was already used (for example, by an email preview/security scanner or clicking an older link). Request a new reset link below and open the latest email directly in this browser.";
  }
  if (rawErrorDescription) {
    const lower = rawErrorDescription.toLowerCase();
    if (lower.includes("code verifier") || lower.includes("pkce")) {
      return "Please request a new reset link below and open it in this same browser so your recovery session can be verified.";
    }
    return rawErrorDescription;
  }
  return "This password reset link is invalid or has expired. Request a new reset link below.";
}

interface ResetPasswordClientProps {
  initialErrorCode?: string | null;
  initialErrorDescription?: string | null;
}

export function ResetPasswordClient({
  initialErrorCode = null,
  initialErrorDescription = null,
}: ResetPasswordClientProps) {
  const [status, setStatus] = useState<
    "checking" | "ready" | "invalid" | "updated"
  >(() => (initialErrorCode || initialErrorDescription ? "invalid" : "checking"));
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(() =>
    initialErrorCode || initialErrorDescription
      ? formatLinkErrorMessage(initialErrorCode, initialErrorDescription)
      : null
  );
  const [isUpdating, setIsUpdating] = useState(false);

  const [resendEmail, setResendEmail] = useState("");
  const [resendError, setResendError] = useState<string | null>(null);
  const [resendSuccess, setResendSuccess] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (initialErrorCode || initialErrorDescription) {
      return;
    }

    let active = true;
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || session) {
        setStatus((prev) => (prev === "updated" ? "updated" : "ready"));
        setErrorMessage(null);
      }
    });

    async function verifyRecoverySession() {
      const search = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(
        window.location.hash.replace(/^#/, "")
      );

      const urlErrorCode =
        search.get("error_code") ||
        hashParams.get("error_code") ||
        search.get("error") ||
        hashParams.get("error");
      const urlErrorDescription =
        search.get("error_description") || hashParams.get("error_description");

      if (urlErrorCode || urlErrorDescription) {
        if (!active) return;
        setErrorMessage(
          formatLinkErrorMessage(urlErrorCode, urlErrorDescription)
        );
        setStatus("invalid");
        return;
      }

      const tokenHash = search.get("token_hash");
      const otpType = search.get("type");
      if (tokenHash && otpType === "recovery") {
        const result = await verifyRecoveryTokenOnce(tokenHash);
        if (!active) return;
        if (result.error) {
          setErrorMessage(
            formatLinkErrorMessage("otp_expired", result.error)
          );
          setStatus("invalid");
          return;
        }
        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname
        );
        setStatus("ready");
        return;
      }

      // Inspect initialize() result directly so any PKCE/URL exchange error
      // encountered by GoTrueClient._initialize() is surfaced accurately instead
      // of calling exchangeCodeForSession() a second time after verifier eviction.
      const initResult = await supabase.auth.initialize();
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (!active) return;

      if (session) {
        const { error: userError } = await supabase.auth.getUser();
        if (!active) return;
        if (!userError) {
          setStatus("ready");
          return;
        }
      }

      if (initResult?.error) {
        const initCode =
          "code" in initResult.error &&
          typeof initResult.error.code === "string"
            ? initResult.error.code
            : null;
        setErrorMessage(
          formatLinkErrorMessage(initCode, initResult.error.message)
        );
        setStatus("invalid");
        return;
      }

      // Only run manual exchangeCodeForSession() when ?code= is STILL in the URL
      // (meaning GoTrueClient._initialize() ran earlier on another route before
      // client navigation and did not process or strip this URL's code).
      const remainingSearch = new URLSearchParams(window.location.search);
      const remainingAuthCode = remainingSearch.get("code");
      if (remainingAuthCode) {
        const exchangeResult = await exchangeCodeOnce(remainingAuthCode);
        if (!active) return;
        if (exchangeResult.hasSession) {
          window.history.replaceState(
            window.history.state,
            "",
            window.location.pathname
          );
          setStatus("ready");
          return;
        }
        setErrorMessage(
          formatLinkErrorMessage(
            null,
            exchangeResult.error ||
              "Could not verify this password reset link in the current browser session. Request a fresh reset link below and open it in this same browser."
          )
        );
        setStatus("invalid");
        return;
      }

      if (sessionError) {
        setErrorMessage(
          formatLinkErrorMessage(null, sessionError.message)
        );
        setStatus("invalid");
        return;
      }

      setErrorMessage(
        "No active password recovery session was found. Request a new password reset link below."
      );
      setStatus("invalid");
    }

    void verifyRecoverySession();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [initialErrorCode, initialErrorDescription]);

  const handleUpdatePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (newPassword.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please enter the same password.");
      return;
    }

    setIsUpdating(true);

    try {
      const supabase = createClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setErrorMessage(
          "Your recovery session has expired. Please request a fresh password reset link."
        );
        setIsUpdating(false);
        return;
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setErrorMessage(formatUpdatePasswordError(error.message));
        setIsUpdating(false);
        return;
      }

      // Clear recovery session cleanly so returning to /admin/login displays the login screen.
      await supabase.auth.signOut().catch(() => {});
      setNewPassword("");
      setConfirmPassword("");
      setStatus("updated");
      setIsUpdating(false);
    } catch {
      setErrorMessage(
        "Unable to update password right now. Please check your connection and try again."
      );
      setIsUpdating(false);
    }
  };

  const handleResendReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResendError(null);
    setResendSuccess(null);

    const trimmedEmail = resendEmail.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setResendError("Please enter a valid admin email address.");
      return;
    }

    setIsResending(true);

    try {
      const supabase = createClient();
      const redirectTo = getAdminResetRedirectUrl();
      const { error } = await supabase.auth.resetPasswordForEmail(
        trimmedEmail,
        { redirectTo }
      );

      if (error) {
        setResendError(formatResetRequestError(error.message));
        setIsResending(false);
        return;
      }

      setResendSuccess(
        "Password reset email sent. Open the newest link once directly in this browser."
      );
      setIsResending(false);
    } catch {
      setResendError(
        "Unable to reach the authentication service. Please check your connection and try again."
      );
      setIsResending(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#faf7f0] px-4 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between gap-4">
        <Link href="/" className="inline-flex shrink-0 items-center py-0.5 focus:outline-none">
          <Image
            src="/assets/brand/velan-commercials-logo-transparent.png"
            alt="VELAN COMMERCIALS - Import & Export"
            width={844}
            height={165}
            priority
            className="h-8 w-auto max-w-[195px] object-contain sm:h-10 sm:max-w-[235px]"
          />
        </Link>

        <Link
          href="/admin/login"
          className="text-xs font-medium text-[#536256] transition-colors hover:text-[#1c442d]"
        >
          &larr; Admin Login
        </Link>
      </div>

      <main className="mx-auto my-10 w-full max-w-md">
        <div className="rounded-lg border border-[#dfd8ca] bg-white p-7 sm:p-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a5b2e]">
            Account Security
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1c221d]">
            Set New Password
          </h1>

          {status === "checking" && (
            <p className="mt-4 text-sm text-[#4d594f]">
              Verifying your password reset link...
            </p>
          )}

          {status === "invalid" && (
            <div className="mt-6 space-y-5">
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-xs font-medium leading-relaxed text-[#8b2d22]"
                >
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleResendReset} className="space-y-4">
                <div>
                  <label
                    htmlFor="resend-admin-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Admin Email
                  </label>
                  <input
                    id="resend-admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={isResending}
                    value={resendEmail}
                    onChange={(e) => {
                      setResendEmail(e.target.value);
                      if (resendError) setResendError(null);
                      if (resendSuccess) setResendSuccess(null);
                    }}
                    placeholder="Enter your admin email"
                    className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                </div>

                {resendError && (
                  <div
                    role="alert"
                    className="rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-xs font-medium leading-relaxed text-[#8b2d22]"
                  >
                    {resendError}
                  </div>
                )}

                {resendSuccess && (
                  <div
                    role="status"
                    className="rounded-md border border-[#c4d0bd] bg-[#e9efe5] px-4 py-3 text-xs font-medium leading-relaxed text-[#1c442d]"
                  >
                    {resendSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isResending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isResending ? "Sending reset link..." : "Send New Reset Link"}
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </form>

              <Link
                href="/admin/login"
                className="block text-center text-xs font-medium text-[#1c442d] transition-colors hover:underline"
              >
                &larr; Return to Admin Login
              </Link>
            </div>
          )}

          {status === "ready" && (
            <>
              <p className="mt-2 text-sm leading-relaxed text-[#4d594f]">
                Enter and confirm your new admin password below.
              </p>

              <form onSubmit={handleUpdatePassword} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="new-admin-password"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    New Password
                  </label>
                  <input
                    id="new-admin-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    disabled={isUpdating}
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter new password"
                    className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirm-admin-password"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm-admin-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    disabled={isUpdating}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Re-enter new password"
                    className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-xs font-medium leading-relaxed text-[#8b2d22]"
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isUpdating ? "Updating password..." : "Update Password"}
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </form>
            </>
          )}

          {status === "updated" && (
            <div className="mt-6 space-y-5">
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-md border border-[#c4d0bd] bg-[#e9efe5] px-4 py-3 text-xs font-medium leading-relaxed text-[#1c442d]"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Your password has been updated successfully. You can now sign
                  in with your new password.
                </span>
              </div>

              <Link
                href="/admin/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522]"
              >
                Return to Admin Login
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          )}

          <div className="mt-6 border-t border-[#ece7da] pt-4 text-xs text-[#667268]">
            Authorized VELAN COMMERCIALS administrators only.
          </div>
        </div>
      </main>

      <p className="text-center text-xs text-[#667268]">
        VELAN COMMERCIALS &middot; Internal Management Portal
      </p>
    </div>
  );
}
