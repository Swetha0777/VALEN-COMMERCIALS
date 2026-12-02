import React from "react";
import {
  BUSINESS_EMAIL,
  createDirectEmailLink,
  createEmailLink,
} from "@/lib/email";
import { MailIcon } from "./Icons";

interface EmailSlotProps {
  label?: string;
  productName?: string;
  mode?: "direct" | "enquiry";
  variant?: "light" | "dark" | "inline";
  className?: string;
}

/**
 * Gmail compose enquiry link opening Gmail in a new tab addressed to
 * velancommercials@gmail.com. Completely independent from WhatsApp links.
 */
export function EmailSlot({
  label,
  productName,
  mode = "enquiry",
  variant = "light",
  className = "",
}: EmailSlotProps) {
  const resolvedLabel =
    label ?? (mode === "direct" ? "Email Us" : "Send Enquiry");
  const href =
    mode === "direct"
      ? createDirectEmailLink()
      : createEmailLink(productName);
  const titleText = `Opens Gmail compose to email ${BUSINESS_EMAIL}`;

  if (variant === "inline") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={titleText}
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#3b473d] transition-colors hover:text-[#1c442d] hover:underline underline-offset-4 ${className}`}
      >
        <MailIcon className="h-3.5 w-3.5 shrink-0" />
        <span>{resolvedLabel}</span>
      </a>
    );
  }

  if (variant === "dark") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={titleText}
        className={`inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-[#d7e5d9] transition-colors hover:border-white/40 hover:text-[#faf7f0] ${className}`}
      >
        <MailIcon className="h-4 w-4 shrink-0 text-[#a8cfb1]" />
        <span>{resolvedLabel}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={titleText}
      className={`inline-flex items-center justify-center gap-2 rounded-md border border-[#cfc8b6] bg-white px-5 py-3 text-sm font-medium text-[#1c221d] transition-colors hover:border-[#1c442d] hover:bg-[#f3efe4] ${className}`}
    >
      <MailIcon className="h-4 w-4 shrink-0 text-[#1c442d]" />
      <span>{resolvedLabel}</span>
    </a>
  );
}
