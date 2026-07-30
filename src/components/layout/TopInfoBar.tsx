"use client";

import React, { useEffect, useState } from "react";
import { Truck, ShieldCheck, Banknote } from "lucide-react";

export default function TopInfoBar() {
  const announcements = [
    { text: "FREE DELIVERY ALL OVER PAKISTAN", icon: <Truck className="w-3.5 h-3.5 text-brand-gold" /> },
    { text: "100% ORIGINAL IMPORTED PERFUMES", icon: <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" /> },
    { text: "CASH ON DELIVERY NATIONWIDE AVAILABLE", icon: <Banknote className="w-3.5 h-3.5 text-brand-gold" /> }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate announcements on mobile view
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [announcements.length]);

  return (
    <div className="w-full bg-brand-black text-[10px] sm:text-xs tracking-[0.15em] font-medium text-brand-beige border-b border-brand-gold/10 py-2.5 px-4 select-none">
      {/* Desktop view (horizontal layout) */}
      <div className="hidden lg:flex justify-around items-center max-w-7xl mx-auto">
        {announcements.map((item, idx) => (
          <React.Fragment key={idx}>
            <div className="flex items-center gap-2 hover:text-brand-gold transition-colors duration-300">
              {item.icon}
              <span>{item.text}</span>
            </div>
            {idx < announcements.length - 1 && (
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/30 block" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Mobile/Tablet view (fade rotation layout) */}
      <div className="flex lg:hidden justify-center items-center h-5 overflow-hidden relative">
        {announcements.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center justify-center gap-2 absolute transition-all duration-700 ease-in-out ${
              idx === currentIndex
                ? "opacity-100 transform translate-y-0 scale-100"
                : "opacity-0 transform -translate-y-4 scale-95 pointer-events-none"
            }`}
          >
            {item.icon}
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
