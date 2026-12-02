"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LeafIcon } from "./Icons";

interface PrototypeImageProps {
  src?: string | null;
  alt: string;
  fallbackLabel?: string;
  isIllustrativeFallback?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a product or category photograph with a clearly marked illustrative
 * placeholder fallback whenever an image is missing or fails to load.
 */
export function PrototypeImage({
  src,
  alt,
  fallbackLabel,
  isIllustrativeFallback = false,
  className = "object-cover",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: PrototypeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError || isIllustrativeFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#c8c0ae] bg-gradient-to-br from-[#f3efe4] via-[#eaece4] to-[#dfe7da] p-6 text-center text-[#1c442d]"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-2xs">
          <LeafIcon className="h-6 w-6 text-[#1c442d]" />
        </div>
        <p className="font-serif text-base font-semibold tracking-tight text-[#1c221d]">
          {fallbackLabel || "Product Showcase"}
        </p>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a5b2e]">
          Illustrative Placeholder Image
        </p>
        <p className="mt-1 max-w-[220px] text-[11px] leading-snug text-[#536256]">
          Representative visual — actual product photo will be uploaded by
          admin.
        </p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
