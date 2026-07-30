"use client";

import { useState, useEffect, useRef } from "react";
import { Search, User, ShoppingBag, Menu, X, Heart } from "lucide-react";

interface HeaderProps {
  currentCategory: string;
  onCategorySelect: (category: string) => void;
  cartCount: number;
  wishlistCount: number;
  onSearchChange: (query: string) => void;
  searchQuery: string;
}

export default function Header({
  currentCategory,
  onCategorySelect,
  cartCount,
  wishlistCount,
  onSearchChange,
  searchQuery,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState("Shop");
  const [underlineStyle, setUnderlineStyle] = useState<React.CSSProperties>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const navLinks = [
    { label: "Home", category: "all" },
    { label: "Shop", category: "all" },
    { label: "Men", category: "Men" },
    { label: "Women", category: "Women" },
    { label: "Brands", category: "all" }, // reset or scroll to brand
    { label: "Best Sellers", category: "Best Sellers" },
    { label: "New Arrivals", category: "New Arrivals" },
    { label: "Offers", category: "Offers" },
  ];

  useEffect(() => {
    // Synchronize the active navbar highlight with category changes (e.g. from sidebar clicks)
    if (currentCategory === "all") {
      if (activeLabel !== "Home" && activeLabel !== "Brands") {
        setActiveLabel("Shop");
      }
    } else if (["Men", "Women", "Unisex"].includes(currentCategory)) {
      setActiveLabel(currentCategory === "Unisex" ? "Shop" : currentCategory);
    } else {
      const found = navLinks.find((link) => link.category === currentCategory);
      if (found) {
        setActiveLabel(found.label);
      }
    }
  }, [currentCategory]);

  useEffect(() => {
    // Recalculate slider dimensions when active selection changes
    const activeBtn = navRefs.current[activeLabel];
    if (activeBtn) {
      const { offsetLeft, offsetWidth } = activeBtn;
      setUnderlineStyle({
        left: offsetLeft + 12, // Match button layout padding offsets
        width: offsetWidth - 24, // subtract padding elements
        opacity: 1,
      });
    } else {
      setUnderlineStyle({
        left: 0,
        width: 0,
        opacity: 0,
      });
    }
  }, [activeLabel]);

  // Micro-ripple click effect builder
  const createRipple = (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement("span");
    ripple.className = "click-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    btn.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  const handleNavClick = (
    label: string,
    category: string,
    e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>
  ) => {
    createRipple(e);
    setActiveLabel(label);
    onCategorySelect(category);

    if (label === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (label === "Brands") {
      setTimeout(() => {
        const brandsSection = document.getElementById("brands-filter-section");
        if (brandsSection) {
          brandsSection.scrollIntoView({ behavior: "smooth", block: "center" });
          brandsSection.classList.add("highlight-brands-glow");
          setTimeout(() => {
            brandsSection.classList.remove("highlight-brands-glow");
          }, 2200);
        }
      }, 100);
    } else {
      document.getElementById("shop-catalog")?.scrollIntoView({ behavior: "smooth" });
    }

    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-beige/95 backdrop-blur-md border-b border-brand-black/5 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          
          {/* Logo (Monogram + Text) */}
          <div
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group relative overflow-hidden rounded-lg p-2.5"
            onClick={(e) => handleNavClick("Shop", "all", e)}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-black flex items-center justify-center border border-brand-gold/30 shadow-md group-hover:border-brand-gold transition-all duration-300 relative z-10">
              <span className="font-serif text-brand-gold font-bold text-sm sm:text-base tracking-widest mt-0.5">SB</span>
            </div>
            <div className="flex flex-col relative z-10">
              <span className="font-serif font-semibold text-lg sm:text-xl tracking-[0.2em] text-brand-black group-hover:text-brand-gold transition-colors duration-300 uppercase leading-none">
                ScentBazaar
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.4em] font-medium text-brand-gold/80 uppercase mt-1">
                Pakistan
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="relative hidden lg:flex space-x-1 xl:space-x-4 self-center py-2">
            {navLinks.map((link) => {
              const isActive = activeLabel === link.label;
              return (
                <button
                  key={link.label}
                  ref={(el) => {
                    navRefs.current[link.label] = el;
                  }}
                  onClick={(e) => handleNavClick(link.label, link.category, e)}
                  className={`relative px-3 py-2 text-xs xl:text-sm tracking-[0.15em] font-semibold uppercase transition-colors duration-300 cursor-pointer overflow-hidden rounded-md ${
                    isActive
                      ? "text-brand-gold font-bold"
                      : "text-brand-black/75 hover:text-brand-black"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}

            {/* Sliding Underline tracker element */}
            <span
              style={underlineStyle}
              className="absolute bottom-0 h-[1.5px] bg-brand-gold transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
            />
          </nav>

          {/* Icons Grid */}
          <div className="flex items-center gap-1 sm:gap-3">
            
            {/* Search Icon Toggle */}
            <button
              onClick={(e) => {
                createRipple(e);
                setSearchBarOpen(!searchBarOpen);
              }}
              className="p-2.5 text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-all duration-200 relative overflow-hidden"
              aria-label="Toggle Search"
            >
              <Search className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            </button>

            {/* Wishlist Link with counter */}
            <div
              onClick={(e) => {
                createRipple(e);
                // Can trigger standard scroll or micro-feedback
              }}
              className="relative p-2.5 text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-all duration-200 cursor-pointer overflow-hidden"
            >
              <Heart className="w-5 h-5 sm:w-[22px] sm:h-[22px] relative z-10" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] bg-brand-gold text-brand-black font-bold text-[9px] sm:text-[10px] rounded-full flex items-center justify-center border border-brand-beige animate-pulse z-15">
                  {wishlistCount}
                </span>
              )}
            </div>

            {/* Account Icon */}
            <button
              onClick={createRipple}
              className="hidden sm:block p-2.5 text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-all duration-200 relative overflow-hidden"
              aria-label="User Account"
            >
              <User className="w-5 h-5 sm:w-[22px] sm:h-[22px] relative z-10" />
            </button>

            {/* Shopping Bag Icon with counter */}
            <div
              onClick={(e) => {
                createRipple(e);
              }}
              className="relative p-2.5 text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-all duration-200 cursor-pointer overflow-hidden"
            >
              <ShoppingBag className="w-5 h-5 sm:w-[22px] sm:h-[22px] relative z-10" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] bg-brand-black text-brand-gold border border-brand-gold/50 font-bold text-[9px] sm:text-[10px] rounded-full flex items-center justify-center shadow-md animate-bounce z-15">
                  {cartCount}
                </span>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={(e) => {
                createRipple(e);
                setMobileMenuOpen(true);
              }}
              className="p-2.5 lg:hidden text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-all duration-200 relative overflow-hidden"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            </button>

          </div>
        </div>

        {/* Dynamic Search Bar Drawer */}
        {searchBarOpen && (
          <div className="w-full py-4 border-t border-brand-black/5 animate-fade-in flex items-center justify-between">
            <div className="relative w-full max-w-2xl mx-auto flex items-center gap-3">
              <Search className="absolute left-4 w-5 h-5 text-brand-black/40" />
              <input
                type="text"
                placeholder="Search premium fragrances (e.g., Sauvage, Aventus, Chanel...)"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-brand-black/5 text-brand-black pl-12 pr-10 py-3 rounded-full text-sm font-medium tracking-wide placeholder-brand-black/40 border border-brand-black/5 focus:outline-none focus:border-brand-gold/60 focus:bg-white transition-all duration-300 shadow-inner"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange("")}
                  className="absolute right-4 p-1 hover:text-brand-gold text-brand-black/40 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={(e) => {
                createRipple(e);
                setSearchBarOpen(false);
                onSearchChange("");
              }}
              className="p-2 text-brand-black/60 hover:text-brand-black text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer relative overflow-hidden rounded px-4 py-2"
            >
              Close
            </button>
          </div>
        )}
      </div>

      {/* Slide-out Mobile Hamburger Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop Blur overlay */}
          <div
            className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slider Drawer Panel */}
          <div className="relative w-full max-w-sm ml-auto bg-brand-beige h-full shadow-2xl flex flex-col justify-between py-6 px-6 border-l border-brand-gold/10 transform transition-transform duration-300 animate-slide-in">
            <div>
              <div className="flex items-center justify-between border-b border-brand-black/5 pb-5">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-brand-black flex items-center justify-center border border-brand-gold/30">
                    <span className="font-serif text-brand-gold font-bold text-xs tracking-wider">SB</span>
                  </div>
                  <span className="font-serif font-semibold text-base tracking-[0.15em] text-brand-black uppercase">
                    SCENTBAZAAR
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    createRipple(e);
                    setMobileMenuOpen(false);
                  }}
                  className="p-2 text-brand-black/80 hover:text-brand-gold rounded-full hover:bg-brand-black/5 transition-colors cursor-pointer relative overflow-hidden"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => {
                  const isActive = activeLabel === link.label;
                  return (
                    <button
                      key={link.label}
                      onClick={(e) => handleNavClick(link.label, link.category, e)}
                      className={`text-left text-sm tracking-[0.2em] font-semibold uppercase py-2.5 border-b border-brand-black/5 cursor-pointer relative overflow-hidden transition-colors duration-200 px-2 rounded ${
                        isActive ? "text-brand-gold font-bold" : "text-brand-black/75 hover:text-brand-black"
                      }`}
                    >
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom details in Mobile Drawer */}
            <div className="border-t border-brand-black/5 pt-6 flex flex-col gap-4">
              <div
                onClick={(e) => {
                  createRipple(e);
                }}
                className="flex items-center gap-3 text-brand-black/80 cursor-pointer hover:text-brand-gold relative overflow-hidden p-2 rounded"
              >
                <User className="w-5 h-5 relative z-10" />
                <span className="text-xs font-semibold tracking-wider uppercase relative z-10">My Account</span>
              </div>
              <p className="text-[10px] text-brand-black/50 tracking-wider">
                © {new Date().getFullYear()} ScentBazaar PK. Premium Fragrances.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
