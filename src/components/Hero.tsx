import React, { useState, useEffect, useRef } from "react";
import { Zap, Sparkles, TrendingUp, ChevronRight, Play } from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
  lang: string;
}

export default function Hero({ onOpenConsultation, onExploreServices, lang }: HeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typewriterText, setTypewriterText] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);

  // Typewriter headings based on chosen language
  const titles = {
    en: "Grow Your Business with AI-Powered Digital Marketing",
    hi: "AI-संचालित डिजिटल मार्केटिंग से अपना व्यवसाय बढ़ाएं",
    es: "Haga Crecer su Negocio con Marketing Digital Potenciado por IA"
  };

  const titleText = titles[lang as keyof typeof titles] || titles.en;

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    setTypewriterText("");
    const interval = setInterval(() => {
      if (index < titleText.length) {
        setTypewriterText((prev) => prev + titleText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [lang, titleText]);

  // Mouse move parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePosition({ x: x * 40, y: y * 40 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const stats = [
    { value: "480%", label: lang === "hi" ? "औसत ROI" : lang === "es" ? "ROI Promedio" : "Avg ROI Delivered", icon: TrendingUp },
    { value: "12M+", label: lang === "hi" ? "लीड्स उत्पन्न" : lang === "es" ? "Leads Generados" : "Active Leads Captured", icon: Zap },
    { value: "99.4%", label: lang === "hi" ? "संतुष्ट ग्राहक" : lang === "es" ? "Clientes Satisfechos" : "Client Retention Rate", icon: Sparkles }
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-28 pb-16 px-4"
    >
      {/* Immersive Futuristic Background Graphics */}
      <div className="absolute inset-0 z-0">
        {/* Animated Aurora Light Orbs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-[#00E0FF]/10 blur-[140px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 1.2}px, ${mousePosition.y * 1.2}px) translate(-10%, -10%)`,
            top: "10%",
            left: "15%",
          }}
        ></div>
        <div
          className="absolute w-[500px] h-[500px] rounded-full bg-[#BF00FF]/10 blur-[140px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -0.8}px, ${mousePosition.y * -0.8}px) translate(10%, 10%)`,
            bottom: "15%",
            right: "20%",
          }}
        ></div>
        <div
          className="absolute w-[400px] h-[400px] rounded-full bg-[#00E0FF]/5 blur-[120px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * -0.5}px)`,
            top: "40%",
            right: "10%",
          }}
        ></div>

        {/* Dynamic Matrix Particle Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050505_90%),linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40"></div>

        {/* Falling Ambient Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, idx) => (
            <div
              key={idx}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
                animationDuration: `${Math.random() * 4 + 2}s`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Main Structural Layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Headline & Copywriting */}
        <div className="lg:col-span-7 space-y-8 text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-inner">
            <span className="flex h-2 w-2 rounded-full bg-[#00E0FF] animate-ping"></span>
            <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-[#00E0FF]">
              {lang === "hi" ? "मारुति नंदन • मार्केटिंग क्रांति" : lang === "es" ? "Maruti Nandan • Revolución IA" : "Maruti Nandan • Next-Gen Brand Engine"}
            </span>
          </div>

          {/* Headline Heading with precise spacing */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-black text-white leading-tight tracking-tight min-h-[140px] sm:min-h-[120px] lg:min-h-[160px]">
            {typewriterText}
            <span className="inline-block w-1.5 h-8 sm:h-12 bg-[#00E0FF] animate-pulse ml-1 -mb-1"></span>
          </h1>

          {/* Subheadline Copywriting */}
          <p className="text-base sm:text-lg text-white/70 max-w-xl font-light leading-relaxed">
            {lang === "hi"
              ? "हम व्यवसायों को डेटा-संचालित विपणन रणनीतियों और अत्याधुनिक कृत्रिम बुद्धिमत्ता (AI) के माध्यम से लीड उत्पन्न करने, राजस्व बढ़ाने, मजबूत ब्रांड बनाने और सीमाओं से परे बढ़ने में मदद करते हैं।"
              : lang === "es"
              ? "Ayudamos a las empresas a generar clientes potenciales calificados, aumentar la rentabilidad, construir marcas imbatibles y expandirse de manera exponencial mediante estrategias inteligentes guiadas por datos."
              : "Help businesses generate leads, increase revenue, build stronger brands, and grow through data-driven marketing strategies."}
          </p>

          {/* Action Call Controls */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onOpenConsultation}
              className="relative px-7 py-4 rounded-xl text-xs font-black uppercase tracking-wider font-mono text-black group overflow-hidden shadow-[0_0_25px_rgba(0,224,255,0.4)] hover:shadow-[0_0_35px_rgba(191,0,255,0.6)] transition-all duration-300"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] group-hover:scale-105 transition-transform duration-300"></span>
              <span className="relative flex items-center gap-2">
                {lang === "hi" ? "मुफ्त परामर्श प्राप्त करें" : lang === "es" ? "Consulta Gratuita" : "Get Free Consultation"}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </span>
            </button>

            <button
              onClick={onExploreServices}
              className="px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-wider font-mono text-white border border-white/10 hover:border-[#00E0FF]/40 hover:text-[#00E0FF] transition-all duration-300 bg-white/5 backdrop-blur-md flex items-center gap-2 group shadow-lg"
            >
              <span>{lang === "hi" ? "सेवाओं को देखें" : lang === "es" ? "Ver Servicios" : "Explore Services"}</span>
              <Play className="w-3.5 h-3.5 text-[#00E0FF] group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Side: High-tech Visual Board / Interactive Graphics */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-full max-w-md aspect-square rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6 backdrop-blur-md shadow-2xl overflow-hidden group">
            {/* Soft grid inside card */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px]"></div>

            {/* Glowing circle in center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gradient-to-tr from-[#00E0FF]/10 via-[#BF00FF]/5 to-[#00E0FF]/5 blur-xl animate-pulse"></div>

            {/* Premium HUD Graphic */}
            <div className="relative h-full flex flex-col justify-between">
              {/* HUD Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00E0FF] animate-ping"></div>
                  <span className="text-[10px] font-bold font-mono text-white/50 uppercase tracking-widest">
                    SYSTEM STATUS: ACTIVE
                  </span>
                </div>
                <div className="text-[9px] font-mono text-white/30">
                  MN-CORE-v2.6
                </div>
              </div>

              {/* HUD Center Piece */}
              <div className="py-8 flex flex-col items-center justify-center space-y-4">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  {/* Rotating Outer Rings */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00E0FF]/30 animate-[spin_12s_linear_infinite]"></div>
                  <div className="absolute inset-2 rounded-full border border-dotted border-[#BF00FF]/40 animate-[spin_8s_linear_infinite_reverse]"></div>
                  <div className="absolute inset-6 rounded-full border border-white/5"></div>

                  {/* Core Icon */}
                  <div className="w-20 h-20 rounded-full bg-black border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500">
                    <Sparkles className="w-8 h-8 text-[#00E0FF] animate-pulse" />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white">
                    Growth Engine
                  </h3>
                  <p className="text-xs text-white/60">
                    AI campaign scaling: 4.8x average return
                  </p>
                </div>
              </div>

              {/* HUD Footer Mini-Chart mock */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                <div className="flex justify-between text-[9px] font-mono text-white/40">
                  <span>CAPACITY INTEGRATION</span>
                  <span>98%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[98%] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glass Statistics Overlay (staggered cards) */}
      <div className="absolute bottom-12 left-0 w-full z-20 pointer-events-none hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 max-w-4xl">
            {stats.map((stat, index) => {
              const IconComp = stat.icon;
              return (
                <div
                  key={index}
                  className="p-5 rounded-2xl border border-white/10 bg-[#050505]/60 backdrop-blur-lg flex items-center gap-4 hover:border-[#00E0FF]/30 transition-colors duration-300 shadow-xl"
                >
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[#00E0FF]">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-2xl font-black text-white tracking-tight block">
                      {stat.value}
                    </span>
                    <span className="text-xs font-mono text-white/50 tracking-wider uppercase block">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Infinite Brand Marquee banner */}
      <div className="absolute bottom-0 left-0 w-full bg-[#050505]/80 border-t border-white/5 py-4 overflow-hidden select-none">
        <div className="flex whitespace-nowrap gap-12 font-mono text-xs uppercase tracking-widest font-black text-white/20">
          <div className="flex animate-[marquee_20s_linear_infinite] gap-12 shrink-0">
            <span>• LEAD GENERATION •</span>
            <span>• SEO STRATEGY •</span>
            <span>• GOOGLE ADVERTISING •</span>
            <span>• SOCIAL MEDIA INFLUENCE •</span>
            <span>• BRANDING BLUEPRINTS •</span>
            <span>• APP DEVELOPMENT •</span>
          </div>
          <div className="flex animate-[marquee_20s_linear_infinite] gap-12 shrink-0">
            <span>• LEAD GENERATION •</span>
            <span>• SEO STRATEGY •</span>
            <span>• GOOGLE ADVERTISING •</span>
            <span>• SOCIAL MEDIA INFLUENCE •</span>
            <span>• BRANDING BLUEPRINTS •</span>
            <span>• APP DEVELOPMENT •</span>
          </div>
        </div>
      </div>
    </section>
  );
}
