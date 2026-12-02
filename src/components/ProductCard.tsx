import React from "react";
import Link from "next/link";
import { ProductItem } from "@/data/catalog";
import { BUSINESS_EMAIL, createEmailLink } from "@/lib/email";
import { resolveProductImage } from "@/lib/productImages";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { EyeIcon, MailIcon, WhatsAppIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

interface ProductCardProps {
  product: ProductItem;
}

/**
 * Reusable product showcase card used on Home and category pages.
 * Displays availability status, optional quantity/unit, View Product,
 * WhatsApp, and Email actions.
 */
export function ProductCard({ product }: ProductCardProps) {
  const resolvedImage = resolveProductImage({
    name: product.name,
    imageUrl: product.image,
    imageAlt: product.imageAlt,
    isIllustrativeImage: product.isIllustrativeImage,
  });

  const detailHref = `/products/${product.categorySlug}/${product.slug}`;
  const whatsappHref = createWhatsAppLink(product.name);
  const emailHref = createEmailLink(product.name);

  return (
    <article className="group flex flex-col">
      <Link
        href={detailHref}
        className="relative aspect-[4/4.1] w-full overflow-hidden rounded-lg bg-[#e9efe5]"
      >
        <PrototypeImage
          src={resolvedImage.src}
          alt={resolvedImage.alt}
          fallbackLabel={product.name}
          isIllustrativeFallback={resolvedImage.isIllustrativeFallback}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </Link>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
            {product.category}
          </p>
          <span className="text-[11px] font-semibold text-[#1c442d]">
            {product.available ? "Available" : "Out of Stock"}
            {product.available && product.quantity > 0
              ? ` · ${product.quantity} ${product.unit}`
              : ""}
          </span>
        </div>

        <Link href={detailHref} className="mt-2 inline-block">
          <h3 className="font-serif text-2xl font-semibold text-[#1c221d] transition-colors group-hover:text-[#1c442d]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4d594f]">
          {product.description}
        </p>

        <div className="mt-6 space-y-2.5 border-t border-[#e2dac9] pt-4">
          <Link
            href={detailHref}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#c8c0ae] bg-[#faf7f0] px-4 py-2.5 text-xs font-semibold text-[#1c221d] transition-colors hover:border-[#1c442d] hover:bg-white"
          >
            <EyeIcon className="h-3.5 w-3.5" />
            View Product
          </Link>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1c442d] px-3 py-2.5 text-xs font-semibold text-[#faf7f0] transition-colors hover:bg-[#153522]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              WhatsApp
            </a>

            <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
              title={`Opens Gmail compose to email ${BUSINESS_EMAIL}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#c8c0ae] bg-white px-3 py-2.5 text-xs font-semibold text-[#1c221d] transition-colors hover:border-[#1c442d] hover:bg-[#f3efe4]"
            >
              <MailIcon className="h-3.5 w-3.5 shrink-0 text-[#1c442d]" />
              Email
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
