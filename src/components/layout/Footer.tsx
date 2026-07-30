"use client";

import { Send, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-brand-black text-brand-beige pt-16 border-t border-brand-gold/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          
          {/* Logo & Philosophy */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-brand-gold/30">
                <span className="font-serif text-brand-gold font-bold text-sm tracking-widest mt-0.5">SB</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-semibold text-base tracking-[0.2em] text-brand-beige uppercase leading-none">
                  ScentBazaar
                </span>
                <span className="text-[8px] tracking-[0.4em] font-medium text-brand-gold/80 uppercase mt-1">
                  Pakistan
                </span>
              </div>
            </div>
            
            <p className="text-xs text-brand-beige/65 font-medium leading-relaxed max-w-xs">
              ScentBazaar PK is Pakistan's premier destination for original imported fragrances. Dedicated to craftsmanship, elegance, and premium experiences.
            </p>
          </div>

          {/* Catalog Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xs font-bold text-brand-gold tracking-[0.2em] uppercase">Collections</h4>
            <div className="flex flex-col gap-2.5 text-xs text-brand-beige/65 font-medium">
              <a href="#" className="hover:text-brand-gold transition-colors">Men's Perfumes</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Women's Perfumes</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Unisex Scents</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Luxury Gift Sets</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Limited Special Offers</a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xs font-bold text-brand-gold tracking-[0.2em] uppercase">VIP Concierge</h4>
            <div className="flex flex-col gap-3.5 text-xs text-brand-beige/65 font-medium">
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-brand-gold" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-brand-gold" />
                <span>vip@scentbazaar.pk</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-brand-gold mt-0.5 flex-shrink-0" />
                <span>Gulberg III, Lahore, Pakistan <br />& Clifton, Karachi</span>
              </div>
            </div>
          </div>

          {/* VIP Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xs font-bold text-brand-gold tracking-[0.2em] uppercase">Private List</h4>
            <p className="text-xs text-brand-beige/65 font-medium leading-relaxed">
              Subscribe to receive exclusive access to private sales and new import arrivals.
            </p>
            <div className="relative mt-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-brand-gold/15 rounded py-2.5 pl-4 pr-10 text-xs font-medium text-brand-beige placeholder-brand-beige/35 focus:outline-none focus:border-brand-gold/55 focus:bg-white/10 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-gold hover:text-white transition-colors cursor-pointer">
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-brand-gold/15 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] tracking-wider text-brand-beige/40 font-semibold uppercase">
          <p>© {new Date().getFullYear()} ScentBazaar PK. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Refund Guarantee</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
