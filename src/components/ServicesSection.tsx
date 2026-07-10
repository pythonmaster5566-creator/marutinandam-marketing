import React, { useState } from "react";
import { SERVICES } from "../data";
import { ServiceItem } from "../types";
import * as Icons from "lucide-react";

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
  lang: string;
}

export default function ServicesSection({ onSelectService, lang }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const categories = ["All", "SEO", "Advertising", "Social", "Development", "Creative", "Automation"];

  const filteredServices = SERVICES.filter((service) => {
    if (activeCategory === "All") return true;
    return service.category === activeCategory;
  });

  // Dynamic Icon resolver
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6 text-[#00E0FF]" />;
    }
    return <Icons.HelpCircle className="w-6 h-6 text-[#00E0FF]" />;
  };

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(null);
    onSelectService(serviceTitle);
  };

  return (
    <section id="services" className="py-24 bg-[#050505] border-t border-white/5 relative px-4">
      {/* Background radial spotlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#BF00FF]/5 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 text-center space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <Icons.Cpu className="w-3.5 h-3.5 text-[#00E0FF] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
              {lang === "hi" ? "मार्केटिंग समाधान" : lang === "es" ? "Nuestros Servicios" : "Execution Suite"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            {lang === "hi" ? "व्यावसायिक डिजिटल मार्केटिंग सेवाएं" : lang === "es" ? "Servicios de Alto Rendimiento" : "Drive Growth on Every Front"}
          </h2>
          <p className="text-sm text-white/60">
            {lang === "hi"
              ? "हम साधारण मार्केटिंग नहीं करते। हम ब्रांडिंग, तकनीकी एसईओ, सामाजिक प्रभाव और सशुल्क विज्ञापनों का एक अविनाशी किला तैयार करते हैं।"
              : lang === "es"
              ? "Creamos infraestructuras de marketing completas: desde embudos automatizados hasta campañas mundiales de publicidad en motores de búsqueda y redes sociales."
              : "We don't deploy cookie-cutter tricks. We engineer custom architectures spanning SEO, paid ads, social domination, and advanced automation to capture market share."}
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className="px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider uppercase border transition-all duration-300"
              style={{
                background: activeCategory === category ? 'linear-gradient(to right, #00E0FF, #BF00FF)' : 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                borderColor: activeCategory === category ? 'transparent' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: activeCategory === category ? '0 0 15px rgba(0, 224, 255, 0.3)' : 'none',
                transform: activeCategory === category ? 'scale(1.05)' : 'none'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 text-left hover:border-[#00E0FF]/40 transition-all duration-500 group flex flex-col justify-between hover:shadow-[0_0_30px_rgba(0,224,255,0.1)] hover:-translate-y-1.5 cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              {/* Top border glowing highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E0FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="space-y-5">
                {/* Service Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#00E0FF]/10 group-hover:border-[#00E0FF]/30 transition-all duration-500">
                  {renderIcon(service.iconName)}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-[#00E0FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-[#00E0FF] font-bold tracking-widest uppercase">
                  {service.category}
                </span>
                <span className="text-white/40 group-hover:text-white group-hover:translate-x-1.5 transition-all flex items-center gap-1">
                  Explore Deliverables <Icons.ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Service Intelligence Drawer Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-[#050505]/95 p-6 sm:p-8 text-left shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Glowing borders and gradients */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] via-[#BF00FF] to-[#00E0FF]"></div>

            {/* Header controls */}
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#00E0FF]/10 border border-[#00E0FF]/30 flex items-center justify-center">
                  {renderIcon(selectedService.iconName)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {selectedService.title}
                  </h3>
                  <span className="text-[10px] font-mono uppercase bg-[#00E0FF]/10 text-[#00E0FF] border border-[#00E0FF]/20 px-2 py-0.5 rounded-full">
                    {selectedService.category} Execution Model
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-1.5 rounded-lg border border-white/15 text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                <Icons.X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Detail */}
            <div className="space-y-6">
              <p className="text-sm text-white/70 leading-relaxed font-light">
                {selectedService.description}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold font-mono uppercase text-white/40 tracking-wider">
                  Core Capabilities & Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {selectedService.details.map((detail, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02] flex items-start gap-2.5 hover:border-[#00E0FF]/20 transition-all duration-300"
                    >
                      <Icons.CheckCircle2 className="w-4 h-4 text-[#00E0FF] shrink-0 mt-0.5" />
                      <span className="text-xs text-white/80 leading-relaxed font-light">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ROI & Turnaround Stats */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/5 bg-white/[0.01] rounded-xl px-4">
                <div className="text-center">
                  <span className="text-[9px] font-mono text-white/40 block uppercase tracking-wider">
                    Execution SLA
                  </span>
                  <span className="text-sm font-bold text-white tracking-wide block mt-1">
                    Custom Deployment
                  </span>
                </div>
                <div className="text-center border-x border-white/5">
                  <span className="text-[9px] font-mono text-white/40 block uppercase tracking-wider">
                    Strategy Type
                  </span>
                  <span className="text-sm font-bold text-[#00E0FF] tracking-wide block mt-1">
                    AI-Enhanced
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-[9px] font-mono text-white/40 block uppercase tracking-wider">
                    Average Growth
                  </span>
                  <span className="text-sm font-bold text-[#BF00FF] tracking-wide block mt-1">
                    +140% YOY
                  </span>
                </div>
              </div>

              {/* Call to action */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-3 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-white/60 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => handleBookService(selectedService.title)}
                  className="px-6 py-3 rounded-xl text-xs font-black font-mono tracking-wider uppercase text-black bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] hover:shadow-[0_0_20px_rgba(0,224,255,0.4)] transition-all duration-300"
                >
                  Book Service Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
