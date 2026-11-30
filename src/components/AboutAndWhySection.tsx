import React from "react";
import { CATEGORIES, WHY_CHOOSE_ITEMS } from "@/data/catalog";
import { CheckCircleIcon, LeafIcon, PackageIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

export function AboutAndWhySection() {
  return (
    <section
      id="about"
      className="border-t border-[#e2e6df] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About VELAN COMMERCIALS */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#dce3d7] bg-[#eef3eb] shadow-md">
              <PrototypeImage
                src="https://images.unsplash.com/photo-1663753489332-626c2786e1a0?auto=format&fit=crop&w=1000&q=80"
                alt="Fresh produce and supermarket vegetable and fruit display"
                fallbackLabel="VELAN COMMERCIALS Store & Supply"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f1f5ee] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1e4d2b]">
              <LeafIcon className="h-3.5 w-3.5" />
              <span>About Us</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#18221b] sm:text-4xl">
              About VELAN COMMERCIALS
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4a5a4e]">
              <p>
                <strong className="font-semibold text-[#18221b]">
                  VELAN COMMERCIALS
                </strong>{" "}
                is a supermarket and food-products supplier dedicated to offering
                essential fresh produce alongside dried and processed culinary
                ingredients.
              </p>
              <p>
                Our catalogue brings together everyday{" "}
                <strong className="font-medium text-[#18221b]">
                  vegetables, greens, fruits, and spices
                </strong>
                , as well as value-added{" "}
                <strong className="font-medium text-[#18221b]">
                  dried &amp; processed food products
                </strong>{" "}
                including Onion Flakes, Tomato Dry Powder, and Drumstick Dry
                Powder.
              </p>
              <p>
                This website serves as a clear product showcase so local
                customers and buyers from other areas or states can browse what
                we offer and connect with us directly for product and supply
                enquiries.
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#e2e6df] bg-[#faf9f5] p-4">
                <PackageIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1e4d2b]" />
                <div>
                  <p className="text-sm font-semibold text-[#18221b]">
                    {CATEGORIES.length} Core Categories
                  </p>
                  <p className="mt-0.5 text-xs text-[#4a5a4e]">
                    Vegetables, Greens, Fruits, Spices, and Dried &amp;
                    Processed products.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#e2e6df] bg-[#faf9f5] p-4">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1e4d2b]" />
                <div>
                  <p className="text-sm font-semibold text-[#18221b]">
                    Enquiry-Focused Showcase
                  </p>
                  <p className="mt-0.5 text-xs text-[#4a5a4e]">
                    Direct conversations for product details and supply
                    requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-20 border-t border-[#e2e6df] pt-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1e4d2b]">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18221b] sm:text-4xl">
              A Practical Approach to Food Supply
            </h2>
            <p className="mt-3 text-base text-[#4a5a4e]">
              Focused on clear product presentation, variety across fresh and
              dried items, and responsive enquiry support.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-[#e2e6df] bg-[#faf9f5] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#c2d1bc] hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e4d2b] text-xs font-bold text-white">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#18221b]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a5a4e]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
