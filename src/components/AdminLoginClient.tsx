"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowRightIcon, LeafIcon } from "./Icons";

function formatLoginErrorMessage(rawMessage: string): string {
  const lower = rawMessage.toLowerCase();
  if (
    lower.includes("invalid login credentials") ||
    lower.includes("invalid_credentials")
  ) {
    return "Invalid email or password. Please check your credentials and try again.";
  }
  if (lower.includes("email not confirmed")) {
    return "Your admin account email is not confirmed yet. Please confirm it in Supabase before signing in.";
  }
  if (lower.includes("too many requests") || lower.includes("rate limit")) {
    return "Too many login attempts. Please wait a moment and try again.";
  }
  return rawMessage || "Unable to sign in right now. Please try again.";
}

function formatResetRequestError(rawMessage: string): string {
  const lower = rawMessage.toLowerCase();
  if (lower.includes("invalid format") || lower.includes("unable to validate email")) {
    return "Please enter a valid admin email address.";
  }
  if (lower.includes("too many requests") || lower.includes("rate limit")) {
    return "Too many password reset requests. Please wait a moment and try again.";
  }
  return rawMessage || "Unable to send the password reset email. Please try again.";
}

export function AdminLoginClient() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "forgot">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [resetEmail, setResetEmail] = useState("");
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetSuccess, setResetSuccess] = useState<string | null>(null);
  const [isSendingReset, setIsSendingReset] = useState(false);

  const openForgotPasswordMode = () => {
    setResetEmail((prev) => prev || email.trim());
    setResetError(null);
    setResetSuccess(null);
    setErrorMessage(null);
    setMode("forgot");
  };

  const returnToLoginMode = () => {
    setResetError(null);
    setResetSuccess(null);
    setMode("login");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter both your email and password.");
      return;
    }

    setIsSubmitting(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        setErrorMessage(formatLoginErrorMessage(error.message));
        setIsSubmitting(false);
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setErrorMessage(
        "Unable to reach the authentication service. Please check your connection and try again."
      );
      setIsSubmitting(false);
    }
  };

  const handleResetPasswordRequest = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setResetError(null);
    setResetSuccess(null);

    const trimmedEmail = resetEmail.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setResetError("Please enter a valid admin email address.");
      return;
    }

    setIsSendingReset(true);

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/admin/reset-password`;
      const { error } = await supabase.auth.resetPasswordForEmail(
        trimmedEmail,
        { redirectTo }
      );

      if (error) {
        setResetError(formatResetRequestError(error.message));
        setIsSendingReset(false);
        return;
      }

      setResetSuccess(
        "Password reset email sent. Please check your email and open the newest link once directly in this browser."
      );
      setIsSendingReset(false);
    } catch {
      setResetError(
        "Unable to reach the authentication service. Please check your connection and try again."
      );
      setIsSendingReset(false);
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
          href="/"
          className="text-xs font-medium text-[#536256] transition-colors hover:text-[#1c442d]"
        >
          &larr; Public Website
        </Link>
      </div>

      <main className="mx-auto my-10 w-full max-w-md">
        <div className="rounded-lg border border-[#dfd8ca] bg-white p-7 sm:p-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a5b2e]">
            Business / Admin Only
          </p>

          {mode === "login" ? (
            <>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1c221d]">
                Admin Login
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#4d594f]">
                Sign in to access VELAN COMMERCIALS store and product management.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter your admin email"
                    className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="admin-password"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={openForgotPasswordMode}
                      className="text-xs font-medium text-[#1c442d] transition-colors hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    disabled={isSubmitting}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter password"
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
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Signing in..." : "Login"}
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1c221d]">
                Reset Password
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#4d594f]">
                Enter your admin email address to receive a password reset link.
              </p>

              <form
                onSubmit={handleResetPasswordRequest}
                className="mt-7 space-y-5"
              >
                <div>
                  <label
                    htmlFor="admin-reset-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Admin Email
                  </label>
                  <input
                    id="admin-reset-email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={isSendingReset}
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (resetError) setResetError(null);
                      if (resetSuccess) setResetSuccess(null);
                    }}
                    placeholder="Enter your admin email"
                    className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                </div>

                {resetError && (
                  <div
                    role="alert"
                    className="rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-xs font-medium leading-relaxed text-[#8b2d22]"
                  >
                    {resetError}
                  </div>
                )}

                {resetSuccess && (
                  <div
                    role="status"
                    className="rounded-md border border-[#c4d0bd] bg-[#e9efe5] px-4 py-3 text-xs font-medium leading-relaxed text-[#1c442d]"
                  >
                    {resetSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSendingReset}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSendingReset ? "Sending reset link..." : "Send Reset Link"}
                  <ArrowRightIcon className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={returnToLoginMode}
                  className="w-full text-center text-xs font-medium text-[#1c442d] transition-colors hover:underline"
                >
                  &larr; Back to Admin Login
                </button>
              </form>
            </>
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
