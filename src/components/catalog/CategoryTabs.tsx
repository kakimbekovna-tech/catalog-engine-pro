"use client";

import { SITE_CONFIG } from "@/config/siteConfig";
import { getAccentClasses } from "@/lib/accent";

interface CategoryTabsProps {
  categories: string[];
  counts: Record<string, number>;
  active: string;
  onChange: (category: string) => void;
}

export function CategoryTabs({
  categories,
  counts,
  active,
  onChange,
}: CategoryTabsProps) {
  const accent = getAccentClasses(SITE_CONFIG.accentColor);

  return (
    <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex w-max gap-2 pb-1">
        {categories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(category)}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? `${accent.solid} ${accent.solidHover} border-transparent text-white shadow-sm`
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {category} ({counts[category] ?? 0})
            </button>
          );
        })}
      </div>
    </div>
  );
}
