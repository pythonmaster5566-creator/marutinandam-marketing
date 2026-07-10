import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import CaseStudiesSection from "./components/CaseStudiesSection";
import RoiCalculator from "./components/RoiCalculator";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";
import {
  CookieConsent,
  BlogReaderModal,
  CareersModal,
  PrivacyTermsModal,
} from "./components/LegalCareersModals";
import { BLOG_POSTS, FAQS, SERVICES } from "./data";
import { BlogPost, FaqItem } from "./types";
import { Search, X, Mic, Volume2, Sparkles, ChevronDown, CheckCircle, HelpCircle } from "lucide-react";

export default function App() {
  // Navigation State
  const [activeSection, setActiveSection] = useState("hero");

  // Custom UI and language triggers
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [lang, setLang] = useState("en");

  // Booking integrations
  const [selectedServicePreset, setSelectedServicePreset] = useState("");

  // Modals & Overlay triggers
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCareersOpen, setIsCareersOpen] = useState(false);
  const [legalPage, setLegalPage] = useState<string | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // Voice Search states
  const [isListening, setIsListening] = useState(false);

  // Accordion active index
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  // Navigation controller with scroll trigger
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Pre-fill scheduler with specific Service
  const handleSelectServicePreset = (serviceName: string) => {
    setSelectedServicePreset(serviceName);
    handleNavigate("contact");
  };

  // Pre-fill scheduler with Pricing Plan
  const handleSelectPlanPreset = (planName: string) => {
    setSelectedServicePreset(`Premium campaign - ${planName} Plan`);
    handleNavigate("contact");
  };

  // Simulated Voice Search
  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Web Speech API is not fully supported in this iframe. Activating typing fallback.");
      return;
    }

    setIsListening(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "es" ? "es-ES" : "en-US";
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setSearchQuery(text);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Filter content based on Search
  const searchResults = searchQuery
    ? {
        services: SERVICES.filter(
          (s) =>
            s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.description.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        blogs: BLOG_POSTS.filter(
          (b) =>
            b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        faqs: FAQS.filter(
          (f) =>
            f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            f.answer.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      }
    : null;

  return (
    <div className={`min-h-screen text-white font-sans selection:bg-[#00E0FF]/30 selection:text-[#00E0FF] ${isDarkMode ? "bg-[#050505]" : "bg-[#09090b]"}`}>
      {/* Background Aurora overlay */}
      <div className="fixed top-0 left-0 w-full h-[5px] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] z-50"></div>

      {/* Primary Navigation Header */}
      <Header
        onNavigate={handleNavigate}
        activeSection={activeSection}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        lang={lang}
        onChangeLang={setLang}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => handleNavigate("contact")}
        onOpenLegal={setLegalPage}
      />

      {/* Main Structural Viewport */}
      <main className="relative">
        {/* Hero Section */}
        <Hero
          onOpenConsultation={() => handleNavigate("contact")}
          onExploreServices={() => handleNavigate("services")}
          lang={lang}
        />

        {/* Agency Briefing (About segment) */}
        <section id="about" className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden px-4">
          <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#00E0FF]/5 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Visual HUD graphic */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm aspect-video rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:12px_12px]"></div>
                <div className="flex flex-col justify-between h-full">
                  <div className="flex justify-between text-[10px] font-mono text-[#00E0FF]">
                    <span>AGENCY AUDIT LEDGER</span>
                    <span>100% ONLINE</span>
                  </div>
                  <div className="space-y-2 py-4">
                    <span className="text-4xl font-black text-white tracking-tight block">99.4%</span>
                    <span className="text-xs font-mono text-white/50 block uppercase tracking-wider">Client Retention SLA</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[99.4%] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content copy */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
                <Sparkles className="w-3.5 h-3.5 text-[#00E0FF]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
                  {lang === "hi" ? "हमारे बारे में" : lang === "es" ? "Sobre Nosotros" : "Strategic Core"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
                {lang === "hi" ? "विपणन से परे: हम आपके व्यवसाय को बढ़ावा देते हैं" : lang === "es" ? "Crecimiento Exponencial Basado en Datos" : "We Engineer Market Domination"}
              </h2>
              <p className="text-sm text-white/70 leading-relaxed font-light">
                {lang === "hi"
                  ? "मारुति नंदन एक पुरस्कार विजेता एजेंसी है जो दृश्य लालित्य को तकनीकी प्रदर्शन के साथ जोड़ती है। हम आपके विकास लक्ष्यों को मापने योग्य राजस्व प्रवाह में बदलते हैं।"
                  : lang === "es"
                  ? "En Maruti Nandan combinamos la sofisticación visual con el análisis algorítmico. Automatizamos sus embudos de ventas y multiplicamos la conversión orgánica."
                  : "We are an engineering-driven digital marketing powerhouse. By fusing high-end custom software development with algorithmic SEO entity mapping, Performance Max paid campaign management, and corporate visual identities, we elevate brands beyond competitive limits."}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                  <span className="text-xl font-bold text-[#00E0FF] block">$42M+</span>
                  <span className="text-[10px] font-mono text-white/50 block uppercase mt-0.5">Ad spend managed</span>
                </div>
                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                  <span className="text-xl font-bold text-[#BF00FF] block">340%</span>
                  <span className="text-[10px] font-mono text-white/50 block uppercase mt-0.5">Average traffic lift</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <ServicesSection onSelectService={handleSelectServicePreset} lang={lang} />

        {/* Portfolio Showcase */}
        <PortfolioSection lang={lang} />

        {/* Case Studies */}
        <CaseStudiesSection lang={lang} />

        {/* ROI / Marketing Cost Calculator */}
        <RoiCalculator onOpenConsultation={() => handleNavigate("contact")} lang={lang} />

        {/* Testimonials */}
        <TestimonialsSection lang={lang} />

        {/* Pricing Segment */}
        <PricingSection onSelectPlan={handleSelectPlanPreset} lang={lang} />

        {/* Blog Segment */}
        <section id="blog" className="py-24 bg-[#050505] border-t border-white/5 relative px-4 text-left">
          <div className="max-w-7xl mx-auto space-y-12">
            {/* Header */}
            <div className="space-y-4 max-w-2xl mx-auto text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <Volume2 className="w-3.5 h-3.5 text-[#00E0FF] animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
                  {lang === "hi" ? "नवीनतम अंतर्दृष्टि" : lang === "es" ? "Nuestras Publicaciones" : "Intel Briefings"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight text-center">
                {lang === "hi" ? "मार्केटिंग इंटेलिजेंस ब्लॉग" : lang === "es" ? "Blog de Inteligencia de Marca" : "Brand Intelligence Ledger"}
              </h2>
              <p className="text-sm text-white/60 text-center">
                {lang === "hi" ? "डिजिटल क्रांति, एसईओ एल्गोरिदम और विज्ञापन प्रणालियों पर विशेषज्ञ विश्लेषण प्राप्त करें।" : lang === "es" ? "Consiga análisis técnicos sobre indexación SEO, algoritmos de conversión y embudos de automatización." : "Stay calibrated with algorithmic SEO entity mapping trends, conversion heuristics, and paid ad optimizations."}
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {BLOG_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent overflow-hidden hover:border-[#00E0FF]/30 transition-all duration-500 group cursor-pointer flex flex-col justify-between"
                  onClick={() => setSelectedBlog(post)}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img src={post.image} alt={post.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[10px] font-mono bg-[#00E0FF]/10 text-[#00E0FF] px-2.5 py-0.5 rounded-full border border-[#00E0FF]/20">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <span className="text-[9px] font-mono text-white/40 block">
                      {post.date} • {post.readTime}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#00E0FF] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed font-light line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive FAQ Accordion */}
        <section id="faq" className="py-24 bg-[#050505] border-t border-white/5 relative px-4 text-left">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Header */}
            <div className="space-y-4 text-center max-w-xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
                <HelpCircle className="w-3.5 h-3.5 text-[#00E0FF]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
                  {lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : lang === "es" ? "Preguntas Frecuentes" : "Technical Audit FAQ"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                Frequently Answered Queries
              </h2>
              <p className="text-sm text-white/60">
                Explore clarifications regarding campaign scaling SLA setups, CRM databases, and organic crawl schedules.
              </p>
            </div>

            {/* Accordion Container */}
            <div className="space-y-4 max-w-3xl mx-auto">
              {FAQS.map((faq) => {
                const isActive = activeFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.01] hover:border-[#00E0FF]/20 overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setActiveFaq(isActive ? null : faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                    >
                      <span className="text-xs sm:text-sm font-bold text-white tracking-wide pr-4">
                        {faq.question}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-[#00E0FF] shrink-0 transition-transform duration-300 ${isActive ? "rotate-180" : ""}`} />
                    </button>
                    {isActive && (
                      <div className="px-6 pb-6 pt-1 text-xs text-white/70 font-light leading-relaxed border-t border-white/5 bg-white/[0.005] animate-in fade-in duration-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact form & Scheduler */}
        <ContactSection selectedServicePreset={selectedServicePreset} lang={lang} />
      </main>

      {/* Primary Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={setLegalPage}
        onOpenCareers={() => setIsCareersOpen(true)}
        lang={lang}
      />

      {/* Floating AI Chatbot Capsule */}
      <Chatbot />

      {/* Cookie consent banner */}
      <CookieConsent />

      {/* ==========================================
          5. SEARCH OVERLAY POPUP
          ========================================== */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/95 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-[#050505] p-6 sm:p-8 text-left shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Header strip */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]"></div>

            {/* Close */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-mono text-[#00E0FF] uppercase font-black">
                Interactive Site Search Engine
              </span>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="p-1 rounded-lg border border-white/10 text-white/50 hover:text-white hover:bg-white/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Input & Voice */}
            <div className="flex gap-2 relative">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type keywords (SEO, Ads, ROI)..."
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-12 py-4 text-sm text-white placeholder-white/30 focus:border-[#00E0FF] focus:outline-none"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />

              {/* Voice search mic button */}
              <button
                onClick={handleVoiceSearch}
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-lg border text-white/50 hover:text-[#00E0FF] transition-colors ${
                  isListening ? "bg-[#00E0FF]/20 border-[#00E0FF] text-[#00E0FF]" : "border-white/10 bg-black/50"
                }`}
                title="Voice Search"
              >
                <Mic className={`w-4 h-4 ${isListening ? "animate-pulse" : ""}`} />
              </button>
            </div>

            {/* Results display */}
            <div className="mt-8 space-y-6">
              {searchResults ? (
                <div className="space-y-6">
                  {/* Matching Services */}
                  {searchResults.services.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block border-b border-white/5 pb-1">
                        Specialties found ({searchResults.services.length})
                      </span>
                      <div className="space-y-2">
                        {searchResults.services.map((s) => (
                          <div
                            key={s.id}
                            onClick={() => {
                              setIsSearchOpen(false);
                              handleNavigate("services");
                            }}
                            className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] hover:border-[#00E0FF]/20 cursor-pointer text-left"
                          >
                            <h4 className="text-xs font-bold text-white">{s.title}</h4>
                            <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1">{s.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching Blogs */}
                  {searchResults.blogs.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block border-b border-white/5 pb-1">
                        Blogs found ({searchResults.blogs.length})
                      </span>
                      <div className="space-y-2">
                        {searchResults.blogs.map((b) => (
                          <div
                            key={b.id}
                            onClick={() => {
                              setIsSearchOpen(false);
                              setSelectedBlog(b);
                            }}
                            className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] hover:border-[#00E0FF]/20 cursor-pointer text-left"
                          >
                            <h4 className="text-xs font-bold text-white">{b.title}</h4>
                            <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1">{b.excerpt}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching FAQs */}
                  {searchResults.faqs.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block border-b border-white/5 pb-1">
                        FAQs found ({searchResults.faqs.length})
                      </span>
                      <div className="space-y-2">
                        {searchResults.faqs.map((f) => (
                          <div
                            key={f.id}
                            onClick={() => {
                              setIsSearchOpen(false);
                              setActiveFaq(f.id);
                              handleNavigate("faq");
                            }}
                            className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] hover:border-[#00E0FF]/20 cursor-pointer text-left"
                          >
                            <h4 className="text-xs font-bold text-white">{f.question}</h4>
                            <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1">{f.answer}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.services.length === 0 &&
                    searchResults.blogs.length === 0 &&
                    searchResults.faqs.length === 0 && (
                      <div className="text-center py-8 text-xs text-white/40">
                        No matches index for "{searchQuery}". Try "SEO" or "ROI".
                      </div>
                    )}
                </div>
              ) : (
                <div className="text-center py-12 text-xs text-white/30 space-y-3 font-mono">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                    <Sparkles className="w-4.5 h-4.5 text-[#00E0FF]" />
                  </div>
                  <p className="uppercase tracking-widest">Awaiting search index terms...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Blog editorial reader Modal */}
      <BlogReaderModal post={selectedBlog} onClose={() => setSelectedBlog(null)} />

      {/* Careers recruiting Modal */}
      <CareersModal isOpen={isCareersOpen} onClose={() => setIsCareersOpen(false)} />

      {/* Legal documents Modal */}
      <PrivacyTermsModal page={legalPage} onClose={() => setLegalPage(null)} />
    </div>
  );
}
