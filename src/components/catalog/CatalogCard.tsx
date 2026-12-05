"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import type { CatalogItem } from "@/types/catalog";
import { SITE_CONFIG } from "@/config/siteConfig";
import { getAccentClasses, STATUS_COLOR_MAP } from "@/lib/accent";
import { formatPrice } from "@/lib/format";

interface CatalogCardProps {
  item: CatalogItem;
  onOpen: (item: CatalogItem) => void;
}

export function CatalogCard({ item, onOpen }: CatalogCardProps) {
  const accent = getAccentClasses(SITE_CONFIG.accentColor);
  const featureBadges = Object.entries(item.specs).slice(0, 2);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(item);
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-300"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLOR_MAP[item.status.color]}`}
        >
          {item.status.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1.5">
          <h3 className="line-clamp-2 min-h-[3rem] text-base font-semibold text-slate-900">
            {item.title}
          </h3>
          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium text-slate-700">
              {item.rating.toFixed(1)}
            </span>
            <span>·</span>
            <span>{item.reviewsCount} отзывов</span>
          </div>
          <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-slate-500">
            {item.shortDescription}
          </p>
          {featureBadges.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {featureBadges.map(([key, value]) => (
                <span
                  key={key}
                  className="max-w-full truncate rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                  title={`${key.replaceAll("_", " ")}: ${value}`}
                >
                  {value}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <p className="text-base font-semibold text-slate-900">
            {formatPrice(item.price, item.priceUnit)}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(item);
            }}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium text-white transition ${accent.solid} ${accent.solidHover}`}
          >
            Подробнее
          </button>
        </div>
      </div>
    </article>
  );
}
