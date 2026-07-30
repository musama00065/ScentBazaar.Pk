"use client";

import { Frown, RefreshCw } from "lucide-react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  viewMode: "grid" | "list";
  wishlistedIds: string[];
  onWishlistToggle: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onClearFilters: () => void;
  showCount: number;
}

export default function ProductGrid({
  products,
  viewMode,
  wishlistedIds,
  onWishlistToggle,
  onAddToCart,
  onClearFilters,
  showCount,
}: ProductGridProps) {
  
  // Slice the product list according to the active display count
  const displayedProducts = products.slice(0, showCount);

  // 1. EMPTY STATE VIEW (NO PRODUCTS MATCH FILTERS)
  if (products.length === 0) {
    return (
      <div className="w-full bg-white border border-brand-black/5 rounded-2xl p-10 md:p-16 flex flex-col items-center justify-center text-center select-none shadow-sm animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 border border-brand-gold/20 animate-pulse">
          <Frown className="w-8 h-8 text-brand-gold" />
        </div>
        
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-black mb-3">
          No Fragrances Found
        </h3>
        
        <p className="text-xs sm:text-sm text-brand-black/50 font-medium leading-relaxed max-w-md mb-8">
          We couldn't find any products matching your specific combination of filters. Try resetting your selectors or searching for a different keyword.
        </p>

        <button
          onClick={onClearFilters}
          className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-brand-black text-brand-gold rounded font-bold text-xs tracking-[0.2em] uppercase hover:bg-brand-black/90 hover:shadow-lg hover:shadow-brand-gold/15 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Clear All Filters
        </button>
      </div>
    );
  }

  // 2. STANDARD PRODUCT LIST RENDER
  // Composite key forces staggered animation reload when filters alter the catalog
  const gridKey = products.map((p) => p.id).slice(0, 12).join("-");

  return (
    <div
      key={gridKey}
      className={`w-full transition-all duration-300 ${
        viewMode === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
          : "flex flex-col gap-6"
      }`}
    >
      {displayedProducts.map((product, idx) => (
        <ProductCard
          key={product.id}
          product={product}
          viewMode={viewMode}
          isWishlisted={wishlistedIds.includes(product.id)}
          onWishlistToggle={onWishlistToggle}
          onAddToCart={onAddToCart}
          staggerIndex={idx}
        />
      ))}
    </div>
  );
}
