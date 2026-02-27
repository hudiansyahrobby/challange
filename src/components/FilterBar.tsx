"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Category } from "@/types/product";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface FilterBarProps {
  categories: Category[];
}

export default function FilterBar({ categories }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "all";
  const currentSort = searchParams.get("sort") || "price";
  const currentOrder = searchParams.get("order") || "asc";

  const updateParams = (newParams: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-6 pt-8 pb-12 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => updateParams({ category: "all" })}
          className={cn(
            "rounded-full px-5 py-2 text-sm font-medium transition-all",
            currentCategory === "all"
              ? "bg-white text-black"
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700",
          )}
        >
          All Products
        </button>
        {categories.slice(0, 6).map((cat) => (
          <button
            key={cat.slug}
            onClick={() => updateParams({ category: cat.slug })}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-all",
              currentCategory === cat.slug
                ? "bg-white text-black"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700",
            )}
          >
            {cat.name}
          </button>
        ))}
        {categories.length > 6 && (
          <div className="relative group">
            <select
              aria-label="Select category"
              value={
                categories.some((c) => c.slug === currentCategory) &&
                !categories.slice(0, 6).some((c) => c.slug === currentCategory)
                  ? currentCategory
                  : ""
              }
              onChange={(e) => updateParams({ category: e.target.value })}
              className="appearance-none rounded-full bg-zinc-800 pl-5 pr-10 py-2 text-sm font-medium text-zinc-400 outline-none transition-all hover:bg-zinc-700 hover:text-white"
            >
              <option value="" disabled>
                More Categories
              </option>
              {categories.slice(6).map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 transition-colors group-hover:text-white" />
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 border-t border-zinc-800 pt-6 lg:border-none lg:pt-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Sort by:
          </span>
          <div className="relative group flex items-center">
            <select
              aria-label="Sort products by"
              value={`${currentSort}-${currentOrder}`}
              onChange={(e) => {
                const [sort, order] = e.target.value.split("-");
                updateParams({ sort, order });
              }}
              className="appearance-none bg-transparent pl-0 pr-6 py-1 text-sm font-bold text-white outline-none cursor-pointer"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 transition-transform group-hover:translate-y-[-40%]" />
          </div>
        </div>
      </div>
    </div>
  );
}
