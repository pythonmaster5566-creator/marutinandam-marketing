import React, { useState } from "react";
import { PRICING_PLANS } from "../data";
import { Check, X, ShieldAlert, Sparkles, Star } from "lucide-react";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
  lang: string;
}

export default function PricingSection({ onSelectPlan, lang }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-24 bg-[#050505] border-t border-white/5 relative px-4">
      {/* Background orbs */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[300px] bg-[#BF00FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <Star className="w-3.5 h-3.5 text-[#00E0FF] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
              {lang === "hi" ? "पारदर्शी मूल्य निर्धारण" : lang === "es" ? "Planes y Precios" : "Strategic Rates"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            {lang === "hi" ? "बिना किसी छुपे शुल्क के पारदर्शी योजनाएं" : lang === "es" ? "Campañas Escalables a su Presupuesto" : "Plans Engineered for Domination"}
          </h2>
          <p className="text-sm text-white/60">
            {lang === "hi"
              ? "वह गति चुनें जो आपके व्यवसाय के अनुकूल हो। वार्षिक योजनाओं पर 20% तक की भारी बचत प्राप्त करें।"
              : lang === "es"
              ? "Elija la escala que mejor se adapte a sus metas corporativas. Con la facturación anual, ahorre un 20%."
              : "Select the operational tier calibrated for your market size. Switch to annual billing to achieve a 20% savings on standard monthly campaigns."}
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <span className={`text-xs font-bold font-mono transition-colors ${billingCycle === "monthly" ? "text-[#00E0FF]" : "text-white/40"}`}>
              MONTHLY
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
              className="relative w-12 h-6 rounded-full bg-white/10 border border-white/10 p-0.5 transition-colors duration-300 focus:outline-none"
            >
              <span
                className={`block w-4.5 h-4.5 rounded-full bg-[#00E0FF] shadow-md transition-transform duration-300 ${
                  billingCycle === "yearly" ? "translate-x-6" : "translate-x-0"
                }`}
              ></span>
            </button>
            <span className={`text-xs font-bold font-mono transition-colors flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-[#00E0FF]" : "text-white/40"}`}>
              ANNUAL <span className="bg-[#00E0FF]/20 text-[#00E0FF] border border-[#00E0FF]/20 text-[9px] px-1.5 py-0.5 rounded-md font-extrabold uppercase animate-pulse">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRICING_PLANS.map((plan) => {
            const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceYearly;

            return (
              <div
                key={plan.name}
                className={`relative rounded-3xl border p-8 flex flex-col justify-between text-left transition-all duration-500 ${
                  plan.isPopular
                    ? "border-[#BF00FF]/40 bg-gradient-to-b from-[#BF00FF]/10 to-transparent shadow-[0_0_40px_rgba(191,0,255,0.15)] scale-102"
                    : "border-white/10 bg-gradient-to-b from-white/5 to-transparent hover:border-[#00E0FF]/30"
                }`}
              >
                {/* Popular / Bespoke Badge indicator */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] border border-white/10 text-[9px] font-black tracking-wider uppercase text-white shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-6">
                  {/* Plan Name & Pricing */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-bold text-white tracking-wide">{plan.name}</h3>
                    <p className="text-xs text-white/50 leading-relaxed min-h-[48px] font-light">
                      {plan.description}
                    </p>
                    <div className="pt-4 flex items-baseline">
                      <span className="text-4xl font-black text-white tracking-tight">${price.toLocaleString()}</span>
                      <span className="text-xs text-white/40 font-mono ml-1.5 uppercase">/ MONTH</span>
                    </div>
                  </div>

                  <div className="h-[1px] bg-white/10"></div>

                  {/* Feature lists */}
                  <ul className="space-y-3.5 text-xs">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        {feature.included ? (
                          <Check className="w-4 h-4 text-[#00E0FF] shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                        )}
                        <span className={feature.included ? "text-white/80 font-light" : "text-white/30 font-light line-through"}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action */}
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full mt-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest font-mono transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] text-black hover:shadow-[0_0_20px_rgba(191,0,255,0.4)]"
                      : "bg-white/5 text-white border border-white/10 hover:border-[#00E0FF]/30 hover:bg-white/10"
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            );
          })}
        </div>

        {/* Enterprise consultative note */}
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-left">
          <ShieldAlert className="w-10 h-10 text-[#00E0FF] shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-white tracking-wide">
              Need a completely bespoke, high-scale corporate deployment?
            </h4>
            <p className="text-xs text-white/50 leading-relaxed font-light mt-1">
              Contact our directors directly. We construct custom performance bonds, dedicated 24/7 Slack channels, and fully-customized API software architectures for international conglomerates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
