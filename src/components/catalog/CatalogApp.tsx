"use client";

import { useMemo, useState } from "react";
import { SITE_CONFIG } from "@/config/siteConfig";
import { CATALOG_ITEMS } from "@/data/items";
import { useDebounce } from "@/hooks/useDebounce";
import { getAccentClasses } from "@/lib/accent";
import type { CatalogItem, SortOption } from "@/types/catalog";
import { CatalogCard } from "./CatalogCard";
import { CategoryTabs } from "./CategoryTabs";
import { EmptyState } from "./EmptyState";
import { ItemModal } from "./ItemModal";
import { SearchBar } from "./SearchBar";
import { SortSelect } from "./SortSelect";

const ALL_CATEGORY = "Все";

function matchesSearch(item: CatalogItem, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const inTitle = item.title.toLowerCase().includes(q);
  const inDescription = item.shortDescription.toLowerCase().includes(q);
  const inSpecs = Object.values(item.specs).some((value) =>
    value.toLowerCase().includes(q),
  );
  return inTitle || inDescription || inSpecs;
}

function sortItems(items: CatalogItem[], sort: SortOption): CatalogItem[] {
  const next = [...items];
  switch (sort) {
    case "price-asc":
      return next.sort((a, b) => a.price - b.price);
    case "price-desc":
      return next.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return next.sort((a, b) => b.rating - a.rating);
    default:
      return next;
  }
}

export function CatalogApp() {
  const accent = getAccentClasses(SITE_CONFIG.accentColor);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [category, setCategory] = useState(ALL_CATEGORY);
  const [sort, setSort] = useState<SortOption>("default");
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const uniqueCategories = useMemo(() => {
    return Array.from(new Set(CATALOG_ITEMS.map((item) => item.category)));
  }, []);

  const categories = useMemo(
    () => [ALL_CATEGORY, ...uniqueCategories],
    [uniqueCategories],
  );

  const searchFiltered = useMemo(() => {
    return CATALOG_ITEMS.filter((item) =>
      matchesSearch(item, debouncedSearch.trim()),
    );
  }, [debouncedSearch]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      [ALL_CATEGORY]: searchFiltered.length,
    };
    for (const name of uniqueCategories) {
      counts[name] = searchFiltered.filter(
        (item) => item.category === name,
      ).length;
    }
    return counts;
  }, [searchFiltered, uniqueCategories]);

  const visibleItems = useMemo(() => {
    const byCategory =
      category === ALL_CATEGORY
        ? searchFiltered
        : searchFiltered.filter((item) => item.category === category);
    return sortItems(byCategory, sort);
  }, [searchFiltered, category, sort]);

  const resetFilters = () => {
    setSearch("");
    setCategory(ALL_CATEGORY);
    setSort("default");
  };

  const openItem = (item: CatalogItem) => {
    setSelected(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1">
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${accent.softText}`}>
              Interactive Catalog
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {SITE_CONFIG.brandName}
            </h1>
            <p className="max-w-2xl text-sm text-slate-500 sm:text-base">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <SearchBar value={search} onChange={setSearch} />
            </div>
            <SortSelect value={sort} onChange={setSort} />
          </div>

          <CategoryTabs
            categories={categories}
            counts={categoryCounts}
            active={category}
            onChange={setCategory}
          />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {visibleItems.length === 0 ? (
          <EmptyState onReset={resetFilters} />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleItems.map((item) => (
              <CatalogCard key={item.id} item={item} onOpen={openItem} />
            ))}
          </div>
        )}
      </main>

      <ItemModal item={selected} open={modalOpen} onClose={closeModal} />
    </div>
  );
}
