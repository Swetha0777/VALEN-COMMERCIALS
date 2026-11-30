import React from "react";
import { ArrowRightIcon, BuildingIcon, CheckCircleIcon } from "./Icons";

interface SupplyEnquirySectionProps {
  onEnquireClick: (topic: string) => void;
}

export function SupplyEnquirySection({
  onEnquireClick,
}: SupplyEnquirySectionProps) {
  return (
    <section
      id="supply"
      className="relative overflow-hidden bg-[#14361d] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2e6f40]/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#d5ead8]">
            <BuildingIcon className="h-3.5 w-3.5" />
            <span>Supply &amp; Business Enquiries</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Enquiries Open for Buyers Across Areas &amp; States
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d9e7dc]">
            Whether you are checking availability for everyday supermarket
            products or exploring commercial supply for dried &amp; processed
            powders like Onion Flakes, Tomato Dry Powder, and Drumstick Dry
            Powder, buyers from different locations are welcome to get in touch
            with VELAN COMMERCIALS.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            <li className="flex items-start gap-2.5 text-sm text-[#e8f2ea]">
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#9fd4aa]" />
              <span>Discuss current product availability directly</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-[#e8f2ea]">
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#9fd4aa]" />
              <span>Enquire about fresh produce, spices, and dry powders</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-[#e8f2ea]">
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#9fd4aa]" />
              <span>Share your location and requirement details</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-[#e8f2ea]">
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#9fd4aa]" />
              <span>Suitable for retail and commercial buyer discussions</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-xs sm:p-8">
            <h3 className="text-xl font-bold text-white">
              Planning a Supply Enquiry?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#d5ead8]">
              Share the product categories or dried powders you are interested
              in along with your area or state so we can review your enquiry
              once contact channels are connected.
            </p>
            <div className="mt-6">
              <a
                href="#contact"
                onClick={() => onEnquireClick("Business / Supply Enquiry")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#14361d] shadow-sm transition-colors hover:bg-[#eef5ef]"
              >
                Start a Business Enquiry
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
