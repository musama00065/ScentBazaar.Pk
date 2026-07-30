"use client";

import { ShieldCheck, Lock } from "lucide-react";

export default function PaymentMethods() {
  const paymentModes = [
    { name: "Cash on Delivery", label: "COD", color: "border-brand-gold/30 hover:border-brand-gold text-brand-gold bg-brand-black" },
    { name: "JazzCash", label: "JazzCash", color: "border-amber-600/30 hover:border-amber-500 text-amber-500 bg-amber-950/20" },
    { name: "Easypaisa", label: "easypaisa", color: "border-emerald-600/30 hover:border-emerald-500 text-emerald-500 bg-emerald-950/20" },
    { name: "NayaPay", label: "NayaPay", color: "border-indigo-600/30 hover:border-indigo-500 text-indigo-500 bg-indigo-950/20" },
    { name: "SadaPay", label: "SadaPay", color: "border-rose-600/30 hover:border-rose-500 text-rose-500 bg-rose-950/20" },
    { name: "Bank Transfer", label: "IBFT / Bank", color: "border-brand-black/20 hover:border-brand-black text-brand-black/70 bg-brand-black/5" },
  ];

  return (
    <div className="w-full bg-brand-beige border-t border-brand-black/5 py-8 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Secure checkout indicator */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-brand-black text-brand-gold border border-brand-gold/20">
            <Lock className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] tracking-[0.2em] font-bold text-brand-black uppercase">
              100% Secure Checkout
            </span>
            <span className="text-[9px] font-semibold text-brand-black/40 uppercase mt-0.5">
              SSL Encrypted Transactions
            </span>
          </div>
        </div>

        {/* Pakistan Payment Logos Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {paymentModes.map((mode, idx) => (
            <div
              key={idx}
              className={`px-3 py-1.5 rounded-lg border text-[10px] tracking-[0.1em] font-extrabold uppercase transition-all duration-300 shadow-sm flex items-center gap-1.5 cursor-help ${mode.color}`}
              title={mode.name}
            >
              <span className="w-1 h-1 rounded-full bg-current opacity-70" />
              <span>{mode.label}</span>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex items-center gap-2 text-brand-black/40">
          <ShieldCheck className="w-4 h-4 text-brand-gold" />
          <span className="text-[10px] tracking-wider font-semibold uppercase">Verified Merchant</span>
        </div>

      </div>
    </div>
  );
}
