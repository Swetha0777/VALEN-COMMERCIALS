import React from "react";
import { ArrowRightIcon } from "./Icons";

interface CtaSectionProps {
  onEnquireClick: (topic: string) => void;
}

export function CtaSection({ onEnquireClick }: CtaSectionProps) {
  return (
    <section className="bg-[#faf9f5] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#d6e2cf] bg-gradient-to-r from-[#eef4eb] via-[#f4f7f1] to-[#faf9f5] p-8 shadow-xs sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1e4d2b]">
              Get in Touch
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#18221b] sm:text-3xl">
              Interested in Products from VELAN COMMERCIALS?
            </h2>
            <p className="mt-2 text-base text-[#4a5a4e]">
              Reach out with your questions about vegetables, greens, fruits,
              spices, or our dried &amp; processed food powders.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex items-center rounded-full border border-[#c8d5c2] bg-white px-6 py-3 text-sm font-semibold text-[#18221b] transition-colors hover:border-[#1e4d2b] hover:bg-[#f1f5ee]"
            >
              Browse Products
            </a>
            <a
              href="#contact"
              onClick={() => onEnquireClick("General Product Enquiry")}
              className="inline-flex items-center gap-2 rounded-full bg-[#1e4d2b] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#14361d]"
            >
              Contact VELAN COMMERCIALS
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
