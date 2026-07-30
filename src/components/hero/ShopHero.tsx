"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function ShopHero() {
  
  // Luxury Perfumes displayed on pedestals (Sauvage, Creed Aventus, YSL, Eros)
  const heroPerfumes = [
    {
      name: "Dior Sauvage",
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=400&q=80",
      pedestalColor: "from-stone-200 to-stone-300",
      translateClass: "translate-y-8 lg:translate-y-12 z-20",
      delay: "delay-100",
      stoneHeight: "h-8"
    },
    {
      name: "Creed Aventus",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=80",
      pedestalColor: "from-stone-300 to-stone-400",
      translateClass: "-translate-y-4 lg:-translate-y-6 z-10 scale-105",
      delay: "delay-200",
      stoneHeight: "h-14"
    },
    {
      name: "YSL Black Opium",
      image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=400&q=80",
      pedestalColor: "from-stone-200 to-stone-300",
      translateClass: "translate-y-4 lg:translate-y-6 z-30",
      delay: "delay-300",
      stoneHeight: "h-10"
    },
    {
      name: "Versace Eros",
      image: "https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=400&q=80",
      pedestalColor: "from-stone-300 to-stone-350",
      translateClass: "translate-y-10 lg:translate-y-14 z-20",
      delay: "delay-400",
      stoneHeight: "h-8"
    }
  ];

  const handleScrollToProducts = () => {
    document.getElementById("shop-catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full bg-brand-beige py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden select-none border-b border-brand-black/5">
      
      {/* 1. Leaf Shadow & Soft Neutral lighting overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06] bg-no-repeat bg-cover bg-center mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'%3E%3Cpath d='M0,0 L1000,0 L1000,1000 L0,1000 Z' fill='%23F5EFE6'/%3E%3Cpath d='M150,100 Q300,50 450,150 T750,250 T900,600 Q950,750 700,850 T200,900 T50,550 Z' fill='%23000000' filter='blur(50px)' opacity='0.7'/%3E%3Cpath d='M800,50 Q900,300 700,500 T400,800 Q300,950 150,850 T100,300 T400,100 Z' fill='%23000000' filter='blur(60px)' opacity='0.5'/%3E%3C/svg%3E")`
        }}
      />
      
      {/* Warm Glow Background Gradients */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-gold/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Wording Content */}
        <div className="lg:col-span-5 flex flex-col justify-center animate-fade-in-up">
          
          {/* Subtitle tag */}
          <span className="text-[10px] sm:text-xs tracking-[0.25em] font-extrabold text-brand-gold uppercase mb-3">
            Discover Your Signature Scent
          </span>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-brand-black tracking-wide leading-[1.12] mb-5">
            Luxury Scents. <br />
            <span className="font-serif italic font-normal text-brand-black/90">Unforgettable You.</span>
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-brand-black/70 leading-relaxed mb-8 max-w-lg font-medium">
            100% Original Imported Perfumes: Because You Deserve the Best. Hand-selected to make a statement wherever you go.
          </p>

          {/* SHOP NOW Action Button */}
          <button
            onClick={handleScrollToProducts}
            className="flex items-center justify-center gap-3 w-fit bg-brand-black text-brand-gold hover:text-white border border-brand-gold/30 hover:border-brand-gold px-8 py-4 rounded text-xs tracking-[0.25em] font-bold uppercase transition-all duration-300 hover:shadow-lg hover:shadow-brand-gold/15 active:scale-95 cursor-pointer shadow-md group"
          >
            <span>Shop Now</span>
            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>

        {/* Right Column: 4 Luxury Perfume Bottles Arranged on Pedestals */}
        <div className="lg:col-span-7 flex items-end justify-center h-[350px] sm:h-[420px] md:h-[450px] relative w-full pt-10">
          <div className="grid grid-cols-4 gap-3 sm:gap-5 w-full max-w-2xl px-2">
            
            {heroPerfumes.map((perfume, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center justify-end h-full relative transition-all duration-700 ease-out hover:-translate-y-2 group/bottle ${perfume.translateClass}`}
              >
                
                {/* 3D Overlapping Perfume Bottle container */}
                <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] flex items-center justify-center mb-4 transition-transform duration-500 ease-out group-hover/bottle:scale-105">
                  <Image
                    src={perfume.image}
                    alt={perfume.name}
                    fill
                    priority
                    className="object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.12)] filter"
                    sizes="150px"
                  />
                </div>

                {/* Simulated 3D Raw Stone Block Pedestal */}
                <div className="w-full relative">
                  {/* Pedestal Top Face */}
                  <div className={`w-full h-3 rounded-[50%] bg-gradient-to-r ${perfume.pedestalColor} border-b border-white/20 shadow-md`} />
                  
                  {/* Pedestal Vertical Body */}
                  <div className={`w-full ${perfume.stoneHeight} bg-gradient-to-b ${perfume.pedestalColor} border-t-0 border-x border-b border-brand-black/5 rounded-b-xl shadow-2xl relative`}>
                    {/* Shadow underneath stone */}
                    <div className="absolute bottom-[-10px] left-2 right-2 h-2 bg-brand-black/15 blur-[6px] rounded-[50%]" />
                  </div>
                </div>

                {/* Micro gold tooltip */}
                <div className="absolute top-[-30px] opacity-0 group-hover/bottle:opacity-100 transition-opacity duration-300 bg-brand-black text-brand-gold text-[9px] tracking-widest font-extrabold uppercase px-2.5 py-1 rounded shadow-md pointer-events-none border border-brand-gold/15 whitespace-nowrap">
                  {perfume.name}
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
