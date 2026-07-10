import React, { useState } from "react";
import { Mail, ArrowRight, Github, Twitter, Linkedin, Sparkles, ShieldCheck } from "lucide-react";

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenLegal: (page: string) => void;
  onOpenCareers: () => void;
  lang: string;
}

export default function Footer({ onNavigate, onOpenLegal, onOpenCareers, lang }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState("");
  const [newsError, setNewsError] = useState("");
  const [newsLoading, setNewsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsSuccess("");
    setNewsError("");
    setNewsLoading(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsEmail }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Subscription failed.");
      }

      setNewsSuccess(data.message);
      setNewsEmail("");
    } catch (err: any) {
      setNewsError(err.message || "Newsletter offline.");
    } finally {
      setNewsLoading(false);
    }
  };

  const menuLinks = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "case-studies", label: "Case Studies" },
    { id: "calculator", label: "ROI Calculator" },
    { id: "pricing", label: "Pricing" },
    { id: "blog", label: "Blog" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-8 px-4 relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute bottom-0 left-1/3 w-[800px] h-[300px] bg-[#00E0FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Top Segment: Brand details and Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-12 border-b border-white/5">
          {/* Brand Bio */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate("hero")}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] flex items-center justify-center shadow-lg">
                <Sparkles className="w-4.5 h-4.5 text-white animate-pulse" />
              </div>
              <div>
                <span className="text-lg font-black tracking-widest text-white block">
                  MARUTI <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]">NANDAN</span>
                </span>
                <span className="text-[8px] text-white/50 tracking-widest block uppercase font-mono -mt-1">
                  Driving Your Brand Beyond Limits
                </span>
              </div>
            </div>
            <p className="text-xs text-white/60 leading-relaxed font-light max-w-sm">
              We are a futuristic, award-winning digital marketing agency. By combining high-end design aesthetics with custom full-stack React architectures and server-side machine learning models, we drive absolute brand domination.
            </p>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-[#00E0FF]">
              Subscribe to Brand Intelligence
            </h4>
            <p className="text-xs text-white/50 font-light max-w-md">
              Receive advanced SEO entity-mapping breakdowns, paid advertising algorithmic changes, and corporate marketing case studies directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md pt-1">
              <input
                type="email"
                required
                placeholder="corporate@company.com"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-white/35 focus:border-[#00E0FF] focus:outline-none"
              />
              <button
                type="submit"
                disabled={newsLoading}
                className="px-6 py-3.5 rounded-xl bg-white text-black hover:bg-[#00E0FF] transition-all text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 shrink-0 disabled:opacity-40"
              >
                {newsLoading ? <span>INDEXING...</span> : (
                  <>
                    <span>Subscribe</span> <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {newsSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-400 font-light max-w-md">
                {newsSuccess}
              </div>
            )}

            {newsError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-400 font-light max-w-md">
                {newsError}
              </div>
            )}
          </div>
        </div>

        {/* Middle Segment: Sitemap navigation and links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left pb-12 border-b border-white/5 text-xs">
          {/* Quick Sitemap */}
          <div className="space-y-4">
            <span className="font-bold font-mono uppercase text-white/40 tracking-wider block">
              Agency Sitemap
            </span>
            <div className="grid grid-cols-1 gap-2.5">
              {menuLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-white/60 hover:text-[#00E0FF] transition-colors text-left font-light"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services Quicklist */}
          <div className="space-y-4">
            <span className="font-bold font-mono uppercase text-white/40 tracking-wider block">
              Core Specialties
            </span>
            <div className="space-y-2.5 text-white/60 font-light">
              <button onClick={() => onNavigate("services")} className="hover:text-[#00E0FF] block text-left">Technical SEO Audits</button>
              <button onClick={() => onNavigate("services")} className="hover:text-[#00E0FF] block text-left">Precision PPC Bidding</button>
              <button onClick={() => onNavigate("services")} className="hover:text-[#00E0FF] block text-left">Social Media Funnels</button>
              <button onClick={() => onNavigate("services")} className="hover:text-[#00E0FF] block text-left">React Web Applications</button>
              <button onClick={() => onNavigate("services")} className="hover:text-[#00E0FF] block text-left">AI Conversational Agents</button>
            </div>
          </div>

          {/* Legal Pages & Recruiting */}
          <div className="space-y-4">
            <span className="font-bold font-mono uppercase text-white/40 tracking-wider block">
              Company & Legal
            </span>
            <div className="space-y-2.5 text-white/60 font-light">
              <button onClick={onOpenCareers} className="hover:text-[#00E0FF] block text-left font-bold flex items-center gap-1.5 text-purple-400">
                Careers Center <span className="text-[9px] bg-purple-500/20 px-1.5 py-0.5 rounded uppercase font-black tracking-widest text-purple-300">Hiring</span>
              </button>
              <button onClick={() => onOpenLegal("privacy")} className="hover:text-[#00E0FF] block text-left">Privacy Policy</button>
              <button onClick={() => onOpenLegal("terms")} className="hover:text-[#00E0FF] block text-left">Terms & Conditions</button>
              <button onClick={() => onOpenLegal("cookies")} className="hover:text-[#00E0FF] block text-left">Cookie Governance</button>
            </div>
          </div>

          {/* Social connections and security check */}
          <div className="space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="font-bold font-mono uppercase text-white/40 tracking-wider block">
                Connect With Core
              </span>
              <div className="flex gap-3">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-lg border border-white/10 text-white/60 hover:text-[#00E0FF] hover:border-[#00E0FF]/30 bg-white/5 transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-lg border border-white/10 text-white/60 hover:text-[#00E0FF] hover:border-[#00E0FF]/30 bg-white/5 transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-lg border border-white/10 text-white/60 hover:text-[#00E0FF] hover:border-[#00E0FF]/30 bg-white/5 transition-all">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01] flex items-center gap-2.5 text-white/50 max-w-xs font-mono text-[9px] uppercase tracking-wider">
              <ShieldCheck className="w-4.5 h-4.5 text-[#00E0FF]" />
              <span>Compliant WCAG 2.2 • GDPR SECURE</span>
            </div>
          </div>
        </div>

        {/* Bottom Segment: copyright & license */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] text-white/40 font-mono border-t border-white/5 pt-8 gap-4 uppercase tracking-widest">
          <span>
            © 2026 MARUTI NANDAN AGENCY. ALL CAMPAIGNS CALIBRATED.
          </span>
          <span>
            SPDX-License-Identifier: Apache-2.0
          </span>
        </div>
      </div>
    </footer>
  );
}
