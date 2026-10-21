"use client";

import { TabCategory } from "@/config/projects";

interface CategoryTabsProps {
  categories: TabCategory[];
  activeCategory: TabCategory;
  onSelectCategory: (category: TabCategory) => void;
  counts: Record<TabCategory, number>;
}

export default function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
}: CategoryTabsProps) {
  return (
    <nav
      aria-label="Canales de la biblioteca"
      className="relative flex items-center justify-center select-none overflow-x-auto scrollbar-none max-w-full"
    >
      <div
        className="flex items-center gap-4 sm:gap-6 md:gap-8 min-w-max px-2 py-1"
        role="tablist"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = counts[category] ?? 0;
          const isDisabled = count === 0;

          return (
            <button
              key={category}
              role="tab"
              aria-selected={isActive}
              aria-disabled={isDisabled}
              disabled={isDisabled}
              onClick={() => onSelectCategory(category)}
              className={`group relative flex flex-col items-center py-1.5 transition-all duration-200 outline-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-25 ${
                isActive ? "opacity-100" : "opacity-45 hover:opacity-85"
              }`}
            >
              {/* Channel Label */}
              <span
                className={`font-convection tracking-[0.14em] uppercase text-[12px] sm:text-[13.5px] transition-all duration-200 ${
                  isActive
                    ? "font-bold text-[var(--nxe-text-title)] scale-[1.02]"
                    : "font-medium text-[var(--nxe-text-body)]"
                }`}
              >
                {category}
              </span>

              {/* Glowing Console Cursor / Active Line */}
              <span
                className={`h-[2.5px] rounded-full transition-all duration-300 mt-1.5 ${
                  isActive
                    ? "w-6 sm:w-8 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.85)]"
                    : "w-0 bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

