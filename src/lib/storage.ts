import type { SupabaseClient } from "@supabase/supabase-js";

export const PRODUCT_IMAGES_BUCKET = "product-images";
export const MAX_PRODUCT_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp"]);

function extractFileExtension(fileName: string, mimeType: string): string {
  const fromName = fileName.split(".").pop()?.trim().toLowerCase() ?? "";
  if (ALLOWED_EXTENSIONS.has(fromName)) {
    return fromName;
  }

  if (mimeType === "image/png") return "png";
  if (mimeType === "image/webp") return "webp";
  return "jpg";
}

function createRandomToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().slice(0, 12);
  }
  return Math.random().toString(36).slice(2, 12);
}

export function validateProductImageFile(file: File): string | null {
  if (file.size <= 0) {
    return "The selected image file is empty.";
  }

  if (file.size > MAX_PRODUCT_IMAGE_BYTES) {
    return "Image file is too large. Please select an image under 5 MB.";
  }

  const ext = file.name.split(".").pop()?.trim().toLowerCase() ?? "";
  const mime = file.type.trim().toLowerCase();
  const hasAllowedMime = mime ? ALLOWED_MIME_TYPES.has(mime) : false;
  const hasAllowedExt = ALLOWED_EXTENSIONS.has(ext);

  if (!hasAllowedMime && !hasAllowedExt) {
    return "Unsupported file type. Please choose a JPG, JPEG, PNG, or WebP image.";
  }

  return null;
}

export function createUniqueProductImagePath(
  productSlug: string,
  file: File
): string {
  const safeSlug =
    productSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "") || "product";

  const ext = extractFileExtension(file.name, file.type);
  return `products/${safeSlug}-${Date.now()}-${createRandomToken()}.${ext}`;
}

function formatStorageUploadError(rawMessage: string): string {
  const lower = rawMessage.toLowerCase();
  if (lower.includes("bucket not found") || lower.includes("nosuchbucket")) {
    return `Storage bucket "${PRODUCT_IMAGES_BUCKET}" was not found. Please run the Supabase storage setup migration first.`;
  }
  if (
    lower.includes("row-level security") ||
    lower.includes("permission") ||
    lower.includes("unauthorized")
  ) {
    return "Permission denied while uploading image. Please make sure you are signed in as an admin and Storage policies allow authenticated uploads.";
  }
  return rawMessage || "Failed to upload product image.";
}

export async function uploadProductImage(
  supabase: SupabaseClient,
  params: { file: File; productSlug: string }
): Promise<{
  publicUrl: string | null;
  path: string | null;
  error: string | null;
}> {
  const validationError = validateProductImageFile(params.file);
  if (validationError) {
    return { publicUrl: null, path: null, error: validationError };
  }

  const storagePath = createUniqueProductImagePath(
    params.productSlug,
    params.file
  );

  const { error: uploadError } = await supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .upload(storagePath, params.file, {
      contentType: params.file.type || undefined,
      upsert: false,
    });

  if (uploadError) {
    return {
      publicUrl: null,
      path: null,
      error: formatStorageUploadError(uploadError.message),
    };
  }

  const { data } = supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .getPublicUrl(storagePath);

  if (!data?.publicUrl) {
    return {
      publicUrl: null,
      path: storagePath,
      error: "Image uploaded, but could not generate a public image URL.",
    };
  }

  return {
    publicUrl: data.publicUrl,
    path: storagePath,
    error: null,
  };
}
