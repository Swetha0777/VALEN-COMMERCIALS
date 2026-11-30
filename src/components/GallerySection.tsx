import React from "react";
import { GALLERY_ITEMS } from "@/data/catalog";
import { PrototypeImage } from "./PrototypeImage";

export function GallerySection() {
  return (
    <section id="gallery" className="bg-[#faf9f5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1e4d2b]">
              Visual Showcase
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18221b] sm:text-4xl">
              Produce &amp; Product Gallery
            </h2>
            <p className="mt-3 text-base text-[#4a5a4e]">
              A preview across our fresh vegetables, greens, fruits, spices, and
              dried product lines. Prototype imagery shown here will be updated
              with approved photography.
            </p>
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:grid-cols-4">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl border border-[#e2e6df] bg-[#eef3eb] ${
                item.spanClass ?? ""
              }`}
            >
              <PrototypeImage
                src={item.imageUrl}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#122417]/75 via-[#122417]/15 to-transparent"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d5ead8]">
                  {item.category}
                </p>
                <p className="mt-0.5 text-base font-semibold">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
