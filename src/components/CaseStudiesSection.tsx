import React, { useState } from "react";
import { CASE_STUDIES } from "../data";
import { Award, Zap, TrendingUp, CheckCircle, ShieldCheck, Quote } from "lucide-react";

interface CaseStudiesSectionProps {
  lang: string;
}

export default function CaseStudiesSection({ lang }: CaseStudiesSectionProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const activeCS = CASE_STUDIES[activeTab];

  return (
    <section id="case-studies" className="py-24 bg-black border-t border-white/5 relative px-4">
      {/* Background neon orb */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              {lang === "hi" ? "गहन अध्ययन" : lang === "es" ? "Estudios de Caso" : "Operational Blueprints"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {lang === "hi" ? "केस स्टडीज और वास्तविक परिणाम" : lang === "es" ? "Historias de Éxito de Maruti Nandan" : "The Science of Scale"}
          </h2>
          <p className="text-sm text-white/60">
            {lang === "hi"
              ? "हम केवल वादे नहीं करते, हम उन्हें प्रमाणित करते हैं। हमारे सघन अभियानों के विस्तृत विश्लेषण और परिणाम यहाँ देखें।"
              : lang === "es"
              ? "No teorizamos sobre el crecimiento. Analice los resultados concretos de las empresas que confiaron en nuestro motor de automatización digital."
              : "We don't theorize on growth. We map out precise, auditable results delivered across competitive, multi-million dollar bidding markets."}
          </p>
        </div>

        {/* Tab Controls (Companies Selector) */}
        <div className="flex justify-center border-b border-white/10 max-w-lg mx-auto pb-0 mb-6">
          {CASE_STUDIES.map((cs, idx) => (
            <button
              key={cs.id}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-4 text-sm font-bold font-mono uppercase tracking-wider transition-all duration-300 border-b-2 -mb-[2px] ${
                activeTab === idx
                  ? "text-cyan-400 border-cyan-400"
                  : "text-white/40 border-transparent hover:text-white/80"
              }`}
            >
              {idx === 0 ? "Solis Energy" : "Zenith Watch Co."}
            </button>
          ))}
        </div>

        {/* Active Case Study Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-gradient-to-b from-white/[0.03] to-transparent border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
          {/* Left Column: Metrics & Results (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <img
                src={activeCS.image}
                alt={activeCS.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest bg-black/60 border border-cyan-500/20 px-3 py-1 rounded-full backdrop-blur-md">
                  Active Audit File
                </span>
              </div>
            </div>

            {/* Results Counters Panel */}
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-4">
              <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-white/40">
                Key Performance Metrics (KPI)
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black border border-white/5 hover:border-cyan-500/20 transition-colors">
                  <span className="text-2xl font-black text-cyan-400 tracking-tight block">
                    {activeCS.results.roi}
                  </span>
                  <span className="text-[9px] font-mono text-white/50 uppercase tracking-wider block">
                    Campaign ROI
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/5 hover:border-purple-500/20 transition-colors">
                  <span className="text-2xl font-black text-purple-400 tracking-tight block">
                    {activeCS.results.traffic}
                  </span>
                  <span className="text-[9px] font-mono text-white/50 uppercase tracking-wider block">
                    Traffic growth
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/5 hover:border-red-500/20 transition-colors">
                  <span className="text-2xl font-black text-red-400 tracking-tight block">
                    {activeCS.results.leads}
                  </span>
                  <span className="text-[9px] font-mono text-white/50 uppercase tracking-wider block">
                    Lead Growth
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/5 hover:border-emerald-500/20 transition-colors">
                  <span className="text-2xl font-black text-emerald-400 tracking-tight block">
                    {activeCS.results.conversion}
                  </span>
                  <span className="text-[9px] font-mono text-white/50 uppercase tracking-wider block">
                    Conversion Rate
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Challenge, Strategy, Execution, Quote (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-8 text-left">
            <h3 className="text-2xl font-black text-white leading-tight">
              {activeCS.title}
            </h3>

            {/* Detailed sections */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase text-red-400 tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400"></span>
                  The Roadblock (Challenge)
                </h4>
                <p className="text-xs text-white/70 font-light leading-relaxed pl-3.5 border-l border-white/10">
                  {activeCS.challenge}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase text-cyan-400 tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>
                  Our Tactical Strategy
                </h4>
                <p className="text-xs text-white/70 font-light leading-relaxed pl-3.5 border-l border-white/10">
                  {activeCS.strategy}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase text-purple-400 tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400"></span>
                  Execution & Orchestration
                </h4>
                <p className="text-xs text-white/70 font-light leading-relaxed pl-3.5 border-l border-white/10">
                  {activeCS.execution}
                </p>
              </div>
            </div>

            {/* Premium client quote section */}
            <div className="relative p-6 rounded-2xl border border-cyan-500/10 bg-cyan-500/[0.02] shadow-inner space-y-4">
              <Quote className="absolute top-4 right-4 w-10 h-10 text-cyan-500/10 pointer-events-none" />
              <p className="text-xs italic text-white/85 leading-relaxed font-light">
                "{activeCS.testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 flex items-center justify-center font-black font-mono text-black text-xs shadow-md">
                  {activeCS.testimonial.author.charAt(0)}
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    {activeCS.testimonial.author}
                  </span>
                  <span className="text-[10px] font-mono text-white/50 block">
                    {activeCS.testimonial.role}, {activeCS.testimonial.company}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
