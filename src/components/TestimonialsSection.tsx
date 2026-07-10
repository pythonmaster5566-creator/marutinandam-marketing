import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquare, Quote, Play, ChevronLeft, ChevronRight, Check } from "lucide-react";

interface TestimonialsSectionProps {
  lang: string;
}

export default function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);

  const activeReview = TESTIMONIALS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#050505] border-t border-white/5 relative px-4">
      {/* Background neon elements */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[300px] bg-[#00E0FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <MessageSquare className="w-3.5 h-3.5 text-[#00E0FF] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
              {lang === "hi" ? "ग्राहक प्रशंसा" : lang === "es" ? "Opiniones de Clientes" : "Endorsements"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            {lang === "hi" ? "संतुष्ट ग्राहकों की बातें" : lang === "es" ? "Opiniones de Nuestros Socios" : "Trusted by Pioneers"}
          </h2>
          <p className="text-sm text-white/60">
            {lang === "hi"
              ? "हमारे उत्कृष्ट ब्रांड अभियान और एसईओ रणनीतियों ने उद्योगपतियों का दिल जीता है। उनके अनुभव यहाँ पढ़ें।"
              : lang === "es"
              ? "Lea los testimonios directos de fundadores, directores de marketing y directores ejecutivos que aceleraron su pipeline."
              : "Read direct accounts from chief executive officers and marketing directors who scaled customer acquisition loops."}
          </p>
        </div>

        {/* Master Showcase Layout: Split between Carousel and Google Reviews Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          {/* Left Side: Dynamic Reviews Carousel (lg:col-span-8) */}
          <div className="lg:col-span-8 relative bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm text-left space-y-6">
            <Quote className="w-12 h-12 text-[#00E0FF]/10 absolute top-6 right-6 pointer-events-none" />

            {/* Star Ratings */}
            <div className="flex gap-1 text-amber-400">
              {[...Array(activeReview.rating)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>

            {/* Quote Body */}
            <p className="text-sm sm:text-base text-white/85 leading-relaxed font-light italic">
              "{activeReview.quote}"
            </p>

            {/* Client Profile details */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <img
                  src={activeReview.avatarUrl}
                  alt={activeReview.author}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-white/10 shadow-md"
                />
                <div>
                  <span className="text-xs font-bold text-white block">
                    {activeReview.author}
                  </span>
                  <span className="text-[10px] font-mono text-white/50 block">
                    {activeReview.role}, {activeReview.company}
                  </span>
                </div>
              </div>

              {/* Slider Navigation Controls */}
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-xl border border-white/10 hover:border-[#00E0FF]/30 text-white/70 hover:text-[#00E0FF] bg-white/5 transition-colors duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-xl border border-white/10 hover:border-[#00E0FF]/30 text-white/70 hover:text-[#00E0FF] bg-white/5 transition-colors duration-300"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Google Reviews Badge & Cinematic Play block (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Google Reviews Simulation Card */}
            <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent text-left space-y-4 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                {/* Google Mock G icon */}
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center font-bold text-black font-sans text-lg shadow-sm select-none">
                  G
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Google Verified</span>
                  <span className="text-[10px] font-mono text-white/40 block">Corporate Audits</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-display font-black text-white tracking-tight">5.0</span>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#00E0FF] uppercase tracking-wider block font-bold">
                  Based on 80+ Global Reviews
                </span>
              </div>

              <div className="h-[1px] bg-white/5"></div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <Check className="w-3.5 h-3.5 text-[#00E0FF]" />
                  <span className="font-light">100% On-Time SLA delivery</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <Check className="w-3.5 h-3.5 text-[#00E0FF]" />
                  <span className="font-light">Weekly transparency audits</span>
                </div>
              </div>
            </div>

            {/* Cinematic Video Testimonial Preview button card */}
            <div
              className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-lg group cursor-pointer"
              onClick={() => setIsVideoModalOpen(true)}
            >
              <img
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80"
                alt="Corporate Video Reviews"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2">
                <div className="w-11 h-11 rounded-full bg-[#00E0FF] text-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-4 h-4 fill-black text-black ml-0.5" />
                </div>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white">
                  PLAY EXECUTIVE INTERVIEWS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal overlay */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="relative w-full max-w-2xl aspect-video rounded-2xl border border-white/10 bg-black overflow-hidden shadow-2xl">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-45 p-2 rounded-lg bg-black/80 border border-white/10 text-white hover:text-[#00E0FF] transition-colors"
            >
              Close
            </button>
            {/* Embedded stock loop to mimic high-end corporate interview */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Maruti Nandan Corporate Testimonial Interview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
