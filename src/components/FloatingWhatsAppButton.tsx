import React from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

/**
 * Subtle floating WhatsApp button shown only across public pages via PublicShell.
 * Not included in /admin/login or /admin/dashboard.
 */
export function FloatingWhatsAppButton() {
  const href = getWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VELAN COMMERCIALS on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#2d5e41] bg-[#1c442d] px-4 py-3 text-sm font-medium text-[#faf7f0] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#153522] hover:shadow-lg sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
