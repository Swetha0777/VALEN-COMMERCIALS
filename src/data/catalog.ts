export interface NavLink {
  label: string;
  href: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  accentLabel: string;
}

export interface FeaturedProduct {
  id: string;
  name: string;
  category: string;
  form: string;
  shortDescription: string;
  detailDescription: string;
  uses: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  spanClass?: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const HERO_IMAGE = {
  url: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80",
  alt: "Fresh vegetables, fruits, and greens displayed in a modern supermarket produce aisle",
};

export const CATEGORIES: ProductCategory[] = [
  {
    id: "vegetables",
    name: "Vegetables",
    subtitle: "Fresh Daily Produce",
    description:
      "A core selection of fresh culinary vegetables suited for everyday household cooking and kitchen supply.",
    imageUrl:
      "https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Assortment of fresh market vegetables",
    accentLabel: "Fresh Produce",
  },
  {
    id: "greens",
    name: "Greens",
    subtitle: "Leafy Greens & Herbs",
    description:
      "Fresh leafy greens and kitchen herbs handled with care for crispness and clean presentation.",
    imageUrl:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fresh green leafy spinach and market greens",
    accentLabel: "Leafy Range",
  },
  {
    id: "fruits",
    name: "Fruits",
    subtitle: "Seasonal & Table Fruits",
    description:
      "Fresh fruits curated for retail supermarket shoppers and food-service enquiries.",
    imageUrl:
      "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fresh assorted fruits on display",
    accentLabel: "Fresh Harvest",
  },
  {
    id: "spices",
    name: "Spices",
    subtitle: "Aromatic Whole & Ground",
    description:
      "Essential culinary spices supporting everyday kitchens, food preparation, and commercial buyers.",
    imageUrl:
      "https://images.unsplash.com/photo-1635355995448-77b02d33621d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Assorted colorful culinary spices in bowls",
    accentLabel: "Culinary Essentials",
  },
  {
    id: "dried-processed",
    name: "Dried & Processed",
    subtitle: "Flakes & Dry Powders",
    description:
      "Dehydrated ingredients and fine dry powders including Onion Flakes, Tomato Dry Powder, and Drumstick Dry Powder.",
    imageUrl:
      "https://images.unsplash.com/photo-1547332226-395d746d139a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fine dried food powder and processed culinary ingredients",
    accentLabel: "Value-Added Line",
  },
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: "onion-flakes",
    name: "Onion Flakes",
    category: "Dried & Processed",
    form: "Dehydrated Flakes",
    shortDescription:
      "Crisp, dehydrated onion flakes suited for convenient cooking, seasoning blends, and food-processing use.",
    detailDescription:
      "Onion Flakes offer the familiar savoury aroma of onions in a shelf-friendly dehydrated form. Ideal for kitchens, food manufacturers, spice blenders, and buyers seeking consistent preparation without peeling or chopping.",
    uses: [
      "Seasoning blends, spice mixes, and dry rubs",
      "Soups, gravies, sauces, and ready-mix preparations",
      "Commercial kitchens and food-processing enquiries",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1696765572714-dc85a2b5792b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Onions and dehydrated culinary allium ingredients",
  },
  {
    id: "tomato-dry-powder",
    name: "Tomato Dry Powder",
    category: "Dried & Processed",
    form: "Fine Dry Powder",
    shortDescription:
      "Rich, tangy tomato dry powder crafted for dry seasoning mixes, culinary bases, and food applications.",
    detailDescription:
      "Tomato Dry Powder delivers concentrated tomato flavour and natural colour in a convenient dry powder format. Suitable for snack seasonings, instant soup bases, sauces, and everyday commercial or kitchen cooking.",
    uses: [
      "Snack flavourings, dry masalas, and savoury coatings",
      "Instant soups, curries, and sauce bases",
      "Bakery, culinary, and food-product formulations",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1547332226-395d746d139a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Vibrant red dried tomato and spice powder in a bowl",
  },
  {
    id: "drumstick-dry-powder",
    name: "Drumstick Dry Powder",
    category: "Dried & Processed",
    form: "Fine Dry Powder",
    shortDescription:
      "Finely milled drumstick dry powder prepared for culinary recipes, traditional foods, and dry-ingredient supply.",
    detailDescription:
      "Drumstick Dry Powder provides a practical, easy-to-store dry powder ingredient derived from drumstick (moringa). Valued across traditional kitchens, culinary blends, and buyer enquiries looking for dried green powders.",
    uses: [
      "Traditional culinary dishes, soups, and broths",
      "Dry spice blends and nutritional food preparations",
      "Retail and commercial ingredient supply enquiries",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1652757359665-c423add4586c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fine vibrant green herbal dry powder in a ceramic bowl",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-market",
    title: "Fresh Produce Selection",
    category: "Vegetables & Fruits",
    imageUrl:
      "https://images.unsplash.com/photo-1750315857352-b261c631d853?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Colorful display of fresh vegetables, limes, garlic, chillies, and herbs",
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "gallery-greens",
    title: "Leafy Greens",
    category: "Greens",
    imageUrl:
      "https://images.unsplash.com/photo-1519995672084-d21490e86ba6?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Clean arrangement of fresh green spinach leaves",
  },
  {
    id: "gallery-fruits",
    title: "Seasonal Fruits",
    category: "Fruits",
    imageUrl:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fresh grocery apples and seasonal fruit assortment",
  },
  {
    id: "gallery-spices",
    title: "Culinary Spices",
    category: "Spices",
    imageUrl:
      "https://images.unsplash.com/photo-1551437424-8d2ccf214a19?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Assorted culinary spices in small bowls",
  },
  {
    id: "gallery-tomatoes",
    title: "Fresh & Dried Inputs",
    category: "Dried & Processed",
    imageUrl:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fresh ripe red tomatoes",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "range",
    title: "Fresh & Processed Under One Roof",
    description:
      "Access everyday supermarket categories—vegetables, greens, fruits, and spices—alongside dried and processed food powders.",
  },
  {
    id: "focus",
    title: "Focus on Clean Handling",
    description:
      "Products are presented with attention to cleanliness, sorting, and practical suitability for household and food-service use.",
  },
  {
    id: "enquiry",
    title: "Direct Business Communication",
    description:
      "Customers and trade buyers can reach out directly to discuss product availability, pack requirements, and supply enquiries.",
  },
  {
    id: "flexible",
    title: "Built for Diverse Buyer Needs",
    description:
      "Structured to serve both local supermarket visitors and buyers connecting from other areas or states.",
  },
];
