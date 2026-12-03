import React from "react";
import Link from "next/link";
import { CATEGORIES, HERO_MEDIA } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-[#faf7f0] pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pb-12 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy */}
          <div className="animate-fade-up min-w-0 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Supermarket &amp; Food-Products Supplier
            </p>

            <h1 className="mt-5 font-serif text-[2.15rem] font-semibold leading-[1.1] tracking-tight text-[#1c221d] sm:text-5xl lg:text-[3.6rem]">
              Quality Food Products,{" "}
              <br className="hidden sm:inline" />
              Reliable Supply.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#4d594f] sm:text-lg">
              VELAN COMMERCIALS showcases fresh vegetables, greens, culinary
              spices, and dried &amp; processed food products—serving both
              everyday shoppers and business buyers.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#1c442d] px-7 py-3.5 text-sm font-medium text-[#faf7f0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#153522]"
              >
                Explore Products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#cfc8b6] bg-transparent px-7 py-3.5 text-sm font-medium text-[#1c221d] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1c442d] hover:bg-[#f3efe4]"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* Visual-First Two-Image Diptych */}
          <div className="animate-fade-up-delay min-w-0 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-12 sm:gap-4">
              <div className="group relative aspect-[4/3] min-h-[220px] overflow-hidden rounded-lg bg-[#e9efe5] sm:col-span-8 sm:aspect-[4/4.3]">
                <PrototypeImage
                  src={HERO_MEDIA.primary.url}
                  alt={HERO_MEDIA.primary.alt}
                  fallbackLabel="VELAN COMMERCIALS Fresh Produce"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                />
              </div>

              <div className="group relative aspect-[16/9] min-h-[180px] overflow-hidden rounded-lg bg-[#e9efe5] sm:col-span-4 sm:aspect-auto sm:h-full">
                <PrototypeImage
                  src={HERO_MEDIA.secondary.url}
                  alt={HERO_MEDIA.secondary.alt}
                  fallbackLabel="Spices & Dried Products"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, 22vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Short Introduction & Category Strip */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#dfd8ca] pt-6 sm:mt-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#667268]">
            Explore Categories
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#2c382e]">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/products/${category.slug}`}
                className="transition-colors hover:text-[#1c442d] hover:underline underline-offset-4"
              >
                {category.shortName}
              </Link>
            ))}
          </div>
        </div>

        {/* Supplier Trust Statement */}
        <div className="mt-8 border-t border-[#dfd8ca]/75 pt-6 text-center sm:mt-9">
          <p className="font-serif text-xl font-semibold tracking-tight text-[#1c442d] sm:text-2xl">
            <span className="rounded bg-[#e9efe5] px-2 py-0.5 text-[#1c442d]">
              30+
            </span>{" "}
            <span className="italic">Trusted Suppliers</span>
          </p>
          <p className="mt-1.5 font-serif text-xs italic text-[#536256] sm:text-sm">
            Our products are sourced through a network of 30+ trusted suppliers.
          </p>
        </div>
      </div>
    </section>
  );
}
