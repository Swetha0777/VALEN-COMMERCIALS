"use client";

import React, { useState } from "react";
import { NAV_LINKS } from "@/data/catalog";
import { ArrowRightIcon, CloseIcon, LeafIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  onEnquireClick?: () => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e2e6df] bg-[#faf9f5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e4d2b] text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
            <LeafIcon className="h-5 w-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-[#18221b] sm:text-lg">
              VELAN COMMERCIALS
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4a5a4e]">
              Supermarket &amp; Food Supplier
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#3b4a3f] transition-colors duration-200 hover:text-[#1e4d2b]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={() => onEnquireClick?.()}
            className="hidden items-center gap-2 rounded-full bg-[#1e4d2b] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#14361d] hover:shadow-sm md:inline-flex"
          >
            Enquire Now
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e6df] bg-white text-[#18221b] transition-colors hover:bg-[#f1f5ee] md:hidden"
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

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#e2e6df] bg-[#faf9f5] px-4 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#18221b] transition-colors hover:bg-[#f1f5ee] hover:text-[#1e4d2b]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => {
                setMobileOpen(false);
                onEnquireClick?.();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1e4d2b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14361d]"
            >
              Enquire Now
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
