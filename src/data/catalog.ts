import {
  PRODUCT_IMAGE_FOLDERS,
  ProductCategorySlug,
} from "@/lib/productImages";

export type ProductUnit =
  | "kg"
  | "g"
  | "pieces"
  | "bunches"
  | "boxes"
  | "packets";

export const PRODUCT_UNITS: ProductUnit[] = [
  "kg",
  "g",
  "pieces",
  "bunches",
  "boxes",
  "packets",
];

export interface NavLink {
  label: string;
  href: string;
}

export interface ProductCategory {
  id: string;
  slug: ProductCategorySlug;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  isFlexibleInventory: boolean;
  imageFolder: string;
  imageUrl: string;
  imageAlt: string;
}

/**
 * Product item mapped directly from the Supabase `public.products` table.
 */
export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categorySlug: ProductCategorySlug;
  slug: string;
  image?: string | null;
  imageAlt: string;
  description: string;
  detailDescription: string;
  form: string;
  uses: string[];
  quantity: number;
  unit: ProductUnit;
  available: boolean;
  active: boolean;
  isFeatured: boolean;
  isIllustrativeImage?: boolean;
  createdAt?: string;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const HERO_MEDIA = {
  primary: {
    url: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1500&q=85",
    alt: "Fresh vegetables and leafy greens arranged in a market produce display",
  },
  secondary: {
    url: "https://images.unsplash.com/photo-1635355995448-77b02d33621d?auto=format&fit=crop&w=900&q=85",
    alt: "Assorted aromatic culinary spices in small bowls",
  },
};

export const CATEGORIES: ProductCategory[] = [
  {
    id: "vegetables",
    slug: "vegetables",
    name: "Vegetables",
    shortName: "Vegetables",
    subtitle: "Seasonal & Daily Produce",
    description:
      "Fresh culinary vegetables available for retail shoppers and bulk supply enquiries.",
    isFlexibleInventory: true,
    imageFolder: PRODUCT_IMAGE_FOLDERS.vegetables,
    imageUrl: "/products/vegetables/tomato.jpg",
    imageAlt: "Fresh ripe tomatoes and market vegetables",
  },
  {
    id: "greens",
    slug: "greens",
    name: "Greens",
    shortName: "Greens",
    subtitle: "Fresh Leafy Greens & Herbs",
    description:
      "Fresh leafy greens and culinary greens curated for everyday kitchen use and trade enquiries.",
    isFlexibleInventory: true,
    imageFolder: PRODUCT_IMAGE_FOLDERS.greens,
    imageUrl: "/products/greens/spinach.jpg",
    imageAlt: "Fresh green leafy spinach",
  },
  {
    id: "spices",
    slug: "spices",
    name: "Spices",
    shortName: "Spices",
    subtitle: "Whole & Culinary Spices",
    description:
      "Selected whole culinary spices including Cardamom, Pepper, and Guntur Chilli for retail and commercial enquiries.",
    isFlexibleInventory: false,
    imageFolder: PRODUCT_IMAGE_FOLDERS.spices,
    imageUrl: "/products/spices/cardamom.jpg",
    imageAlt: "Natural whole green cardamom pods",
  },
  {
    id: "dried-processed",
    slug: "dried-processed",
    name: "Dried & Processed Products",
    shortName: "Dried & Processed",
    subtitle: "Dehydrated Flakes & Powders",
    description:
      "Shelf-practical dehydrated flakes and fine dry food powders including Onion Flakes, Tomato Dry Powder, and Drumstick Dry Powder.",
    isFlexibleInventory: false,
    imageFolder: PRODUCT_IMAGE_FOLDERS["dried-processed"],
    imageUrl: "/products/dried-processed/tomato-dry-powder.jpg",
    imageAlt: "Fine dried tomato powder and culinary ingredients",
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export type FeaturedProduct = ProductItem;

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "range",
    number: "01",
    title: "Fresh & Processed Range",
    description:
      "Vegetables, greens, and spices offered alongside dehydrated flakes and dry food powders.",
  },
  {
    id: "presentation",
    number: "02",
    title: "Clean Product Presentation",
    description:
      "Practical attention to sorting, freshness, and clear product details for everyday and commercial kitchens.",
  },
  {
    id: "buyers",
    number: "03",
    title: "Retail & Trade Ready",
    description:
      "Designed to help both local supermarket shoppers and buyers from other areas or states explore our offerings.",
  },
  {
    id: "enquiry",
    number: "04",
    title: "Direct Enquiry Workflow",
    description:
      "Clear, direct communication for checking product availability and discussing supply requirements.",
  },
];
