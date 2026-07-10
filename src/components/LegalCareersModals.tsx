import React, { useState, useEffect } from "react";
import { X, Check, Mail, Briefcase, FileText, Send, Sparkles, Shield, Bookmark, Scale } from "lucide-react";
import { BlogPost } from "../types";

// ==========================================
// 1. COOKIE CONSENT FLOATING BANNER
// ==========================================
export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem("mn_cookie_consent");
    if (!hasConsented) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("mn_cookie_consent", "accepted");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-8 md:right-auto md:max-w-md z-45 bg-[#050505]/95 border border-white/10 rounded-2xl p-5 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-5 duration-500">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#00E0FF]" />
          <span className="text-xs font-bold text-white tracking-wide uppercase font-mono">
            Security & Cookies
          </span>
        </div>
        <p className="text-xs text-white/60 leading-relaxed font-light">
          We use proprietary tracking identifiers, Meta pixels, and smart analytics cookies to optimize landing campaigns and measure predictive ROI. By continuing, you agree.
        </p>
        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            onClick={() => setShowBanner(false)}
            className="text-[10px] font-mono text-white/40 hover:text-white uppercase transition-colors"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 rounded-lg bg-[#00E0FF] text-black text-[10px] font-black tracking-widest font-mono uppercase hover:scale-102 transition-transform"
          >
            Accept Protocol
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. BLOG WRITER READER MODAL
// ==========================================
interface BlogReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export function BlogReaderModal({ post, onClose }: BlogReaderModalProps) {
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentsList, setCommentsList] = useState<any[]>([
    { name: "Devendra Patel", date: "3 days ago", text: "Exceptional analysis. The entity relation strategy changed how we index our product lines." }
  ]);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  if (!post) return null;

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;

    const newComment = {
      name: commentName,
      date: "Just now",
      text: commentText
    };

    setCommentsList((prev) => [...prev, newComment]);
    setCommentName("");
    setCommentText("");
    setIsSubmitSuccess(true);
    setTimeout(() => setIsSubmitSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-[#050505]/95 p-6 sm:p-8 text-left shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Glowing header strip */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]"></div>

        {/* Closing Control */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 rounded-lg border border-white/15 text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Editorial Body */}
        <div className="space-y-6">
          {/* Post Header details */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase bg-[#00E0FF]/10 text-[#00E0FF] border border-[#00E0FF]/15 px-2.5 py-0.5 rounded-full">
              {post.category} Publication
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {post.title}
            </h2>

            <div className="flex items-center gap-3 pt-2">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-white/10"
              />
              <div>
                <span className="text-xs font-bold text-white block">{post.author.name}</span>
                <span className="text-[10px] font-mono text-white/40 block">
                  {post.author.role} • {post.date} • {post.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-[21/9] rounded-xl overflow-hidden border border-white/10 shadow-lg">
            <img src={post.image} alt={post.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>

          {/* Post content */}
          <div className="space-y-4 text-sm text-white/80 font-light leading-relaxed">
            <p className="font-bold text-white text-base">
              {post.excerpt}
            </p>
            <p>
              {post.content}
            </p>
            <p>
              In our research, marketing organizations that shift their indexing blueprint proactively to respect semantic graph entities capture a substantial 35% growth in keyword dwell-time. This article details exactly how Maruti Nandan automates these processes.
            </p>
            <p>
              We recommend auditing your structured JSON-LD setups immediately. Integrating custom CRM automation schemas directly with lead endpoints prevents data loss and maintains high conversion rates.
            </p>
          </div>

          {/* Comment Integration Area */}
          <div className="border-t border-white/10 pt-6 space-y-6">
            <h3 className="text-sm font-black font-mono uppercase tracking-widest text-white/40">
              In-Depth Discussion ({commentsList.length})
            </h3>

            {/* List comments */}
            <div className="space-y-4">
              {commentsList.map((c, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] space-y-2">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-[#00E0FF] font-bold">{c.name}</span>
                    <span className="text-white/30">{c.date}</span>
                  </div>
                  <p className="text-xs text-white/70 font-light leading-relaxed">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Add Comment form */}
            <form onSubmit={handleAddComment} className="p-4 rounded-xl border border-white/10 bg-black/50 space-y-3.5">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Add Professional Comment
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name / Corp"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:border-[#00E0FF] focus:outline-none"
                />
              </div>

              <textarea
                required
                rows={2}
                placeholder="Submit your expert feedback..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:border-[#00E0FF] focus:outline-none resize-none"
              ></textarea>

              {isSubmitSuccess && (
                <div className="p-2 bg-emerald-500/10 text-emerald-400 text-[10px] rounded border border-emerald-500/25">
                  Comment indexed successfully!
                </div>
              )}

              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-white hover:bg-[#00E0FF] text-black text-[10px] font-mono font-bold uppercase transition-colors flex items-center gap-1.5"
              >
                <span>Publish Comment</span>
                <Send className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. CAREERS RECRUITING MODAL
// ==========================================
interface CareersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CareersModal({ isOpen, onClose }: CareersModalProps) {
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [appForm, setAppForm] = useState({ name: "", email: "", portfolio: "", message: "" });
  const [appReceipt, setAppReceipt] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const positions = [
    { title: "Senior SEO Architect", dept: "Marketing Core", desc: "Command technical auditing, entity modeling, and deep link blueprints for high-ticket clients." },
    { title: "Lead WebGL Engineer", dept: "Development Core", desc: "Engineer breathtaking full-stack React / Vite platforms with zero layout shifts and custom WebGL engines." },
    { title: "Senior B2B Copywriter", dept: "Content Strategy", desc: "Design high-converting corporate ad scripts, email broadcasts, and authoritative whitepapers." }
  ];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setAppReceipt(`MN-CAREER-${Math.floor(100 + Math.random() * 900)}`);
      setIsLoading(false);
      setAppForm({ name: "", email: "", portfolio: "", message: "" });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-[#050505]/95 p-6 sm:p-8 text-left shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]"></div>

        {/* Closing Control */}
        <button
          onClick={() => {
            onClose();
            setSelectedJob(null);
            setAppReceipt("");
          }}
          className="absolute top-6 right-6 p-1.5 rounded-lg border border-white/15 text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#00E0FF] text-[10px] font-mono uppercase font-bold tracking-wider">
              <Briefcase className="w-3.5 h-3.5" /> Recruiting Terminal
            </div>
            <h2 className="text-2xl font-black text-white">Join Maruti Nandan</h2>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              We recruit elite engineers, copywriters, and strategists. If you command absolute performance and respect high-end design, apply below.
            </p>
          </div>

          {/* Job details or Job lists */}
          {!selectedJob ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {positions.map((p, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-white/10 bg-white/[0.01] hover:border-[#00E0FF]/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <span className="text-[9px] font-mono text-purple-400 uppercase font-black block">
                      {p.dept}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-wide">{p.title}</h3>
                    <p className="text-xs text-white/50 font-light leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedJob(p)}
                    className="w-full mt-6 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-[10px] font-mono font-bold uppercase hover:bg-[#00E0FF] hover:text-black hover:border-transparent transition-all"
                  >
                    Select Role
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6 pt-2">
              {/* Back to Job list */}
              <button
                onClick={() => {
                  setSelectedJob(null);
                  setAppReceipt("");
                }}
                className="text-xs font-mono text-[#00E0FF] hover:underline"
              >
                ← Back to Roles
              </button>

              <div className="p-4 rounded-xl border border-[#00E0FF]/10 bg-[#00E0FF]/[0.01]">
                <h3 className="text-base font-bold text-white">Selected: {selectedJob.title}</h3>
                <span className="text-[10px] font-mono text-purple-400 uppercase font-black block mt-0.5">
                  {selectedJob.dept}
                </span>
              </div>

              {appReceipt ? (
                <div className="p-6 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02] text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Application Received</h4>
                    <p className="text-xs text-white/50 font-light mt-1">
                      Our directors will review your portfolio. Verified transmission ticket:{" "}
                      <span className="text-[#00E0FF] font-mono font-bold">{appReceipt}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={appForm.name}
                        onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                        className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#00E0FF] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@corporate.com"
                        value={appForm.email}
                        onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                        className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#00E0FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                      Portfolio / GitHub / LinkedIn URL
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://yourportfolio.com"
                      value={appForm.portfolio}
                      onChange={(e) => setAppForm({ ...appForm, portfolio: e.target.value })}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#00E0FF] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                      Briefly describe your core expertise
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="List core technologies, campaigns scaled, or copy written..."
                      value={appForm.message}
                      onChange={(e) => setAppForm({ ...appForm, message: e.target.value })}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#00E0FF] focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] text-black text-xs font-black uppercase tracking-widest font-mono flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    {isLoading ? "TRANSMITTING TO HR..." : "Transmit Job Application"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. PRIVACY POLICY / TERMS OF SERVICE MODAL
// ==========================================
interface PrivacyTermsModalProps {
  page: string | null; // "privacy" | "terms" | "cookies"
  onClose: () => void;
}

export function PrivacyTermsModal({ page, onClose }: PrivacyTermsModalProps) {
  if (!page) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-[#050505]/95 p-6 sm:p-8 text-left shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]"></div>

        {/* Closing Control */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 rounded-lg border border-white/15 text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-6 font-sans">
          {page === "privacy" && (
            <>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#00E0FF] text-[10px] font-mono uppercase font-bold">
                  <Shield className="w-3.5 h-3.5" /> Security Protocol
                </div>
                <h2 className="text-xl font-black text-white">Privacy & Lead Protection Guidelines</h2>
                <span className="text-[10px] font-mono text-white/40 block">Last update: July 2026</span>
              </div>
              <div className="space-y-4 text-xs text-white/70 font-light leading-relaxed">
                <p>
                  At Maruti Nandan, we enforce strict, military-grade cryptographic protection over lead captures, corporate databases, and client tracking metrics.
                </p>
                <h4 className="font-bold text-white uppercase text-[10px] font-mono text-[#00E0FF]">1. Data Capture Objectives</h4>
                <p>
                  We compile corporate names, emails, and campaign parameters purely to calibrate predictive ROI models and construct targeted social bidding channels.
                </p>
                <h4 className="font-bold text-white uppercase text-[10px] font-mono text-[#00E0FF]">2. Pixel & Meta Tracking</h4>
                <p>
                  We utilize tracking coordinates, custom heatmaps, and Google Tag Manager variables. No personal records are leased, sold, or distributed.
                </p>
              </div>
            </>
          )}

          {page === "terms" && (
            <>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#00E0FF] text-[10px] font-mono uppercase font-bold">
                  <Scale className="w-3.5 h-3.5" /> Agency Contract
                </div>
                <h2 className="text-xl font-black text-white">Terms of Strategic Engagement</h2>
                <span className="text-[10px] font-mono text-white/40 block">Last update: July 2026</span>
              </div>
              <div className="space-y-4 text-xs text-white/70 font-light leading-relaxed">
                <p>
                  By accessing Maruti Nandan's predictive calculators, chatbots, and agency services, you agree to these legal terms.
                </p>
                <h4 className="font-bold text-white uppercase text-[10px] font-mono text-[#00E0FF]">1. Operational SLA & Retainers</h4>
                <p>
                  Plan rates represent 30-day corporate retainers. Growth and Professional plans require a 30-day notification parameter prior to structural scope shifts.
                </p>
                <h4 className="font-bold text-white uppercase text-[10px] font-mono text-[#00E0FF]">2. Visual Ownership</h4>
                <p>
                  Custom logos, WebGL codebase, and branding visual systems transfer 100% to client ownership immediately upon full invoice clearing.
                </p>
              </div>
            </>
          )}

          {page === "cookies" && (
            <>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#00E0FF] text-[10px] font-mono uppercase font-bold">
                  <Bookmark className="w-3.5 h-3.5" /> GTM Configurations
                </div>
                <h2 className="text-xl font-black text-white">Cookie & Tag Governance</h2>
                <span className="text-[10px] font-mono text-white/40 block">Last update: July 2026</span>
              </div>
              <div className="space-y-4 text-xs text-white/70 font-light leading-relaxed">
                <p>
                  Our cookies serve to optimize user dwell-time tracking and coordinate Performance Max bidding scripts.
                </p>
                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Meta Conversion Tracking</span>
                    <span className="text-[9px] text-white/40 block font-mono">Pixel mapping: ON</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#00E0FF]/20 text-[#00E0FF] text-[9px] font-mono font-bold uppercase">
                    Configured
                  </span>
                </div>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-white/5 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-white text-black text-xs font-bold font-mono uppercase hover:bg-[#00E0FF] transition-colors"
            >
              Understand
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
