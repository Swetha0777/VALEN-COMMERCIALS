"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ArrowRightIcon, CheckCircleIcon, LeafIcon } from "./Icons";

function formatUpdatePasswordError(rawMessage: string): string {
  const lower = rawMessage.toLowerCase();
  if (lower.includes("different from the old password")) {
    return "Your new password must be different from your current password.";
  }
  if (lower.includes("at least")) {
    return rawMessage;
  }
  if (
    lower.includes("session") ||
    lower.includes("expired") ||
    lower.includes("token")
  ) {
    return "This password reset link is invalid or has expired. Please request a new reset link.";
  }
  return rawMessage || "Could not update your password. Please try again.";
}

export function ResetPasswordClient() {
  const [status, setStatus] = useState<
    "checking" | "ready" | "invalid" | "updated"
  >("checking");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || session) {
        setStatus((prev) => (prev === "updated" ? "updated" : "ready"));
      }
    });

    async function verifyRecoverySession() {
      const search = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(
        window.location.hash.replace(/^#/, "")
      );

      const urlError =
        search.get("error_description") ||
        hashParams.get("error_description") ||
        search.get("error") ||
        hashParams.get("error");

      if (urlError) {
        if (!active) return;
        setErrorMessage(
          "This password reset link is invalid or has expired. Please request a new reset email."
        );
        setStatus("invalid");
        return;
      }

      const tokenHash = search.get("token_hash");
      const otpType = search.get("type");
      if (tokenHash && otpType === "recovery") {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: "recovery",
        });
        if (!active) return;
        if (error) {
          setErrorMessage(
            "This password reset link is invalid or has expired. Please request a new reset email."
          );
          setStatus("invalid");
          return;
        }
        setStatus("ready");
        return;
      }

      // createBrowserClient automatically exchanges ?code=... or #access_token=...
      // during initialization, which getSession() awaits.
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!active) return;

      if (session) {
        setStatus("ready");
      } else {
        setErrorMessage(
          "No active password recovery session was found. Please request a new reset link from Admin Login."
        );
        setStatus("invalid");
      }
    }

    void verifyRecoverySession();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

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
      setStatus("updated");
      setIsUpdating(false);
    } catch {
      setErrorMessage(
        "Unable to update password right now. Please check your connection and try again."
      );
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#faf7f0] px-4 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#1c442d] text-[#faf7f0]">
            <LeafIcon className="h-4.5 w-4.5" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-base font-semibold tracking-tight text-[#1c221d]">
              VELAN COMMERCIALS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#536256]">
              Admin Portal
            </span>
          </span>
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

              <Link
                href="/admin/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522]"
              >
                Return to Admin Login
                <ArrowRightIcon className="h-4 w-4" />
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
