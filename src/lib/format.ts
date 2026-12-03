import { SITE_CONFIG } from "@/config/siteConfig";

const numberFormatter = new Intl.NumberFormat("ru-RU");

export function formatPrice(price: number, priceUnit?: string): string {
  const amount = `${numberFormatter.format(price)} ${SITE_CONFIG.currencySymbol}`;
  return priceUnit ? `${amount} / ${priceUnit}` : amount;
}

export function formatPriceAmount(price: number): string {
  return `${numberFormatter.format(price)} ${SITE_CONFIG.currencySymbol}`;
}
