"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  PRODUCT_UNITS,
  ProductCategory,
  ProductItem,
  ProductUnit,
} from "@/data/catalog";
import { ProductCategorySlug, resolveProductImage } from "@/lib/productImages";
import {
  mapDbRowToProductItem,
  ProductMutationInput,
  PRODUCTS_TABLE,
  SupabaseProductRow,
} from "@/lib/productMappers";
import {
  PRODUCT_IMAGES_BUCKET,
  uploadProductImage,
  validateProductImageFile,
} from "@/lib/storage";
import { formatUpdatePasswordError } from "@/lib/supabase/authHelpers";
import { CloseIcon } from "./Icons";

interface AdminDashboardClientProps {
  initialCategories: ProductCategory[];
  initialProducts: ProductItem[];
  initialLoadError?: string | null;
}

function slugifyProductName(value: string): string {
  return (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "product"
  );
}

function createUniqueSlug(
  baseName: string,
  categorySlug: ProductCategorySlug,
  existingProducts: ProductItem[],
  excludeProductId?: string | null
): string {
  const baseSlug = slugifyProductName(baseName);
  const usedSlugs = new Set(
    existingProducts
      .filter(
        (item) =>
          item.categorySlug === categorySlug && item.id !== excludeProductId
      )
      .map((item) => item.slug)
  );

  if (!usedSlugs.has(baseSlug)) return baseSlug;
  let counter = 2;
  while (usedSlugs.has(`${baseSlug}-${counter}`)) {
    counter += 1;
  }
  return `${baseSlug}-${counter}`;
}

