"use client";

import { Award, Truck, ShieldCheck, HeartHandshake } from "lucide-react";

export default function BottomFeatureStrip() {
  const features = [
    {
      icon: <Award className="w-6 h-6 sm:w-7 sm:h-7 text-brand-gold" />,
      title: "100% Original",
      desc: "Directly imported from prestigious fragrance houses",
    },
    {
      icon: <Truck className="w-6 h-6 sm:w-7 sm:h-7 text-brand-gold" />,
      title: "Free Delivery",
      desc: "Compementary secure shipping all over Pakistan",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-brand-gold" />,
      title: "Cash on Delivery",
      desc: "Pay in cash at your doorstep upon verified arrival",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 sm:w-7 sm:h-7 text-brand-gold" />,
      title: "24/7 VIP Support",
      desc: "Dedicated personal assistance via WhatsApp or phone",
    },
  ];

  return (
    <section className="w-full bg-brand-beige py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Floating Luxury Dark Card Panel */}
        <div className="glass-panel-dark rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden group">
          {/* Subtle Ambient Glow inside card */}
          <div className="absolute top-0 left-1/4 w-[250px] h-[150px] bg-brand-gold/5 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 relative z-10">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 hover:translate-y-[-2px] transition-transform duration-300 group/item"
              >
                {/* Gold glowing icon container */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-brand-gold/15 shadow-inner group-hover/item:border-brand-gold group-hover/item:bg-white/10 transition-all duration-300">
                  {item.icon}
                </div>
                
                <div className="flex flex-col">
                  <h4 className="font-serif text-sm sm:text-base font-bold text-brand-gold tracking-wide mb-1 uppercase">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-brand-beige/65 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Premium bottom border decorative highlight line */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
