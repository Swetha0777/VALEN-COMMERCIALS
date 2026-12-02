import React from "react";
import Link from "next/link";
import { CATEGORIES, NAV_LINKS } from "@/data/catalog";
import { BUSINESS_EMAIL, getDirectEmailUrl } from "@/lib/email";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/lib/whatsapp";
import { EmailSlot } from "./EmailSlot";
import { ArrowRightIcon, LeafIcon } from "./Icons";
import { WhatsAppSlot } from "./WhatsAppSlot";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#153522] text-[#d7e5d9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Short Description */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#235136] text-[#faf7f0]">
                <LeafIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold tracking-tight text-[#faf7f0]">
                  VELAN COMMERCIALS
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#a5c0aa]">
                  Supermarket &amp; Food Supplier
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b9cebd]">
              Supermarket and food-products supplier showcasing fresh
              vegetables, greens, spices, and dried &amp; processed food
              products.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#faf7f0]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#b9cebd] transition-colors hover:text-[#faf7f0]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[#b9cebd] transition-colors hover:text-[#faf7f0]"
                >
                  Enquire Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories (4 categories only) */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#faf7f0]">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="text-[#b9cebd] transition-colors hover:text-[#faf7f0]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Direct Channels */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#faf7f0]">
              Contact &amp; Enquiries
            </h3>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#b9cebd]">
              <li>[Business Address Placeholder]</li>
              <li>
                WhatsApp:{" "}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#faf7f0] underline-offset-4 hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href={getDirectEmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Opens Gmail compose to email ${BUSINESS_EMAIL}`}
                  className="text-[#faf7f0] underline-offset-4 hover:underline"
                >
                  {BUSINESS_EMAIL}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#faf7f0] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#153522] transition-colors hover:bg-[#e9efe5]"
              >
                Enquire Now
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <WhatsAppSlot
                variant="dark"
                label="Chat with us on WhatsApp"
                className="w-full py-2.5 text-xs"
              />
              <EmailSlot
                mode="direct"
                variant="dark"
                label="Email Us"
                className="w-full py-2.5 text-xs"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-[#9cb5a1] sm:flex-row sm:items-center">
          <p>&copy; {year} VELAN COMMERCIALS. All rights reserved.</p>
          <p>Product Showcase &amp; Business Enquiry Website</p>
        </div>
      </div>
    </footer>
  );
}
