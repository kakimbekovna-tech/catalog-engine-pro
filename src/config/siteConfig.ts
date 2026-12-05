import type { AccentColor } from "@/types/catalog";

export interface SellerInfo {
  name: string;
  role: string;
  contact: string;
  note: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  currencySymbol: string;
  searchPlaceholder: string;
  primaryActionLabel: string;
  quantityLabel: string;
  accentColor: AccentColor;
  emptyStateTitle: string;
  emptyStateDescription: string;
  seller: SellerInfo;
}

function envOr(name: string, fallback: string): string {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : fallback;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: "Catalog Demo",
  tagline: "Универсальная витрина товаров и услуг",
  currencySymbol: "₸",
  searchPlaceholder: "Поиск по названию или описанию...",
  primaryActionLabel: "Быстрый заказ",
  quantityLabel: "Количество",
  accentColor: "emerald",
  emptyStateTitle: "Ничего не найдено",
  emptyStateDescription:
    "Попробуйте изменить поисковый запрос, категорию или сбросить фильтры.",
  seller: {
    name: envOr("NEXT_PUBLIC_SELLER_NAME", "Catalog Demo"),
    role: envOr("NEXT_PUBLIC_SELLER_ROLE", "Официальный продавец"),
    contact: envOr("NEXT_PUBLIC_SELLER_CONTACT", "@catalog_demo"),
    note: envOr(
      "NEXT_PUBLIC_SELLER_NOTE",
      "Ответим в течение рабочего дня и подтвердим наличие.",
    ),
  },
};
