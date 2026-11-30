import React from "react";
import { CATEGORIES, NAV_LINKS } from "@/data/catalog";
import { LeafIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e2e6df] bg-[#122618] text-[#d5e3d8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2e6f40] text-white">
                <LeafIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-bold tracking-tight text-white">
                  VELAN COMMERCIALS
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#a7c2ad]">
                  Supermarket &amp; Food Supplier
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b7ccb9]">
              A product showcase for fresh vegetables, greens, fruits, spices,
              and dried &amp; processed food ingredients including Onion Flakes,
              Tomato Dry Powder, and Drumstick Dry Powder.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#b7ccb9] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#categories"
                    className="text-[#b7ccb9] transition-colors hover:text-white"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact Placeholders
            </h3>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#b7ccb9]">
              <li>[Business Address Placeholder]</li>
              <li>[Phone Number Placeholder]</li>
              <li>[Email Address Placeholder]</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9cb4a1] sm:flex-row sm:items-center">
          <p>&copy; {year} VELAN COMMERCIALS. All rights reserved.</p>
          <p>Product Showcase &amp; Business Enquiry Portal (Prototype)</p>
        </div>
      </div>
    </footer>
  );
}
