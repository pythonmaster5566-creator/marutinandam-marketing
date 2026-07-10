import React, { useState, useRef } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { Filter, Eye, ArrowRight, Sparkles, ChevronLeft, ChevronRight, Sliders } from "lucide-react";

interface PortfolioSectionProps {
  lang: string;
}

export default function PortfolioSection({ lang }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0-100)
  const isDragging = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = ["All", "Paid Ads & SEO", "SEO & Branding", "B2B Social & PPC"];

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeCategory === "All") return true;
    return project.category === activeCategory;
  });

  // Handle Drag / Pointer Events for Before & After comparison
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  return (
    <section id="portfolio" className="py-24 bg-[#050505] border-t border-white/5 relative px-4">
      {/* Dynamic background element */}
      <div className="absolute bottom-1/4 right-10 w-[600px] h-[300px] bg-[#00E0FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10 text-center">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <Sliders className="w-3.5 h-3.5 text-[#00E0FF] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
              {lang === "hi" ? "कार्य और परिणाम" : lang === "es" ? "Nuestro Portafolio" : "Proven Outcomes"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            {lang === "hi" ? "हमारा उत्कृष्ट पोर्टफोलियो" : lang === "es" ? "Campañas que Rompen Límites" : "Engineered Masterpieces"}
          </h2>
          <p className="text-sm text-white/60">
            {lang === "hi"
              ? "हमारे द्वारा संचालित असाधारण ब्रांड अभियान। विकास की वास्तविक कहानी जानने के लिए किसी भी प्रोजेक्ट के 'बिफोर एंड आफ्टर' स्लाइडर को देखें।"
              : lang === "es"
              ? "Vea cómo transformamos arquitecturas digitales obsoletas en plataformas de alta conversión. Explore las métricas reales y el control antes/después."
              : "Discover how we dismantle outdated channels and construct elite brand platforms. Select any project to drag the Before vs. After redesign interface."}
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider uppercase border transition-all duration-300"
              style={{
                background: activeCategory === cat ? 'linear-gradient(to right, #00E0FF, #BF00FF)' : 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                borderColor: activeCategory === cat ? 'transparent' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: activeCategory === cat ? '0 0 15px rgba(0, 224, 255, 0.3)' : 'none',
                transform: activeCategory === cat ? 'scale(1.05)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent overflow-hidden text-left hover:border-[#00E0FF]/30 transition-all duration-500 group cursor-pointer flex flex-col justify-between"
              onClick={() => setSelectedProject(project)}
            >
              {/* Card Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Interactive Overlay hover badge */}
                <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl">
                  <Eye className="w-4 h-4 text-[#00E0FF]" />
                </div>

                <div className="absolute bottom-4 left-4">
                  <span className="text-[10px] font-mono uppercase bg-[#00E0FF]/20 border border-[#00E0FF]/30 text-[#00E0FF] px-2.5 py-0.5 rounded-full backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Text Area & Live Metrics */}
              <div className="p-6 space-y-5">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-white/40 tracking-wider block">
                    CLIENT: {project.client.toUpperCase()}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-[#00E0FF] transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Key Deliverables highlights */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/5 bg-white/[0.01] rounded-lg text-center">
                  {project.results.map((result, index) => (
                    <div key={index}>
                      <span className="text-sm font-black text-[#00E0FF] block tracking-tight">
                        {result.value}
                      </span>
                      <span className="text-[9px] font-mono text-white/50 uppercase tracking-wider block">
                        {result.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                    Interactive Comparison
                  </span>
                  <span className="text-xs text-white/40 group-hover:text-white transition-all flex items-center gap-1">
                    Launch Slider <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Before & After drag-comparison Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-md">
          <div className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-[#050505]/95 p-6 sm:p-8 text-left shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto">
            {/* Glowing top line */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] via-[#BF00FF] to-[#00E0FF]"></div>

            {/* Modal Header controls */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[9px] font-mono uppercase bg-[#00E0FF]/10 text-[#00E0FF] border border-[#00E0FF]/15 px-2.5 py-0.5 rounded-full">
                  Interactive Comparison Engine
                </span>
                <h3 className="text-xl font-bold text-white tracking-wide mt-1.5">
                  {selectedProject.title} — {selectedProject.client}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg border border-white/15 text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            {/* Slider Container and Description */}
            <div className="space-y-6">
              <p className="text-xs text-white/70 font-light leading-relaxed">
                {selectedProject.description}
              </p>

              {/* HIGH TECH DRAGGABLE SLIDER STAGE */}
              <div
                ref={containerRef}
                className="relative w-full h-[320px] rounded-xl overflow-hidden border border-white/10 bg-white/5 select-none touch-none cursor-ew-resize"
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
                onMouseDown={() => (isDragging.current = true)}
                onTouchStart={() => (isDragging.current = true)}
                onMouseUp={() => (isDragging.current = false)}
                onMouseLeave={() => (isDragging.current = false)}
                onTouchEnd={() => (isDragging.current = false)}
              >
                {/* AFTER DESIGN (Revealed as background) */}
                <div className="absolute inset-0">
                  <img
                    src={selectedProject.afterImage}
                    alt="After Maruti Nandan Design"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Badge */}
                  <div className="absolute bottom-4 right-4 bg-[#00E0FF]/90 border border-[#00E0FF]/30 text-black text-[9px] font-black uppercase font-mono px-3 py-1 rounded-full shadow-lg z-20">
                    AFTER: REDESIGNED GROWTH STATION
                  </div>
                </div>

                {/* BEFORE DESIGN (Slices width based on slider) */}
                <div
                  className="absolute inset-0 border-r border-[#00E0FF]/40"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <div className="absolute inset-0 w-full h-full overflow-hidden" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
                    <img
                      src={selectedProject.beforeImage}
                      alt="Before Original Layout"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-[320px] object-cover filter grayscale opacity-90"
                    />
                  </div>
                  {/* Badge */}
                  <div className="absolute bottom-4 left-4 bg-black/80 border border-white/10 text-white/70 text-[9px] font-mono uppercase px-3 py-1 rounded-full shadow-lg z-20 whitespace-nowrap">
                    BEFORE: ORIGINAL CHANNELS
                  </div>
                </div>

                {/* INTERACTIVE DRAG HANDLE */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[#00E0FF] to-[#BF00FF] z-30 cursor-ew-resize"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black border border-[#00E0FF]/50 flex items-center justify-center shadow-2xl">
                    <Sliders className="w-3.5 h-3.5 text-[#00E0FF]" />
                  </div>
                </div>
              </div>

              {/* Explanation note */}
              <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#00E0FF] shrink-0 animate-pulse" />
                <span className="text-[10px] font-mono text-white/50 leading-relaxed uppercase">
                  Click and drag the center bar back and forth to interactively compare our high-conversion visual design over the client's legacy model.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-white/70 border border-white/10 hover:border-[#00E0FF]/30 transition-all"
                >
                  Close Stage
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
