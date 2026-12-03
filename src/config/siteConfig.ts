import type { AccentColor } from "@/types/catalog";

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
};