export function AdminDashboardClient({
  initialCategories,
  initialProducts,
  initialLoadError = null,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [quantityDrafts, setQuantityDrafts] = useState<Record<string, string>>(
    {}
  );
  const [activeTab, setActiveTab] = useState<"products" | "categories">(
    "products"
  );
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formName, setFormName] = useState("");
  const [formCategorySlug, setFormCategorySlug] = useState<ProductCategorySlug>(
    initialCategories[0]?.slug ?? "vegetables"
  );
  const [formForm, setFormForm] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [previewObjectUrl, setPreviewObjectUrl] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [formDescription, setFormDescription] = useState("");
  const [formQuantity, setFormQuantity] = useState<number>(10);
  const [formUnit, setFormUnit] = useState<ProductUnit>("kg");
  const [formAvailable, setFormAvailable] = useState<boolean>(true);
  const [formActive, setFormActive] = useState<boolean>(true);

  const [isSavingModal, setIsSavingModal] = useState(false);
  const [busyProductId, setBusyProductId] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [passwordModalError, setPasswordModalError] = useState<string | null>(
    null
  );
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  useEffect(() => {
    return () => {
      if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
      }
    };
  }, [previewObjectUrl]);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(
    initialLoadError
      ? {
          type: "error",
          text: `Failed to load products from database: ${initialLoadError}`,
        }
      : null
  );

  const stats = useMemo(() => {
    const availableCount = products.filter(
      (p) => p.active && p.available
    ).length;
    const outOfStockCount = products.filter((p) => !p.available).length;
    const hiddenCount = products.filter((p) => !p.active).length;
    return {
      total: products.length,
      available: availableCount,
      outOfStock: outOfStockCount,
      hidden: hiddenCount,
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        categoryFilter === "all" || item.categorySlug === categoryFilter;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, categoryFilter, searchTerm]);

  const clearPendingImageSelection = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    setPreviewObjectUrl(null);
    setSelectedImageFile(null);
  };

  const closeModal = () => {
    clearPendingImageSelection();
    setSelectedFileName("");
    setModalError(null);
    setIsDraggingImage(false);
    setModalMode(null);
  };

  const openAddModal = () => {
    clearPendingImageSelection();
    setModalMode("add");
    setEditingId(null);
    setFormName("");
    setFormCategorySlug(initialCategories[0]?.slug ?? "vegetables");
    setFormForm("");
    setFormImageUrl("");
    setSelectedFileName("");
    setModalError(null);
    setIsDraggingImage(false);
    setFormDescription("");
    setFormQuantity(10);
    setFormUnit("kg");
    setFormAvailable(true);
    setFormActive(true);
  };

  const openEditModal = (product: ProductItem) => {
    clearPendingImageSelection();
    setModalMode("edit");
    setEditingId(product.id);
    setFormName(product.name);
    setFormCategorySlug(product.categorySlug);
    setFormForm(product.form);
    const existingUrl = product.image ?? "";
    setFormImageUrl(existingUrl);
    setSelectedFileName(existingUrl ? "Current saved product image" : "");
    setModalError(null);
    setIsDraggingImage(false);
    setFormDescription(product.description);
    setFormQuantity(product.quantity);
    setFormUnit(product.unit);
    setFormAvailable(product.available);
    setFormActive(product.active);
  };

  const handleImageFileSelect = (file: File) => {
    const validationError = validateProductImageFile(file);
    if (validationError) {
      setModalError(validationError);
      return;
    }

    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }

    const nextPreview = URL.createObjectURL(file);
    setSelectedImageFile(file);
    setPreviewObjectUrl(nextPreview);
    setSelectedFileName(file.name);
    setModalError(null);
  };

  const handleFileInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageFileSelect(file);
    }
    event.target.value = "";
  };

  const handleImageDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDraggingImage(false);
    if (isSavingModal) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      handleImageFileSelect(file);
    }
  };

  const handleRemoveImage = () => {
    clearPendingImageSelection();
    setFormImageUrl("");
    setSelectedFileName("");
    setModalError(null);
  };

  const updateProductRow = async (
    productId: string,
    patch: Partial<ProductMutationInput>,
    successFeedback?: string
  ) => {
    setBusyProductId(productId);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from(PRODUCTS_TABLE)
        .update(patch)
        .eq("id", productId)
        .select(
          "id, name, category, slug, product_form, quantity, unit, image_url, description, available, active, created_at"
        )
        .single();

      if (error || !data) {
        setNotice({
          type: "error",
          text: error?.message || "Failed to update product in Supabase.",
        });
        return;
      }

      const updatedItem = mapDbRowToProductItem(data as SupabaseProductRow);
      setProducts((prev) =>
        prev.map((item) => (item.id === productId ? updatedItem : item))
      );
      if (successFeedback) {
        setNotice({ type: "success", text: successFeedback });
      }
      router.refresh();
    } catch {
      setNotice({
        type: "error",
        text: "Network error while updating product. Please try again.",
      });
    } finally {
      setBusyProductId(null);
    }
  };

  const handleQuantityCommit = async (product: ProductItem) => {
    const rawDraft = quantityDrafts[product.id];
    if (rawDraft === undefined) return;

    const parsed = Number(rawDraft);
    const nextQty = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;

    setQuantityDrafts((prev) => {
      const next = { ...prev };
      delete next[product.id];
      return next;
    });

    if (nextQty === product.quantity) return;

    await updateProductRow(
      product.id,
      { quantity: nextQty },
      `Updated "${product.name}" quantity to ${nextQty} ${product.unit}.`
    );
  };

  const handleSaveProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    setModalError(null);

    const trimmedName = formName.trim();
    const trimmedDesc = formDescription.trim();
    if (!trimmedName || !trimmedDesc) {
      setModalError("Please enter both a product name and a description.");
      return;
    }

    const matchedCategory =
      initialCategories.find((c) => c.slug === formCategorySlug) ??
      initialCategories[0];

    const safeQuantity =
      Number.isFinite(formQuantity) && formQuantity >= 0 ? formQuantity : 0;

    setIsSavingModal(true);

    const supabase = createClient();
    const targetSlug = createUniqueSlug(
      trimmedName,
      matchedCategory.slug,
      products,
      modalMode === "edit" ? editingId : null
    );

    let finalImageUrl: string | null = formImageUrl.trim() || null;
    let uploadedStoragePath: string | null = null;

    if (selectedImageFile) {
      const uploadResult = await uploadProductImage(supabase, {
        file: selectedImageFile,
        productSlug: targetSlug,
      });

      if (uploadResult.error || !uploadResult.publicUrl) {
        setModalError(
          uploadResult.error ||
            "Image upload failed. Product was not saved."
        );
        setIsSavingModal(false);
        return;
      }

      finalImageUrl = uploadResult.publicUrl;
      uploadedStoragePath = uploadResult.path;
    }

    try {
      if (modalMode === "add") {
        const payload: ProductMutationInput = {
          name: trimmedName,
          category: matchedCategory.name,
          slug: targetSlug,
          product_form: formForm.trim() || "Wholesale & Retail Supply",
          quantity: safeQuantity,
          unit: formUnit,
          image_url: finalImageUrl,
          description: trimmedDesc,
          available: formAvailable,
          active: formActive,
        };

        const { data, error } = await supabase
          .from(PRODUCTS_TABLE)
          .insert(payload)
          .select(
            "id, name, category, slug, product_form, quantity, unit, image_url, description, available, active, created_at"
          )
          .single();

        if (error || !data) {
          if (uploadedStoragePath) {
            await supabase.storage
              .from(PRODUCT_IMAGES_BUCKET)
              .remove([uploadedStoragePath])
              .catch(() => {});
          }
          setModalError(error?.message || "Failed to add product to Supabase.");
          setIsSavingModal(false);
          return;
        }

        const created = mapDbRowToProductItem(data as SupabaseProductRow);
        setProducts((prev) => [created, ...prev]);
        setNotice({
          type: "success",
          text: `Added "${created.name}" (${created.available ? "Available" : "Out of Stock"}, ${created.active ? "Active" : "Hidden"}) to Supabase.`,
        });
      } else if (modalMode === "edit" && editingId) {
        const existingItem = products.find((p) => p.id === editingId);
        const payload: ProductMutationInput = {
          name: trimmedName,
          category: matchedCategory.name,
          slug: targetSlug,
          product_form:
            formForm.trim() || existingItem?.form || "Wholesale & Retail Supply",
          quantity: safeQuantity,
          unit: formUnit,
          image_url: finalImageUrl,
          description: trimmedDesc,
          available: formAvailable,
          active: formActive,
        };

        const { data, error } = await supabase
          .from(PRODUCTS_TABLE)
          .update(payload)
          .eq("id", editingId)
          .select(
            "id, name, category, slug, product_form, quantity, unit, image_url, description, available, active, created_at"
          )
          .single();

        if (error || !data) {
          if (uploadedStoragePath) {
            await supabase.storage
              .from(PRODUCT_IMAGES_BUCKET)
              .remove([uploadedStoragePath])
              .catch(() => {});
          }
          setModalError(
            error?.message || "Failed to update product in Supabase."
          );
          setIsSavingModal(false);
          return;
        }

        const updated = mapDbRowToProductItem(data as SupabaseProductRow);
        setProducts((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
        setNotice({
          type: "success",
          text: `Updated "${updated.name}" in Supabase.`,
        });
      }

      closeModal();
      router.refresh();
    } catch {
      if (uploadedStoragePath) {
        await supabase.storage
          .from(PRODUCT_IMAGES_BUCKET)
          .remove([uploadedStoragePath])
          .catch(() => {});
      }
      setModalError("Network error while saving product. Please try again.");
    } finally {
      setIsSavingModal(false);
    }
  };

  const handleDeleteProduct = async (product: ProductItem) => {
    setBusyProductId(product.id);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from(PRODUCTS_TABLE)
        .delete()
        .eq("id", product.id);

      if (error) {
        setNotice({
          type: "error",
          text: error.message || "Failed to delete product from Supabase.",
        });
        return;
      }

      setProducts((prev) => prev.filter((item) => item.id !== product.id));
      setNotice({
        type: "success",
        text: `Deleted "${product.name}" from Supabase.`,
      });
      router.refresh();
    } catch {
      setNotice({
        type: "error",
        text: "Network error while deleting product. Please try again.",
      });
    } finally {
      setBusyProductId(null);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setNotice({
        type: "error",
        text: "Could not complete sign out cleanly. Please try again.",
      });
      setIsSigningOut(false);
    }
  };

  const openChangePasswordModal = () => {
    setNewPassword("");
    setConfirmNewPassword("");
    setPasswordModalError(null);
    setChangePasswordOpen(true);
  };

  const closeChangePasswordModal = () => {
    if (isUpdatingPassword) return;
    setNewPassword("");
    setConfirmNewPassword("");
    setPasswordModalError(null);
    setChangePasswordOpen(false);
  };

  const handleChangePassword = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setPasswordModalError(null);

    if (newPassword.length < 6) {
      setPasswordModalError("Password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordModalError(
        "Passwords do not match. Please enter the same password."
      );
      return;
    }

    setIsUpdatingPassword(true);

    try {
      const supabase = createClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setPasswordModalError(
          "Your admin session has expired. Please sign in again before changing your password."
        );
        setIsUpdatingPassword(false);
        return;
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setPasswordModalError(formatUpdatePasswordError(error.message));
        setIsUpdatingPassword(false);
        return;
      }

      setNewPassword("");
      setConfirmNewPassword("");
      setPasswordModalError(null);
      setChangePasswordOpen(false);
      setNotice({
        type: "success",
        text: "Your admin password has been updated successfully.",
      });
    } catch {
      setPasswordModalError(
        "Unable to update password right now. Please check your connection and try again."
      );
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const modalPreviewSrc = previewObjectUrl || formImageUrl.trim();

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#1c221d]">
      {/* Dedicated Admin Header (Separate from public navbar) */}
      <header className="border-b border-[#dfd8ca] bg-white">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/dashboard"
              className="inline-flex shrink-0 items-center focus:outline-none"
            >
              <Image
                src="/assets/brand/velan-commercials-logo-transparent.png"
                alt="VELAN COMMERCIALS - Import & Export"
                width={844}
                height={165}
                priority
                className="h-8 w-auto max-w-[175px] object-contain sm:h-9 sm:max-w-[215px]"
              />
            </Link>
            <span className="rounded bg-[#e9efe5] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1c442d]">
              Admin Only
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium sm:gap-3.5 sm:text-sm">
            <Link
              href="/"
              className="text-[#4d594f] transition-colors hover:text-[#1c442d]"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={openChangePasswordModal}
              className="rounded-md border border-[#d6cfc0] px-3 py-1.5 text-[#1c221d] transition-colors hover:bg-[#f3efe4]"
            >
              Change Password
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="rounded-md border border-[#d6cfc0] px-3.5 py-1.5 text-[#1c221d] transition-colors hover:bg-[#f3efe4] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isSigningOut ? "Signing Out..." : "Sign Out"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#dfd8ca] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a5b2e]">
              Catalogue &amp; Availability Control
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1c221d] sm:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#4d594f]">
              Manage products, quantities, units, stock availability, and public
              visibility. Public pages display only Active + Available products.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#1c442d] px-5 py-2.5 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522]"
          >
            + Add Product
          </button>
        </div>

        {/* Summary Counters */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-md border border-[#dfd8ca] bg-white px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5c685e]">
              Total Products
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#1c221d]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-md border border-[#c4d0bd] bg-[#e9efe5]/70 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1c442d]">
              Live on Website
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#1c442d]">
              {stats.available}
            </p>
          </div>
          <div className="rounded-md border border-[#e3d2bc] bg-[#faf2e6] px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a5b2e]">
              Out of Stock
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#8a5b2e]">
              {stats.outOfStock}
            </p>
          </div>
          <div className="rounded-md border border-[#dfd8ca] bg-[#f3efe4]/75 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4d594f]">
              Hidden (Inactive)
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#4d594f]">
              {stats.hidden}
            </p>
          </div>
        </div>

        {notice && (
          <div
            role={notice.type === "error" ? "alert" : "status"}
            className={`mb-6 flex items-center justify-between gap-4 rounded-md border px-4 py-3 text-sm ${
              notice.type === "error"
                ? "border-[#e5c7c2] bg-[#fdf2f0] text-[#8b2d22]"
                : "border-[#c4d0bd] bg-[#e9efe5] text-[#1c442d]"
            }`}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Section Switcher: Products / Categories */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#dfd8ca] pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "products"
                  ? "bg-[#1c442d] text-[#faf7f0]"
                  : "border border-[#d6cfc0] bg-white text-[#2c382e] hover:border-[#1c442d]"
              }`}
            >
              Products ({products.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("categories")}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "categories"
                  ? "bg-[#1c442d] text-[#faf7f0]"
                  : "border border-[#d6cfc0] bg-white text-[#2c382e] hover:border-[#1c442d]"
              }`}
            >
              Categories ({initialCategories.length})
            </button>
          </div>

          {activeTab === "products" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-md border border-[#d6cfc0] bg-white px-3 py-2 text-xs font-medium text-[#1c221d] focus:border-[#1c442d] focus:outline-none"
              >
                <option value="all">All Categories</option>
                {initialCategories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search admin products..."
                aria-label="Search admin products"
                className="rounded-md border border-[#d6cfc0] bg-white px-3 py-2 text-xs text-[#1c221d] placeholder:text-[#7c877d] focus:border-[#1c442d] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Products Management Table */}
        {activeTab === "products" ? (
          <div className="overflow-hidden rounded-lg border border-[#dfd8ca] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#dfd8ca] bg-[#f3efe4]/70 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#536256]">
                    <th className="px-5 py-3.5">Product</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Quantity</th>
                    <th className="px-4 py-3.5">Unit</th>
                    <th className="px-4 py-3.5">Availability</th>
                    <th className="px-4 py-3.5">Active</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eee8dc]">
                  {filteredProducts.map((product) => {
                    const isRowBusy = busyProductId === product.id;
                    const resolvedThumb = resolveProductImage({
                      name: product.name,
                      imageUrl: product.image,
                      imageAlt: product.imageAlt,
                      isIllustrativeImage: product.isIllustrativeImage,
                    });

                    const quantityInputValue =
                      quantityDrafts[product.id] ?? String(product.quantity);

                    return (
                      <tr
                        key={product.id}
                        className={`transition-colors hover:bg-[#faf7f0]/65 ${
                          !product.active ? "bg-[#f7f4ec]/65" : ""
                        } ${isRowBusy ? "opacity-65" : ""}`}
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-start gap-3">
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded border border-[#dfd8ca] bg-[#f3efe4]">
                              {resolvedThumb.src ? (
                                <Image
                                  src={resolvedThumb.src}
                                  alt={resolvedThumb.alt}
                                  width={48}
                                  height={48}
                                  unoptimized
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-[9px] font-semibold uppercase text-[#667268]">
                                  Photo
                                </div>
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-[#1c221d]">
                                {product.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-[#667268]">
                                {product.description}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-[#3b473d]">
                          {product.category}
                        </td>

                        <td className="px-4 py-4">
                          <input
                            type="number"
                            min={0}
                            step="any"
                            disabled={isRowBusy}
                            aria-label={`Quantity for ${product.name}`}
                            value={quantityInputValue}
                            onChange={(e) =>
                              setQuantityDrafts((prev) => ({
                                ...prev,
                                [product.id]: e.target.value,
                              }))
                            }
                            onBlur={() => void handleQuantityCommit(product)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.currentTarget.blur();
                              }
                            }}
                            className="w-20 rounded border border-[#d6cfc0] bg-[#faf7f0] px-2.5 py-1.5 text-xs font-medium text-[#1c221d] focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-60"
                          />
                        </td>

                        <td className="px-4 py-4">
                          <select
                            aria-label={`Unit for ${product.name}`}
                            disabled={isRowBusy}
                            value={product.unit}
                            onChange={(e) =>
                              void updateProductRow(
                                product.id,
                                { unit: e.target.value as ProductUnit },
                                `Updated "${product.name}" unit to ${e.target.value}.`
                              )
                            }
                            className="rounded border border-[#d6cfc0] bg-[#faf7f0] px-2.5 py-1.5 text-xs font-medium text-[#1c221d] focus:border-[#1c442d] focus:bg-white focus:outline-none disabled:opacity-60"
                          >
                            {PRODUCT_UNITS.map((unitOption) => (
                              <option key={unitOption} value={unitOption}>
                                {unitOption}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-4 py-4">
                          <button
                            type="button"
                            disabled={isRowBusy}
                            onClick={() =>
                              void updateProductRow(
                                product.id,
                                { available: !product.available },
                                `Marked "${product.name}" as ${
                                  !product.available
                                    ? "Available"
                                    : "Out of Stock"
                                }.`
                              )
                            }
                            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-60 ${
                              product.available
                                ? "bg-[#e9efe5] text-[#1c442d] hover:bg-[#dce6d5]"
                                : "bg-[#f8ead8] text-[#8a4d18] hover:bg-[#f2dec2]"
                            }`}
                          >
                            {product.available ? "Available" : "Out of Stock"}
                          </button>
                        </td>

                        <td className="px-4 py-4">
                          <button
                            type="button"
                            disabled={isRowBusy}
                            onClick={() =>
                              void updateProductRow(
                                product.id,
                                { active: !product.active },
                                `${
                                  !product.active ? "Shown" : "Hidden"
                                } "${product.name}" on public catalogue.`
                              )
                            }
                            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-60 ${
                              product.active
                                ? "border border-[#1c442d]/30 bg-white text-[#1c442d] hover:bg-[#e9efe5]/50"
                                : "border border-[#d6cfc0] bg-[#eee8dc] text-[#5c685e] hover:bg-[#e2dbcc]"
                            }`}
                          >
                            {product.active ? "Active" : "Hidden"}
                          </button>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isRowBusy}
                              onClick={() => openEditModal(product)}
                              className="rounded border border-[#d6cfc0] px-3 py-1 text-xs font-medium text-[#1c221d] transition-colors hover:border-[#1c442d] hover:text-[#1c442d] disabled:opacity-60"
                            >
                              Edit Product
                            </button>
                            <button
                              type="button"
                              disabled={isRowBusy}
                              onClick={() => void handleDeleteProduct(product)}
                              className="rounded border border-[#e5c7c2] px-3 py-1 text-xs font-medium text-[#8b2d22] transition-colors hover:bg-[#fdf2f0] disabled:opacity-60"
                            >
                              Delete Product
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-10 text-center text-sm text-[#5c685e]"
                      >
                        {products.length === 0
                          ? 'No products added yet. Click "+ Add Product" to add the first product to Supabase.'
                          : "No matching products found in admin view."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Categories View */
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {initialCategories.map((category) => {
              const totalInCategory = products.filter(
                (p) => p.categorySlug === category.slug
              ).length;
              const liveInCategory = products.filter(
                (p) =>
                  p.categorySlug === category.slug && p.active && p.available
              ).length;

              return (
                <div
                  key={category.id}
                  className="rounded-lg border border-[#dfd8ca] bg-white p-5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a5b2e]">
                    {category.subtitle}
                  </p>
                  <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#1c221d]">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4d594f]">
                    {category.description}
                  </p>
                  <p className="mt-4 border-t border-[#eee8dc] pt-3 text-xs font-medium text-[#1c442d]">
                    {liveInCategory} live / {totalInCategory} total products
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Add / Edit Product Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#121c15]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => !isSavingModal && closeModal()}
        >
          <div
            className="relative my-8 w-full max-w-xl rounded-lg border border-[#dfd8ca] bg-[#faf7f0] p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={isSavingModal}
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-md p-1.5 text-[#536256] hover:bg-[#e9efe5] hover:text-[#1c221d] disabled:opacity-50"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
              Admin Product Editor
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1c221d]">
              {modalMode === "add" ? "Add Product" : "Edit Product"}
            </h2>

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-product-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                >
                  Product Name
                </label>
                <input
                  id="admin-product-name"
                  type="text"
                  required
                  disabled={isSavingModal}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Fresh Tomato"
                  className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="admin-product-category"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Category
                  </label>
                  <select
                    id="admin-product-category"
                    disabled={isSavingModal}
                    value={formCategorySlug}
                    onChange={(e) =>
                      setFormCategorySlug(e.target.value as ProductCategorySlug)
                    }
                    className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                  >
                    {initialCategories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="admin-product-form"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Product Form
                  </label>
                  <input
                    id="admin-product-form"
                    type="text"
                    disabled={isSavingModal}
                    value={formForm}
                    onChange={(e) => setFormForm(e.target.value)}
                    placeholder="e.g., Fresh Whole Produce"
                    className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="admin-product-qty"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Quantity
                  </label>
                  <input
                    id="admin-product-qty"
                    type="number"
                    min={0}
                    step="any"
                    required
                    disabled={isSavingModal}
                    value={formQuantity}
                    onChange={(e) =>
                      setFormQuantity(Math.max(0, Number(e.target.value) || 0))
                    }
                    className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-product-unit"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                  >
                    Unit
                  </label>
                  <select
                    id="admin-product-unit"
                    disabled={isSavingModal}
                    value={formUnit}
                    onChange={(e) =>
                      setFormUnit(e.target.value as ProductUnit)
                    }
                    className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                  >
                    {PRODUCT_UNITS.map((unitOption) => (
                      <option key={unitOption} value={unitOption}>
                        {unitOption}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-product-image"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                >
                  Product Image
                </label>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!isSavingModal) setIsDraggingImage(true);
                  }}
                  onDragLeave={() => setIsDraggingImage(false)}
                  onDrop={handleImageDrop}
                  className={`mt-1.5 flex flex-col gap-4 rounded-md border border-dashed p-4 transition-colors sm:flex-row sm:items-center ${
                    isDraggingImage
                      ? "border-[#1c442d] bg-[#e9efe5]/70"
                      : "border-[#cfc8b6] bg-white"
                  }`}
                >
                  {/* Live Image Preview */}
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-[#dfd8ca] bg-[#f3efe4]">
                    {modalPreviewSrc ? (
                      <Image
                        src={modalPreviewSrc}
                        alt={formName.trim() || "Product preview"}
                        width={96}
                        height={96}
                        unoptimized
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center px-2 text-center">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#667268]">
                          No Image
                        </span>
                        <span className="mt-0.5 text-[10px] text-[#7c857d]">
                          Placeholder
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Computer File Picker Controls */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label
                        htmlFor="admin-product-image"
                        className={`inline-flex items-center justify-center rounded-md bg-[#1c442d] px-3.5 py-2 text-xs font-semibold text-[#faf7f0] transition-colors ${
                          isSavingModal
                            ? "cursor-not-allowed opacity-60"
                            : "cursor-pointer hover:bg-[#153522]"
                        }`}
                      >
                        {modalPreviewSrc
                          ? "Change Image"
                          : "Choose Image from Computer"}
                        <input
                          id="admin-product-image"
                          type="file"
                          disabled={isSavingModal}
                          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                          onChange={handleFileInputChange}
                          className="sr-only"
                        />
                      </label>

                      {modalPreviewSrc && (
                        <button
                          type="button"
                          disabled={isSavingModal}
                          onClick={handleRemoveImage}
                          className="rounded-md border border-[#e5c7c2] px-3 py-2 text-xs font-medium text-[#8b2d22] transition-colors hover:bg-[#fdf2f0] disabled:opacity-60"
                        >
                          Remove Image
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-[#4d594f]">
                      {selectedFileName
                        ? selectedFileName
                        : "Select or drag & drop a JPG, JPEG, PNG, or WebP image (max 5 MB)."}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-product-desc"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                >
                  Short Description
                </label>
                <textarea
                  id="admin-product-desc"
                  rows={3}
                  required
                  disabled={isSavingModal}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Enter factual product description..."
                  className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div className="flex flex-wrap gap-6 rounded-md border border-[#dfd8ca] bg-white px-4 py-3">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#1c221d]">
                  <input
                    type="checkbox"
                    disabled={isSavingModal}
                    checked={formAvailable}
                    onChange={(e) => setFormAvailable(e.target.checked)}
                    className="h-4 w-4 accent-[#1c442d]"
                  />
                  Available (in stock)
                </label>

                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#1c221d]">
                  <input
                    type="checkbox"
                    disabled={isSavingModal}
                    checked={formActive}
                    onChange={(e) => setFormActive(e.target.checked)}
                    className="h-4 w-4 accent-[#1c442d]"
                  />
                  Active (visible on public site)
                </label>
              </div>

              {modalError && (
                <div
                  role="alert"
                  className="rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-xs font-medium leading-relaxed text-[#8b2d22]"
                >
                  {modalError}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={isSavingModal}
                  onClick={closeModal}
                  className="rounded-md border border-[#cfc8b6] px-4 py-2 text-sm font-medium text-[#3b473d] hover:bg-[#f3efe4] disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingModal}
                  className="rounded-md bg-[#1c442d] px-5 py-2 text-sm font-medium text-[#faf7f0] hover:bg-[#153522] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSavingModal
                    ? selectedImageFile
                      ? "Uploading image..."
                      : "Saving..."
                    : modalMode === "add"
                    ? "Save New Product"
                    : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Authenticated Change Password Modal */}
      {changePasswordOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#121c15]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={closeChangePasswordModal}
        >
          <div
            className="relative my-8 w-full max-w-md rounded-lg border border-[#dfd8ca] bg-[#faf7f0] p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={isUpdatingPassword}
              onClick={closeChangePasswordModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-md p-1.5 text-[#536256] hover:bg-[#e9efe5] hover:text-[#1c221d] disabled:opacity-50"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
              Account Security
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1c221d]">
              Change Password
            </h2>
            <p className="mt-1.5 text-sm text-[#4d594f]">
              Update the password for your currently signed-in admin account.
            </p>

            <form onSubmit={handleChangePassword} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="dashboard-new-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                >
                  New Password
                </label>
                <input
                  id="dashboard-new-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  disabled={isUpdatingPassword}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (passwordModalError) setPasswordModalError(null);
                  }}
                  placeholder="Enter new password"
                  className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="dashboard-confirm-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                >
                  Confirm New Password
                </label>
                <input
                  id="dashboard-confirm-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  disabled={isUpdatingPassword}
                  value={confirmNewPassword}
                  onChange={(e) => {
                    setConfirmNewPassword(e.target.value);
                    if (passwordModalError) setPasswordModalError(null);
                  }}
                  placeholder="Re-enter new password"
                  className="mt-1.5 w-full rounded-md border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#1c221d] focus:border-[#1c442d] focus:outline-none disabled:opacity-60"
                />
              </div>

              {passwordModalError && (
                <div
                  role="alert"
                  className="rounded-md border border-[#e5c7c2] bg-[#fdf2f0] px-4 py-3 text-xs font-medium leading-relaxed text-[#8b2d22]"
                >
                  {passwordModalError}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={isUpdatingPassword}
                  onClick={closeChangePasswordModal}
                  className="rounded-md border border-[#cfc8b6] px-4 py-2 text-sm font-medium text-[#3b473d] hover:bg-[#f3efe4] disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="rounded-md bg-[#1c442d] px-5 py-2 text-sm font-medium text-[#faf7f0] hover:bg-[#153522] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isUpdatingPassword ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
