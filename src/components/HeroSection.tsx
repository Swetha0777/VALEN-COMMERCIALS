import React from "react";
import { CATEGORIES, HERO_IMAGE } from "@/data/catalog";
import { ArrowRightIcon, LeafIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

interface HeroSectionProps {
  onEnquireClick?: () => void;
}

export function HeroSection({ onEnquireClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#f1f5ee] via-[#f7f8f3] to-[#faf9f5] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#dce8d5]/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy Column */}
        <div className="animate-fade-up lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e2cf] bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1e4d2b] shadow-2xs">
            <LeafIcon className="h-3.5 w-3.5" />
            <span>Supermarket &amp; Food-Products Supplier</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-[#18221b] sm:text-5xl lg:text-[3.35rem]">
            Quality Food Products &amp; Reliable Supply for Every Kitchen
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4a5a4e] sm:text-lg">
            VELAN COMMERCIALS showcases fresh vegetables, greens, fruits,
            culinary spices, and dried &amp; processed food ingredients—welcoming
            both everyday retail customers and business buyers seeking dependable
            product enquiries.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-[#1e4d2b] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14361d] hover:shadow-md"
            >
              Explore Products
              <ArrowRightIcon className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              onClick={() => onEnquireClick?.()}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9d4c4] bg-white px-7 py-3.5 text-sm font-semibold text-[#18221b] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1e4d2b] hover:bg-[#f1f5ee]"
            >
              Enquire Now
            </a>
          </div>

          {/* Core Categories Strip */}
          <div className="mt-10 border-t border-[#e2e6df] pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6d60]">
              Core Product Lines
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href="#categories"
                  className="rounded-full border border-[#dce3d7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#2c3b30] transition-colors hover:border-[#1e4d2b] hover:text-[#1e4d2b]"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Column */}
        <div className="animate-fade-up-delay-1 lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#dce3d7] bg-[#e8efe4] shadow-xl sm:aspect-[5/4]">
              <PrototypeImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                fallbackLabel="VELAN COMMERCIALS Fresh Produce & Food Supply"
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#14291a]/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-white/92 p-4 shadow-md backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1e4d2b]">
                      Product Showcase
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#18221b] sm:text-base">
                      Fresh Produce, Spices &amp; Dehydrated Powders
                    </p>
                  </div>
                  <a
                    href="#products"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e4d2b] hover:underline sm:mt-0"
                  >
                    View Featured Items
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
