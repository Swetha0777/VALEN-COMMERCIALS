import React from "react";
import Link from "next/link";
import { ProductCategory, ProductItem } from "@/data/catalog";
import { resolveProductImage } from "@/lib/productImages";
import { CheckCircleIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";
import { WhatsAppSlot } from "./WhatsAppSlot";
import { EmailSlot } from "./EmailSlot";

interface ProductDetailClientProps {
  category: ProductCategory;
  product: ProductItem | null;
  loadError?: string | null;
}

export function ProductDetailClient({
  category,
  product,
  loadError,
}: ProductDetailClientProps) {
  if (loadError) {
    return (
      <section className="bg-[#faf7f0] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a5b2e]">
            {category.name}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#1c221d] sm:text-4xl">
            Unable to Load Product Details
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#4d594f] sm:text-base">
            Please refresh the page or enquire directly with VELAN COMMERCIALS
            for {category.name.toLowerCase()} availability.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/products/${category.slug}`}
              className="rounded-md bg-[#1c442d] px-5 py-2.5 text-sm font-medium text-[#faf7f0] hover:bg-[#153522]"
            >
              Back to {category.name}
            </Link>
            <WhatsAppSlot variant="light" label="Enquire on WhatsApp" />
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="bg-[#faf7f0] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a5b2e]">
            {category.name}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#1c221d] sm:text-4xl">
            Product Currently Unavailable
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#4d594f] sm:text-base">
            This product is out of stock or no longer listed in the active
            public catalogue. Browse available {category.name.toLowerCase()} or
            contact us for supply updates.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/products/${category.slug}`}
              className="rounded-md bg-[#1c442d] px-5 py-2.5 text-sm font-medium text-[#faf7f0] hover:bg-[#153522]"
            >
              Browse {category.name}
            </Link>
            <WhatsAppSlot variant="light" label="Enquire on WhatsApp" />
          </div>
        </div>
      </section>
    );
  }

  const resolvedImage = resolveProductImage({
    name: product.name,
    imageUrl: product.image,
    imageAlt: product.imageAlt,
    isIllustrativeImage: product.isIllustrativeImage,
  });

  return (
    <section className="bg-[#faf7f0] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#536256]"
        >
          <Link href="/" className="hover:text-[#1c442d]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/products" className="hover:text-[#1c442d]">
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/products/${category.slug}`}
            className="hover:text-[#1c442d]"
          >
            {category.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1c221d]">{product.name}</span>
        </nav>

        {/* Main Selected Product Split (Shows ONLY this selected product) */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-lg bg-[#e9efe5]">
              <PrototypeImage
                src={resolvedImage.src}
                alt={resolvedImage.alt}
                fallbackLabel={product.name}
                isIllustrativeFallback={resolvedImage.isIllustrativeFallback}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/products/${category.slug}`}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a5b2e] hover:underline"
              >
                {product.category}
              </Link>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1c221d] sm:text-4xl lg:text-[2.75rem]">
              {product.name}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#4d594f] sm:text-lg">
              {product.detailDescription}
            </p>

            {/* Product Information Area */}
            <div className="mt-8 border-y border-[#dfd8ca] py-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c442d]">
                Product Information
              </h2>

              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#667268]">Product Name</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1c221d]">
                    {product.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#667268]">Category</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1c221d]">
                    {product.category}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#667268]">Product Form</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1c221d]">
                    {product.form}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#667268]">Availability</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1c442d]">
                    {product.available ? "Available" : "Out of Stock"}
                  </dd>
                </div>
                {product.quantity > 0 && (
                  <div>
                    <dt className="text-xs text-[#667268]">
                      Available Quantity
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1c221d]">
                      {product.quantity} {product.unit}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Culinary & Supply Applications */}
            {product.uses.length > 0 && (
              <div className="mt-7">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#536256]">
                  Culinary &amp; Supply Uses
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {product.uses.map((use) => (
                    <li
                      key={use}
                      className="flex items-start gap-2.5 text-sm text-[#2c382e]"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1c442d]" />
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Primary WhatsApp Enquiry + Email Options */}
            <div className="mt-9 space-y-3">
              <WhatsAppSlot
                variant="primary"
                label="Enquire on WhatsApp"
                productName={product.name}
                className="w-full"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <EmailSlot
                  mode="enquiry"
                  variant="light"
                  label="Send Email Enquiry"
                  productName={product.name}
                  className="w-full"
                />
                <EmailSlot
                  mode="direct"
                  variant="light"
                  label="Email Us"
                  className="w-full"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#dfd8ca] pt-5 text-xs text-[#667268]">
              <Link
                href={`/products/${category.slug}`}
                className="font-semibold text-[#1c442d] hover:underline"
              >
                &larr; Back to {category.name}
              </Link>
              <Link
                href={`/contact?product=${product.slug}`}
                className="font-medium text-[#1c442d] hover:underline"
              >
                Open Contact Page &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
