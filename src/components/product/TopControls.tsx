"use client";

import { Grid, List, SlidersHorizontal, ChevronDown } from "lucide-react";

interface TopControlsProps {
  totalCount: number;
  filteredCount: number;
  sortBy: string;
  onSortChange: (sort: string) => void;
  showCount: number;
  onShowCountChange: (count: number) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  onOpenMobileFilters: () => void;
}

export default function TopControls({
  totalCount,
  filteredCount,
  sortBy,
  onSortChange,
  showCount,
  onShowCountChange,
  viewMode,
  onViewModeChange,
  onOpenMobileFilters,
}: TopControlsProps) {
  
  const sortOptions = [
    { label: "Most Popular", value: "popularity" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
  ];

  return (
    <div className="w-full flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center py-4 border-b border-brand-black/5 mb-6 select-none bg-white lg:bg-transparent px-4 py-3 lg:px-0 lg:py-0 rounded-xl lg:rounded-none shadow-sm lg:shadow-none">
      
      {/* Mobile Filter Toggle & Count Indicator */}
      <div className="flex items-center justify-between sm:justify-start gap-4 w-full sm:w-auto">
        <button
          onClick={onOpenMobileFilters}
          className="flex lg:hidden items-center gap-2 px-4 py-2 border border-brand-black/10 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-brand-black hover:text-brand-gold hover:border-brand-black transition-all duration-300 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filters
        </button>
        
        <p className="text-xs tracking-wider font-semibold text-brand-black/55">
          Showing <span className="text-brand-black font-bold">{Math.min(filteredCount, showCount)}</span> of{" "}
          <span className="text-brand-black font-bold">{filteredCount}</span> fragrances
        </p>
      </div>

      {/* Settings Grid (Sort, Show Count, Layout Toggles) */}
      <div className="flex items-center gap-4 sm:gap-6 justify-between sm:justify-end w-full sm:w-auto border-t border-brand-black/5 sm:border-none pt-3 sm:pt-0">
        
        {/* Show Count selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] tracking-[0.15em] font-bold text-brand-black/45 uppercase hidden sm:inline">Show:</span>
          <div className="flex items-center border border-brand-black/5 rounded-lg overflow-hidden bg-brand-beige/30">
            {[12, 24, 48].map((count) => (
              <button
                key={count}
                onClick={() => onShowCountChange(count)}
                className={`text-[10px] sm:text-xs font-bold px-2.5 py-1.5 transition-colors cursor-pointer ${
                  showCount === count
                    ? "bg-brand-black text-brand-gold"
                    : "text-brand-black/60 hover:bg-brand-black/5 hover:text-brand-black"
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="relative flex items-center gap-2">
          <span className="text-[10px] tracking-[0.15em] font-bold text-brand-black/45 uppercase hidden sm:inline">Sort:</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="appearance-none bg-white sm:bg-brand-beige/30 border border-brand-black/5 rounded-lg pl-4 pr-10 py-1.5 text-xs font-bold tracking-wider text-brand-black/85 cursor-pointer focus:outline-none focus:border-brand-gold/60 focus:bg-white transition-all duration-300"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-black/50">
              <ChevronDown className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Grid/List layout toggle buttons */}
        <div className="flex items-center border border-brand-black/5 rounded-lg overflow-hidden bg-brand-beige/30">
          <button
            onClick={() => onViewModeChange("grid")}
            className={`p-2 transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-brand-black text-brand-gold"
                : "text-brand-black/60 hover:bg-brand-black/5 hover:text-brand-black"
            }`}
            aria-label="Grid View"
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewModeChange("list")}
            className={`p-2 transition-colors cursor-pointer ${
              viewMode === "list"
                ? "bg-brand-black text-brand-gold"
                : "text-brand-black/60 hover:bg-brand-black/5 hover:text-brand-black"
            }`}
            aria-label="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
