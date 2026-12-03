"use client";

import { SearchX } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";
import { getAccentClasses } from "@/lib/accent";

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  const accent = getAccentClasses(SITE_CONFIG.accentColor);

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
      <div className={`mb-4 rounded-full p-3 ${accent.softBg}`}>
        <SearchX className={`h-6 w-6 ${accent.softText}`} aria-hidden />
      </div>
      <h2 className="text-lg font-semibold text-slate-900">
        {SITE_CONFIG.emptyStateTitle}
      </h2>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        {SITE_CONFIG.emptyStateDescription}
      </p>
      <button
        type="button"
        onClick={onReset}
        className={`mt-6 rounded-xl px-5 py-2.5 text-sm font-medium text-white transition ${accent.solid} ${accent.solidHover}`}
      >
        Сбросить фильтры
      </button>
    </div>
  );
}
