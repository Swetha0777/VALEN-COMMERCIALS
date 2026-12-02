import React from "react";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

interface WhatsAppSlotProps {
  label: string;
  productName?: string;
  variant?: "light" | "dark" | "inline" | "primary";
  className?: string;
}

/**
 * Click-to-chat WhatsApp enquiry anchor opening the business WhatsApp chat
 * (+919025078762) with a prefilled general or product-specific message.
 */
export function WhatsAppSlot({
  label,
  productName,
  variant = "light",
  className = "",
}: WhatsAppSlotProps) {
  const href = createWhatsAppLink(productName);

  if (variant === "inline") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#1c442d] transition-colors hover:text-[#153522] hover:underline underline-offset-4 ${className}`}
      >
        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  if (variant === "dark") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-white/18 ${className}`}
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#b7dec0]" />
        <span>{label}</span>
      </a>
    );
  }

  if (variant === "primary") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-md bg-[#1c442d] px-6 py-3.5 text-sm font-semibold text-[#faf7f0] transition-colors hover:bg-[#153522] ${className}`}
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md border border-[#1c442d] bg-[#faf7f0] px-5 py-3 text-sm font-medium text-[#1c442d] transition-colors hover:bg-[#e9efe5] ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
