"use client";

import { useState, useMemo } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { products } from "@/data/products";
import { Product } from "@/types/product";

// Component imports
import TopInfoBar from "@/components/layout/TopInfoBar";
import Header from "@/components/layout/Header";
import ShopHero from "@/components/hero/ShopHero";
import FilterSidebar from "@/components/product/FilterSidebar";
import TopControls from "@/components/product/TopControls";
import ProductGrid from "@/components/product/ProductGrid";
import BottomFeatureStrip from "@/components/ui/BottomFeatureStrip";
import PaymentMethods from "@/components/layout/PaymentMethods";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ShopPage() {
  // Core catalog states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  
  // Controls & view states
  const [sortBy, setSortBy] = useState("popularity");
  const [showCount, setShowCount] = useState(12);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // E-commerce interactions states
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<Product[]>([]);

  // 1. FILTER & SORT LOGIC
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search query (keyword matching brand, name, category, or description)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Filter by categories (OR selection within categories)
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Filter by brands (OR selection)
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Filter by genders (OR selection)
    if (selectedGenders.length > 0) {
      result = result.filter((p) => selectedGenders.includes(p.gender));
    }

    // Filter by max budget
    result = result.filter((p) => {
      const finalPrice = p.discountPrice ?? p.price;
      return finalPrice <= maxPrice;
    });

    // Sort products
    if (sortBy === "popularity") {
      // Sort by rating descending, and tie-break by reviews count
      result.sort((a, b) => b.rating * b.reviewsCount - a.rating * a.reviewsCount);
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => {
        const priceA = a.discountPrice ?? a.price;
        const priceB = b.discountPrice ?? b.price;
        return priceA - priceB;
      });
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => {
        const priceA = a.discountPrice ?? a.price;
        const priceB = b.discountPrice ?? b.price;
        return priceB - priceA;
      });
    }

    return result;
  }, [searchQuery, selectedCategories, selectedBrands, selectedGenders, maxPrice, sortBy]);

  // 2. TOGGLE FILTER HANDLERS
  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleGenderToggle = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender) ? prev.filter((g) => g !== gender) : [...prev, gender]
    );
  };

  const handleCategorySelectFromHeader = (category: string) => {
    if (category === "all") {
      setSelectedCategories([]);
    } else if (["Men", "Women", "Unisex"].includes(category)) {
      setSelectedGenders([category]);
      setSelectedCategories([]);
    } else {
      setSelectedCategories([category]);
      setSelectedGenders([]);
    }
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedGenders([]);
    setMaxPrice(50000);
    setSearchQuery("");
  };

  // 3. WISH LIST & CART HANDLERS
  const handleWishlistToggle = (id: string) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => [...prev, product]);
  };

  // Remove a specific active filter pill
  const handleRemoveCategory = (cat: string) => {
    setSelectedCategories((prev) => prev.filter((c) => c !== cat));
  };

  const handleRemoveBrand = (brand: string) => {
    setSelectedBrands((prev) => prev.filter((b) => b !== brand));
  };

  const handleRemoveGender = (gender: string) => {
    setSelectedGenders((prev) => prev.filter((g) => g !== gender));
  };

  return (
    <div className="min-h-screen bg-brand-beige flex flex-col font-sans">
      
      {/* 1. Announcement Banner */}
      <TopInfoBar />

      {/* 2. Premium Header Sticky navigation */}
      <Header
        currentCategory={
          selectedCategories.length === 1
            ? selectedCategories[0]
            : selectedGenders.length === 1
            ? selectedGenders[0]
            : "all"
        }
        onCategorySelect={handleCategorySelectFromHeader}
        cartCount={cartItems.length}
        wishlistCount={wishlistedIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* 3. Luxury Shop Page Hero */}
      <ShopHero />

      {/* 4. Main Product Catalog Section */}
      <main id="shop-catalog" className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filter Sidebar (Desktop: fixed, Mobile: sliding drawer overlay) */}
          <FilterSidebar
            selectedCategories={selectedCategories}
            selectedBrands={selectedBrands}
            selectedGenders={selectedGenders}
            maxPrice={maxPrice}
            onCategoryToggle={handleCategoryToggle}
            onBrandToggle={handleBrandToggle}
            onGenderToggle={handleGenderToggle}
            onMaxPriceChange={setMaxPrice}
            onClearFilters={handleClearFilters}
            isOpenMobile={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />

          {/* Right Column: Active Filters, Top Controls, and Product Grid */}
          <div className="flex-grow flex flex-col w-full">
            
            {/* Top controls (layout, count size limits, sort selector) */}
            <TopControls
              totalCount={products.length}
              filteredCount={filteredProducts.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              showCount={showCount}
              onShowCountChange={setShowCount}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />

            {/* Premium Active Filters Pill Badges (Visible if filter selected) */}
            {(selectedCategories.length > 0 ||
              selectedBrands.length > 0 ||
              selectedGenders.length > 0 ||
              maxPrice < 50000 ||
              searchQuery.trim() !== "") && (
              <div className="flex flex-wrap items-center gap-2 mb-6 select-none animate-fade-in">
                <span className="text-[10px] tracking-wider font-bold text-brand-black/45 uppercase mr-1">
                  Active Filters:
                </span>
                
                {/* Search Queries badge */}
                {searchQuery.trim() !== "" && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-black text-brand-gold text-[10px] tracking-wider font-bold uppercase shadow-sm border border-brand-gold/10">
                    <span>Search: "{searchQuery}"</span>
                    <button onClick={() => setSearchQuery("")} className="hover:text-white cursor-pointer">
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                )}

                {/* Categories badges */}
                {selectedCategories.map((cat) => (
                  <span
                    key={cat}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-black text-brand-gold text-[10px] tracking-wider font-bold uppercase shadow-sm border border-brand-gold/10"
                  >
                    <span>{cat}</span>
                    <button onClick={() => handleRemoveCategory(cat)} className="hover:text-white cursor-pointer">
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}

                {/* Genders badges */}
                {selectedGenders.map((gender) => (
                  <span
                    key={gender}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-black text-brand-gold text-[10px] tracking-wider font-bold uppercase shadow-sm border border-brand-gold/10"
                  >
                    <span>{gender}</span>
                    <button onClick={() => handleRemoveGender(gender)} className="hover:text-white cursor-pointer">
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}

                {/* Brands badges */}
                {selectedBrands.map((brand) => (
                  <span
                    key={brand}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-black text-brand-gold text-[10px] tracking-wider font-bold uppercase shadow-sm border border-brand-gold/10"
                  >
                    <span>{brand}</span>
                    <button onClick={() => handleRemoveBrand(brand)} className="hover:text-white cursor-pointer">
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}

                {/* Max Price budget badge */}
                {maxPrice < 50000 && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-black text-brand-gold text-[10px] tracking-wider font-bold uppercase shadow-sm border border-brand-gold/10">
                    <span>Under PKR {maxPrice.toLocaleString()}</span>
                    <button onClick={() => setMaxPrice(50000)} className="hover:text-white cursor-pointer">
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                )}

                {/* Clear All link pill */}
                <button
                  onClick={handleClearFilters}
                  className="text-[10px] tracking-widest text-brand-black/50 hover:text-brand-gold font-bold uppercase underline cursor-pointer ml-1 transition-colors"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* 5. Product Grid / List catalog */}
            <ProductGrid
              products={filteredProducts}
              viewMode={viewMode}
              wishlistedIds={wishlistedIds}
              onWishlistToggle={handleWishlistToggle}
              onAddToCart={handleAddToCart}
              onClearFilters={handleClearFilters}
              showCount={showCount}
            />

          </div>
        </div>
      </main>

      {/* 6. Floating Dark Guarantees Card Strip */}
      <ScrollReveal direction="up" duration={800}>
        <BottomFeatureStrip />
      </ScrollReveal>

      {/* 7. Pakistan localized Secure Payment Badges */}
      <ScrollReveal direction="up" delay={150} duration={800}>
        <PaymentMethods />
      </ScrollReveal>

      {/* 8. Global Brand Footer */}
      <ScrollReveal direction="up" delay={250} duration={900}>
        <Footer />
      </ScrollReveal>

    </div>
  );
}
