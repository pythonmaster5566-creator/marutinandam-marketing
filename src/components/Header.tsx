import React, { useState, useEffect } from "react";
import { Search, Menu, X, Globe, Sun, Moon, Volume2, VolumeX, Sparkles, ChevronRight } from "lucide-react";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  lang: string;
  onChangeLang: (lang: string) => void;
  onOpenSearch: () => void;
  onOpenConsultation: () => void;
  onOpenLegal: (page: string) => void;
}

export default function Header({
  onNavigate,
  activeSection,
  isDarkMode,
  onToggleTheme,
  lang,
  onChangeLang,
  onOpenSearch,
  onOpenConsultation,
  onOpenLegal,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize and handle ambient audio
  useEffect(() => {
    // Create soft, cinematic space ambient audio synthesized or from copyright-free source
    const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav");
    audio.loop = true;
    audio.volume = 0.15;
    setAudioElement(audio);

    return () => {
      audio.pause();
    };
  }, []);

  const handleToggleAudio = () => {
    if (!audioElement) return;
    if (isAudioPlaying) {
      audioElement.pause();
    } else {
      audioElement.play().catch(() => {});
    }
    setIsAudioPlaying(!isAudioPlaying);
  };

  const navLinks = [
    { id: "hero", label: lang === "hi" ? "होम" : lang === "es" ? "Inicio" : "Home" },
    { id: "services", label: lang === "hi" ? "सेवाएं" : lang === "es" ? "Servicios" : "Services" },
    { id: "portfolio", label: lang === "hi" ? "पोर्टफोलियो" : lang === "es" ? "Portafolio" : "Portfolio" },
    { id: "case-studies", label: lang === "hi" ? "केस स्टडीज" : lang === "es" ? "Casos" : "Case Studies" },
    { id: "calculator", label: lang === "hi" ? "ROI कैलकुलेटर" : lang === "es" ? "Calculadora" : "ROI Calculator" },
    { id: "pricing", label: lang === "hi" ? "योजनाएं" : lang === "es" ? "Precios" : "Pricing" },
    { id: "blog", label: lang === "hi" ? "ब्लॉग" : lang === "es" ? "Blog" : "Blog" },
    { id: "faq", label: lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : lang === "es" ? "FAQ" : "FAQ" },
    { id: "contact", label: lang === "hi" ? "संपर्क" : lang === "es" ? "Contacto" : "Contact" },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#050505]/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleLinkClick("hero")}
            >
              <div className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] shadow-[0_0_15px_rgba(0,224,255,0.4)] group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-white animate-pulse" />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] blur-sm opacity-50 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div>
                <span className="text-xl font-display font-black tracking-widest text-white block">
                  MARUTI <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]">NANDAN</span>
                </span>
                <span className="text-[9px] text-white/50 tracking-widest block uppercase font-mono -mt-1">
                  Beyond Limits
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3 py-2 rounded-md text-xs font-semibold tracking-wider uppercase font-mono transition-all duration-300 ${
                    activeSection === link.id
                      ? "text-[#00E0FF] bg-white/5 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)] border border-[#00E0FF]/20"
                      : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Utility Controls */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Audio Ambient Toggle */}
              <button
                onClick={handleToggleAudio}
                title="Cinematic Ambient Music"
                className="p-2 rounded-lg border border-white/10 hover:border-[#00E0FF]/40 text-white/70 hover:text-[#00E0FF] transition-all duration-300 bg-white/5"
              >
                {isAudioPlaying ? (
                  <Volume2 className="w-4 h-4 animate-bounce" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              {/* Theme Toggle */}
              <button
                onClick={onToggleTheme}
                title="Toggle UI Lighting"
                className="p-2 rounded-lg border border-white/10 hover:border-[#00E0FF]/40 text-white/70 hover:text-[#00E0FF] transition-all duration-300 bg-white/5"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Language Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-white/10 hover:border-[#00E0FF]/40 text-xs font-mono text-white/70 hover:text-[#00E0FF] bg-white/5 transition-all duration-300"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="uppercase">{lang}</span>
                </button>
                {isLangDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-32 rounded-lg bg-[#050505]/95 border border-white/15 shadow-2xl z-50 py-1 overflow-hidden backdrop-blur-lg">
                    {[
                      { code: "en", name: "English" },
                      { code: "hi", name: "हिन्दी" },
                      { code: "es", name: "Español" },
                    ].map((item) => (
                      <button
                        key={item.code}
                        onClick={() => {
                          onChangeLang(item.code);
                          setIsLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-mono hover:bg-gradient-to-r hover:from-[#00E0FF]/10 hover:to-[#BF00FF]/10 hover:text-[#00E0FF] transition-all ${
                          lang === item.code ? "text-[#00E0FF] bg-white/5" : "text-white/70"
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Toggle */}
              <button
                onClick={onOpenSearch}
                className="p-2 rounded-lg border border-white/10 hover:border-[#00E0FF]/40 text-white/70 hover:text-[#00E0FF] transition-all duration-300 bg-white/5"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* CTA Booking Button */}
              <button
                onClick={onOpenConsultation}
                className="relative px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider font-mono text-black overflow-hidden group shadow-[0_0_15px_rgba(0,224,255,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(191,0,255,0.5)]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] group-hover:scale-105 transition-transform duration-300"></span>
                <span className="relative flex items-center gap-1">
                  Consultation <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>

            {/* Mobile Actions Menu Trigger */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={onToggleTheme}
                className="p-2 rounded-lg border border-white/10 text-white/70 bg-white/5"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg border border-white/10 text-white bg-white/5 hover:text-[#00E0FF] transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 py-5 px-4 space-y-3 shadow-2xl z-40 max-h-[85vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`py-3 px-4 rounded-lg text-xs font-bold font-mono tracking-wider uppercase text-left transition-all ${
                    activeSection === link.id
                      ? "text-[#00E0FF] bg-white/10 border border-[#00E0FF]/20 shadow-md"
                      : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="h-[1px] bg-white/10 my-3"></div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex gap-2">
                {/* Language Selectors */}
                {["en", "hi", "es"].map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => onChangeLang(langCode)}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono uppercase ${
                      lang === langCode
                        ? "text-[#00E0FF] border-[#00E0FF]/30 bg-white/5"
                        : "text-white/50 border-white/10 bg-transparent"
                    }`}
                  >
                    {langCode === "en" ? "EN" : langCode === "hi" ? "HI" : "ES"}
                  </button>
                ))}
              </div>

              <button
                onClick={onOpenSearch}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-white/70 bg-white/5 hover:text-[#00E0FF] hover:border-[#00E0FF]/40"
              >
                <Search className="w-3.5 h-3.5" /> Search
              </button>
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] text-black text-xs font-black tracking-widest font-mono uppercase shadow-lg text-center block"
            >
              Request Free Consultation
            </button>
          </div>
        )}
      </header>
    </>
  );
}
