import React from "react";
import { CATEGORIES, WHY_CHOOSE_ITEMS } from "@/data/catalog";
import { PrototypeImage } from "./PrototypeImage";
import { RevealOnScroll } from "./RevealOnScroll";

export function AboutAndWhySection() {
  return (
    <>
      {/* 5. About VELAN COMMERCIALS */}
      <section id="about" className="bg-[#faf7f0] py-20 sm:py-24 lg:py-28">
        <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg bg-[#e9efe5]">
                <PrototypeImage
                  src="https://images.unsplash.com/photo-1663753489332-626c2786e1a0?auto=format&fit=crop&w=1100&q=85"
                  alt="Fresh produce and supermarket vegetable display"
                  fallbackLabel="VELAN COMMERCIALS"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
                About VELAN COMMERCIALS
              </p>

              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#1c221d] sm:text-4xl lg:text-[2.65rem]">
                A Supermarket &amp; Food-Products Supplier Built Around Core
                Essentials
              </h2>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#4d594f]">
                <p>
                  <strong className="font-semibold text-[#1c221d]">
                    VELAN COMMERCIALS
                  </strong>{" "}
                  brings together everyday supermarket produce and shelf-ready
                  dried food products under a single, dependable roof.
                </p>
                <p>
                  Our offerings encompass{" "}
                  <strong className="font-medium text-[#1c221d]">
                    vegetables, greens, and spices
                  </strong>
                  , as well as{" "}
                  <strong className="font-medium text-[#1c221d]">
                    dried &amp; processed products
                  </strong>{" "}
                  such as Onion Flakes, Tomato Dry Powder, and Drumstick Dry
                  Powder.
                </p>
                <p>
                  This showcase is designed for both retail customers and
                  trade buyers seeking clear product visibility and direct
                  enquiry channels.
                </p>
              </div>

              <div className="mt-10 grid gap-6 border-t border-[#dfd8ca] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
                    Supplied Categories
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c382e]">
                    {CATEGORIES.map((c) => c.name).join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c442d]">
                    Featured Dry Line
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c382e]">
                    Onion Flakes, Tomato Dry Powder, and Drumstick Dry Powder.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. Why Choose Us - Light Botanical Sage Band */}
      <section className="border-y border-[#d6dfd0] bg-[#e9efe5] py-20 sm:py-24">
        <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1c221d] sm:text-4xl">
              Simple, Honest &amp; Buyer-Focused
            </h2>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="border-t border-[#c4d0bd] pt-6 transition-colors duration-200 hover:border-[#1c442d]"
              >
                <span className="font-serif text-2xl font-semibold text-[#8a5b2e]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#1c221d]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#465448]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
