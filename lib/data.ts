// Store settings. Products and categories live in the database (lib/catalog.ts,
// lib/categories.ts) and are managed in admin.

export const store = {
  name: "Luna Care KE",
  tagline: "EYour Comfort.Your Confidence",
  phone: "+254 711 869 081",
  email: "lunacareke@gmail.com",
  whatsapp: "254711869081",
  location: "Nairobi, Kenya",
  hours: "Open 24/7",
  freeDeliveryOver: 5000, // default; zones in lib/delivery.ts can override
};

export type Product = {
  slug: string;
  name: string;
  description?: string;
  price: number;
  oldPrice?: number;
  category: string;
  categoryName?: string; // from the categories table, filled in by lib/catalog.ts
  categoryIcon?: string;
  rating?: { average: number; count: number };
  image?: string; // optional — a placeholder is shown when missing
  variants?: string[];
  stock: number;
  tags?: string[];
};

// Tags with storefront meaning: they drive the home page rows and card badges.
export const productTags = [
  { key: "best-seller", label: "Best seller" },
  { key: "new", label: "New arrival" },
];

export const formatPrice = (n: number) => `KES ${n.toLocaleString("en-KE")}`;
