export interface CatalogItemStatus {
  label: string;
  color: "green" | "amber" | "blue" | "gray" | "purple";
}

export interface CatalogItem {
  id: string;
  title: string;
  category: string;
  price: number;
  priceUnit?: string;
  status: CatalogItemStatus;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  specs: Record<string, string>;
  imageUrl: string;
}

export type SortOption = "default" | "price-asc" | "price-desc" | "rating-desc";

export type AccentColor = "emerald" | "blue" | "violet" | "amber" | "rose";
