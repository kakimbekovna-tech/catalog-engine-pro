"use client";

import type { SortOption } from "@/types/catalog";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "По умолчанию" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
  { value: "rating-desc", label: "По рейтингу" },
];

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="flex w-full items-center gap-2 sm:w-auto">
      <span className="shrink-0 text-sm text-slate-500">Сортировка</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-200 sm:min-w-[200px]"
      >
        {OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
