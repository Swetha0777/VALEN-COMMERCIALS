"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LeafIcon } from "./Icons";

interface PrototypeImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a Next.js optimized remote prototype image with a clean
 * botanical fallback if a temporary stock image fails to load.
 */
export function PrototypeImage({
  src,
  alt,
  fallbackLabel,
  className = "object-cover",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: PrototypeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#eef3eb] via-[#e4ede0] to-[#d9e6d3] p-6 text-center text-[#1e4d2b]"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 shadow-xs">
          <LeafIcon className="h-6 w-6 text-[#1e4d2b]" />
        </div>
        <p className="text-sm font-semibold tracking-tight">
          {fallbackLabel || "Product Showcase Visual"}
        </p>
        <p className="mt-1 text-xs text-[#4a5a4e]">Prototype Image Placeholder</p>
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
