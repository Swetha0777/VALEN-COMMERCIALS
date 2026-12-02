"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/catalog";
import { ArrowRightIcon, CloseIcon, LeafIcon, MenuIcon } from "./Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#dfd8ca]/85 bg-[#faf7f0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#1c442d] text-[#faf7f0] transition-transform duration-300 group-hover:scale-105">
            <LeafIcon className="h-4.5 w-4.5" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-tight text-[#1c221d] sm:text-xl">
              VELAN COMMERCIALS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#536256]">
              Supermarket &amp; Food Supplier
            </span>
          </span>
        </Link>

        {/* Minimal Public Navigation: Home, Products, Contact */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#1c442d] after:transition-all after:duration-200 ${
                  active
                    ? "text-[#1c442d] after:w-full"
                    : "text-[#3b473d] hover:text-[#1c442d] after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Enquire Now CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-md bg-[#1c442d] px-5 py-2.5 text-sm font-medium text-[#faf7f0] transition-colors duration-200 hover:bg-[#153522] md:inline-flex"
          >
            Enquire Now
            <ArrowRightIcon className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#d6cfc0] bg-[#faf7f0] text-[#1c221d] transition-colors hover:bg-[#f3efe4] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#dfd8ca] bg-[#faf7f0] px-4 py-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`border-b border-[#ece7da] px-2 py-3.5 text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-[#1c442d]"
                    : "text-[#1c221d] hover:text-[#1c442d]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#1c442d] px-5 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522]"
            >
              Enquire Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
