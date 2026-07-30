"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Star, ShoppingCart, Check } from "lucide-react";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  viewMode: "grid" | "list";
  isWishlisted: boolean;
  onWishlistToggle: (id: string) => void;
  onAddToCart: (product: Product) => void;
  staggerIndex?: number;
}

export default function ProductCard({
  product,
  viewMode,
  isWishlisted,
  onWishlistToggle,
  onAddToCart,
  staggerIndex = 0,
}: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);

  const formatPKR = (amount: number) => {
    return `PKR ${amount.toLocaleString()}`;
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  // 1. HORIZONTAL LIST VIEW MODE
  if (viewMode === "list") {
    return (
      <div
        style={{ "--stagger-idx": staggerIndex } as React.CSSProperties}
        className="w-full flex flex-col md:flex-row gap-6 bg-white border border-brand-black/5 rounded-2xl p-4 sm:p-5 hover:shadow-xl hover:shadow-brand-black/[0.03] hover:border-brand-gold/25 transition-all duration-300 ease-out group select-none animate-stagger-item"
      >
        
        {/* Left Side: Product Image Container */}
        <div className="relative w-full md:w-48 h-48 bg-brand-beige/25 rounded-xl border border-brand-black/[0.02] flex items-center justify-center flex-shrink-0 overflow-hidden">
          
          {/* "NEW" Badge */}
          {product.isNew && (
            <span className="absolute top-3.5 left-3.5 z-10 bg-brand-black text-brand-gold text-[9px] tracking-[0.2em] font-bold px-2.5 py-1 rounded shadow-sm uppercase">
              New
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={() => onWishlistToggle(product.id)}
            className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm border border-brand-black/5 text-brand-black/60 hover:text-red-500 hover:scale-110 active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
            aria-label="Wishlist"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? "fill-red-500 text-red-500" : ""
              }`}
            />
          </button>

          {/* Image Component */}
          <div className="relative w-36 h-36 transform group-hover:scale-105 transition-transform duration-500 ease-out">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain"
              sizes="150px"
            />
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="flex-grow flex flex-col justify-between py-1">
          <div>
            {/* Brand and category */}
            <div className="flex items-center gap-3 mb-1">
              <span className="text-[10px] tracking-[0.2em] font-bold text-brand-gold uppercase">
                {product.brand}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-black/10" />
              <span className="text-[10px] tracking-wider font-semibold text-brand-black/45 uppercase">
                {product.gender}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-black mb-2 hover:text-brand-gold transition-colors duration-200">
              {product.name}
            </h3>

            {/* Star Rating & Review count */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating)
                        ? "fill-brand-gold text-brand-gold"
                        : "text-brand-black/10"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-bold text-brand-black/80">{product.rating}</span>
              <span className="text-[11px] font-semibold text-brand-black/40">({product.reviewsCount} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-brand-black/60 leading-relaxed mb-4 max-w-2xl font-medium">
              {product.description}
            </p>
          </div>

          {/* Price & CTA Button Container */}
          <div className="flex flex-row items-center justify-between border-t border-brand-black/5 pt-4 gap-4 mt-auto">
            <div className="flex flex-col">
              {product.discountPrice ? (
                <div className="flex items-baseline gap-2.5">
                  <span className="text-lg font-bold text-brand-black">
                    {formatPKR(product.discountPrice)}
                  </span>
                  <span className="text-xs font-semibold text-brand-black/35 line-through">
                    {formatPKR(product.price)}
                  </span>
                </div>
              ) : (
                <span className="text-lg font-bold text-brand-black">
                  {formatPKR(product.price)}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded text-[10px] tracking-[0.2em] font-bold uppercase cursor-pointer hover:shadow-md hover:shadow-brand-gold/15 active:scale-95 transition-all duration-200 ${
                isAdding
                  ? "bg-emerald-600 text-white hover:bg-emerald-600 hover:shadow-none"
                  : "bg-brand-black text-brand-gold hover:bg-brand-black/90"
              }`}
            >
              {isAdding ? (
                <>
                  <Check className="w-3.5 h-3.5 animate-bounce" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div
      style={{ "--stagger-idx": staggerIndex } as React.CSSProperties}
      className="w-full flex flex-col bg-white border border-brand-black/5 rounded-2xl p-4 sm:p-5 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-black/[0.04] hover:border-brand-gold/25 transition-all duration-300 ease-out group select-none relative animate-stagger-item"
    >
      
      {/* "NEW" Badge */}
      {product.isNew && (
        <span className="absolute top-7 left-7 z-10 bg-brand-black text-brand-gold text-[8px] tracking-[0.2em] font-bold px-2.5 py-1 rounded shadow-sm uppercase">
          New
        </span>
      )}

      {/* Wishlist Button */}
      <button
        onClick={() => onWishlistToggle(product.id)}
        className="absolute top-5 right-5 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-brand-black/5 text-brand-black/60 hover:text-red-500 hover:scale-110 active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
        aria-label="Wishlist"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isWishlisted ? "fill-red-500 text-red-500" : ""
          }`}
        />
      </button>

      {/* Product Image Container (Centered on light background) */}
      <div className="relative w-full h-56 bg-brand-beige/20 rounded-xl border border-brand-black/[0.01] flex items-center justify-center overflow-hidden mb-5">
        <div className="relative w-40 h-40 transform group-hover:scale-105 transition-transform duration-500 ease-out">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain"
            sizes="200px"
          />
        </div>
      </div>

      {/* Product Information */}
      <div className="flex-grow flex flex-col">
        {/* Brand Name & Category Label */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[9px] tracking-[0.2em] font-bold text-brand-gold uppercase">
            {product.brand}
          </span>
          <span className="w-1 h-1 rounded-full bg-brand-black/10" />
          <span className="text-[9px] tracking-wider font-semibold text-brand-black/45 uppercase">
            {product.gender}
          </span>
        </div>

        {/* Fragrance Name */}
        <h3 className="font-serif text-base font-bold text-brand-black line-clamp-1 mb-2 hover:text-brand-gold transition-colors duration-200">
          {product.name}
        </h3>

        {/* Stars + Review Count */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "fill-brand-gold text-brand-gold"
                    : "text-brand-black/10"
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-bold text-brand-black/80">{product.rating}</span>
          <span className="text-[10px] font-semibold text-brand-black/40">({product.reviewsCount})</span>
        </div>

        {/* Price & Add to Cart button */}
        <div className="mt-auto border-t border-brand-black/5 pt-4 flex items-center justify-between gap-2">
          
          {/* Price display */}
          <div className="flex flex-col">
            {product.discountPrice ? (
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-brand-black/35 line-through">
                  {formatPKR(product.price)}
                </span>
                <span className="text-sm sm:text-base font-bold text-brand-black leading-tight">
                  {formatPKR(product.discountPrice)}
                </span>
              </div>
            ) : (
              <span className="text-sm sm:text-base font-bold text-brand-black">
                {formatPKR(product.price)}
              </span>
            )}
          </div>

          {/* Quick Buy CTA */}
          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center p-3 rounded-lg border cursor-pointer active:scale-90 hover:scale-105 transition-all duration-200 group-hover:shadow-md ${
              isAdding
                ? "bg-emerald-600 border-emerald-600 text-white"
                : "bg-brand-black border-brand-black text-brand-gold hover:bg-brand-black/90 hover:shadow-brand-gold/15"
            }`}
            aria-label="Add to Cart"
          >
            {isAdding ? (
              <Check className="w-4 h-4 animate-bounce" />
            ) : (
              <ShoppingCart className="w-4 h-4" />
            )}
          </button>

        </div>
      </div>

    </div>
  );
}
