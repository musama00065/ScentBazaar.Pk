"use client";

import { X, RotateCcw, Check, SlidersHorizontal } from "lucide-react";
import { BRANDS, CATEGORIES, GENDERS } from "@/data/products";

interface FilterSidebarProps {
  selectedCategories: string[];
  selectedBrands: string[];
  selectedGenders: string[];
  maxPrice: number;
  onCategoryToggle: (category: string) => void;
  onBrandToggle: (brand: string) => void;
  onGenderToggle: (gender: string) => void;
  onMaxPriceChange: (price: number) => void;
  onClearFilters: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export default function FilterSidebar({
  selectedCategories,
  selectedBrands,
  selectedGenders,
  maxPrice,
  onCategoryToggle,
  onBrandToggle,
  onGenderToggle,
  onMaxPriceChange,
  onClearFilters,
  isOpenMobile,
  onCloseMobile,
}: FilterSidebarProps) {
  
  // Format PKR currency nicely
  const formatPKR = (amount: number) => {
    return `PKR ${amount.toLocaleString()}`;
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedGenders.length > 0 ||
    maxPrice < 50000;

  const SidebarContent = () => (
    <div className="flex flex-col gap-8 select-none">
      
      {/* Active Filters Header */}
      <div className="flex items-center justify-between pb-4 border-b border-brand-black/5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
          <h2 className="text-sm tracking-[0.2em] font-semibold text-brand-black uppercase">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1.5 text-[10px] tracking-widest text-brand-black/50 hover:text-brand-gold font-bold uppercase transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {/* Categories Filter */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs tracking-[0.2em] font-bold text-brand-black uppercase">Categories</h3>
        <div className="flex flex-wrap lg:flex-col gap-2 pt-1">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => onCategoryToggle(cat)}
                className={`text-left text-xs tracking-wider px-3.5 py-2.5 lg:px-0 lg:py-1.5 rounded-full lg:rounded-none border lg:border-none font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-brand-black text-brand-gold border-brand-black lg:bg-transparent lg:text-brand-gold lg:font-bold"
                    : "bg-white text-brand-black/70 border-brand-black/5 lg:bg-transparent lg:text-brand-black/60 lg:hover:text-brand-black"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter Slider */}
      <div className="flex flex-col gap-4 border-t border-brand-black/5 pt-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xs tracking-[0.2em] font-bold text-brand-black uppercase">Max Budget</h3>
          <span className="text-xs font-bold text-brand-gold">{formatPKR(maxPrice)}</span>
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="range"
            min="2000"
            max="50000"
            step="1000"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="w-full h-1 bg-brand-black/5 rounded-lg appearance-none cursor-pointer accent-brand-gold border-none outline-none focus:outline-none"
          />
          <div className="flex justify-between text-[9px] tracking-wider font-semibold text-brand-black/40">
            <span>PKR 2,000</span>
            <span>PKR 50,000+</span>
          </div>
        </div>
      </div>

      {/* Gender Filter */}
      <div className="flex flex-col gap-3 border-t border-brand-black/5 pt-6">
        <h3 className="text-xs tracking-[0.2em] font-bold text-brand-black uppercase">Gender</h3>
        <div className="flex flex-col gap-2.5 pt-1">
          {GENDERS.map((gender) => {
            const isActive = selectedGenders.includes(gender);
            return (
              <label
                key={gender}
                className="flex items-center gap-3 cursor-pointer group text-xs font-semibold tracking-wider text-brand-black/70 hover:text-brand-black select-none"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={() => onGenderToggle(gender)}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 ${
                    isActive ? "bg-brand-black border-brand-black" : "bg-white border-brand-black/10 group-hover:border-brand-black/30"
                  }`}>
                    {isActive && <Check className="w-2.5 h-2.5 text-brand-gold stroke-[3]" />}
                  </div>
                </div>
                <span>{gender}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brands Filter */}
      <div
        id="brands-filter-section"
        className="flex flex-col gap-3 border-t border-brand-black/5 pt-6 p-3.5 rounded-xl border border-transparent transition-all duration-500 ease-out"
      >
        <h3 className="text-xs tracking-[0.2em] font-bold text-brand-black uppercase">Brands</h3>
        <div className="flex flex-col gap-2.5 pt-1 max-h-[220px] overflow-y-auto pr-1">
          {BRANDS.map((brand) => {
            const isActive = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-3 cursor-pointer group text-xs font-semibold tracking-wider text-brand-black/70 hover:text-brand-black select-none"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={() => onBrandToggle(brand)}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 ${
                    isActive ? "bg-brand-black border-brand-black" : "bg-white border-brand-black/10 group-hover:border-brand-black/30"
                  }`}>
                    {isActive && <Check className="w-2.5 h-2.5 text-brand-gold stroke-[3]" />}
                  </div>
                </div>
                <span>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (visible on LG and above) */}
      <aside className="hidden lg:block w-64 flex-shrink-0 bg-white border border-brand-black/5 rounded-xl p-6 shadow-sm sticky top-28 self-start max-h-[85vh] overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer (visible on Mobile/Tablet when open) */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={onCloseMobile}
          />

          {/* Drawer Slide-in */}
          <div className="relative w-full max-w-sm bg-brand-beige h-full shadow-2xl flex flex-col justify-between py-6 px-6 border-r border-brand-gold/10 transform transition-transform duration-300 animate-slide-in-left overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b border-brand-black/5 pb-4 mb-6">
                <span className="font-serif font-semibold text-base tracking-[0.15em] text-brand-black uppercase">
                  Filters
                </span>
                <button
                  onClick={onCloseMobile}
                  className="p-2 text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-colors cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <SidebarContent />
            </div>

            {/* Mobile Footer Apply Button */}
            <div className="border-t border-brand-black/5 pt-6 mt-8">
              <button
                onClick={onCloseMobile}
                className="w-full bg-brand-black text-brand-gold py-3.5 rounded font-bold text-xs tracking-[0.2em] hover:bg-brand-black/90 active:scale-95 transition-all duration-200 uppercase shadow-md cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
