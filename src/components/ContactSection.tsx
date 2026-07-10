import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Calendar, Clock, Sparkles, CheckCircle, ChevronRight, MessageCircle } from "lucide-react";

interface ContactSectionProps {
  selectedServicePreset: string;
  lang: string;
}

export default function ContactSection({ selectedServicePreset, lang }: ContactSectionProps) {
  // Consultation booking states
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookPhone, setBookPhone] = useState("");
  const [bookService, setBookService] = useState(selectedServicePreset || "Search Engine Optimization");
  const [bookDate, setBookDate] = useState("");
  const [bookTime, setBookTime] = useState("10:00 AM");
  const [bookMessage, setBookMessage] = useState("");
  const [bookingReceipt, setBookingReceipt] = useState<any>(null);
  const [bookingError, setBookingError] = useState("");
  const [isBookingLoading, setIsBookingLoading] = useState(false);

  // General Message contact states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSuccess, setContactSuccess] = useState("");
  const [contactError, setContactError] = useState("");
  const [isContactLoading, setIsContactLoading] = useState(false);

  // Synced state on preset change
  React.useEffect(() => {
    if (selectedServicePreset) {
      setBookService(selectedServicePreset);
    }
  }, [selectedServicePreset]);

  // Handle meeting booking submit
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingReceipt(null);
    setBookingError("");
    setIsBookingLoading(true);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: bookName,
          email: bookEmail,
          phone: bookPhone,
          service: bookService,
          date: bookDate,
          time: bookTime,
          message: bookMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Consultation scheduler offline.");
      }

      setBookingReceipt(data.booking);
      // Reset forms
      setBookName("");
      setBookEmail("");
      setBookPhone("");
      setBookMessage("");
    } catch (err: any) {
      setBookingError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsBookingLoading(false);
    }
  };

  // Handle general contact form submit
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess("");
    setContactError("");
    setIsContactLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          phone: contactPhone,
          subject: contactSubject,
          message: contactMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Message delivery offline.");
      }

      setContactSuccess(data.message);
      setContactName("");
      setContactEmail("");
      setContactPhone("");
      setContactSubject("");
      setContactMessage("");
    } catch (err: any) {
      setContactError(err.message || "Message transmission failed.");
    } finally {
      setIsContactLoading(false);
    }
  };

  const servicesList = [
    "Search Engine Optimization",
    "Precision Google PPC Ads",
    "Social Media Dominance",
    "Next-Gen Web Applications",
    "Luxury Brand Identity",
    "AI-Powered Automation",
  ];

  const timeSlots = ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  return (
    <section id="contact" className="py-24 bg-[#050505] border-t border-white/5 relative px-4">
      {/* Background neon elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-[#00E0FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <Mail className="w-3.5 h-3.5 text-[#00E0FF] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E0FF]">
              {lang === "hi" ? "संपर्क केंद्र" : lang === "es" ? "Centro de Contacto" : "Engagement Terminus"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            {lang === "hi" ? "अपना ब्रांडिंग अभियान शुरू करें" : lang === "es" ? "Inicie su Protocolo de Crecimiento" : "Initiate Campaign Protocols"}
          </h2>
          <p className="text-sm text-white/60">
            {lang === "hi" ? "हमारे रणनीतिकारों के साथ सीधे बैठक तय करें या त्वरित पूछताछ के लिए हमें संदेश भेजें।" : lang === "es" ? "Programe una reunión ejecutiva o envíe una transmisión rápida de su proyecto para análisis inmediato." : "Book an executive strategy session or transmit an immediate briefing. We respond to all corporate requests within 2 hours."}
          </p>
        </div>

        {/* Master split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Left Column: Office details, WhatsApp, and Quick message (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <h3 className="text-xl font-display font-black text-white tracking-wide">
                Direct Communications
              </h3>
              <p className="text-xs text-white/50 leading-relaxed font-light">
                Connect with our senior creative director and execution leads. Direct integrations and messaging bridges are live below.
              </p>
            </div>

            {/* Quick Contact Links */}
            <div className="space-y-4">
              {/* WhatsApp Launch */}
              <a
                href="https://wa.me/919999999999?text=Hello%20Maruti%20Nandan%20I'd%20like%20to%20inquire%20about%20your%20digital%20marketing%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-emerald-500/10 hover:border-emerald-500/30 bg-emerald-500/[0.02] text-white/80 hover:text-white transition-all duration-300 group shadow-md"
              >
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold font-mono block uppercase tracking-wider text-emerald-400">
                    Instant WhatsApp Chat
                  </span>
                  <span className="text-[10px] text-white/40 block mt-0.5">
                    Connect directly to Director (+91 99999 99999)
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:contact@marutinandan.agency"
                className="flex items-center gap-4 p-4 rounded-xl border border-white/5 hover:border-cyan-500/30 bg-white/[0.01] text-white/80 hover:text-white transition-all duration-300 group shadow-md"
              >
                <div className="p-2.5 rounded-lg bg-white/5 text-[#00E0FF] group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold font-mono block uppercase tracking-wider text-white">
                    Corporate Email
                  </span>
                  <span className="text-[10px] text-white/40 block mt-0.5">
                    contact@marutinandan.agency
                  </span>
                </div>
              </a>

              {/* Office HQ Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] text-white/80 shadow-md">
                <div className="p-2.5 rounded-lg bg-white/5 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold font-mono block uppercase tracking-wider text-white">
                    Agency Headquarters
                  </span>
                  <span className="text-[10px] text-white/40 block mt-0.5">
                    Premium Tower B, DLF Cyber City, Gurugram, India
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Contact Form (Standard Message) */}
            <form
              onSubmit={handleContactSubmit}
              className="p-6 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent space-y-4"
            >
              <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-[#00E0FF]">
                Direct Project Briefing
              </h4>

              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#00E0FF] transition-colors focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#00E0FF] transition-colors focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Phone (Optional)"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#00E0FF] transition-colors focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Subject (e.g. Website Rebrand, SEO Audit)"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#00E0FF] transition-colors focus:outline-none"
                />

                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about your project..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#00E0FF] transition-colors focus:outline-none resize-none"
                ></textarea>
              </div>

              {contactSuccess && (
                <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-light leading-relaxed">
                  {contactSuccess}
                </div>
              )}

              {contactError && (
                <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-light leading-relaxed">
                  {contactError}
                </div>
              )}

              <button
                type="submit"
                disabled={isContactLoading}
                className="w-full py-3.5 rounded-xl bg-white text-black text-xs font-black uppercase tracking-wider font-mono flex items-center justify-center gap-2 hover:bg-[#00E0FF] hover:text-black transition-all duration-300 shadow-md"
              >
                {isContactLoading ? (
                  <span>TRANSMITTING...</span>
                ) : (
                  <>
                    <span>Transmit Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Dynamic Scheduler Meeting Booking Panel (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.04] to-transparent shadow-2xl backdrop-blur-sm text-left relative overflow-hidden h-full flex flex-col justify-between">
              {/* Receipt Output if confirmed */}
              {bookingReceipt ? (
                <div className="space-y-6 py-8 flex flex-col justify-center items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg">
                    <CheckCircle className="w-8 h-8 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-black text-white">
                      Consultation Protocol Locked
                    </h3>
                    <p className="text-xs text-white/60 max-w-md">
                      Your high-scale growth blueprint meeting has been dispatched to our strategist core. Check your inbox for confirmation.
                    </p>
                  </div>

                  {/* Receipt Voucher */}
                  <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-black/60 p-5 font-mono text-left space-y-3.5 shadow-xl">
                    <div className="flex justify-between items-center text-[10px] text-white/40 border-b border-white/5 pb-2">
                      <span>VERIFIED TICKET ID</span>
                      <span className="text-[#00E0FF] font-bold">{bookingReceipt.id}</span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-white/40">NAME:</span>
                        <span className="text-white/90 font-bold">{bookingReceipt.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">EMAIL:</span>
                        <span className="text-white/90 font-bold">{bookingReceipt.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">SERVICE:</span>
                        <span className="text-white/90 font-bold text-[#00E0FF]">{bookingReceipt.service}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">DATE:</span>
                        <span className="text-white/90 font-bold">{bookingReceipt.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">TIME SLOT:</span>
                        <span className="text-white/90 font-bold">{bookingReceipt.time}</span>
                      </div>
                    </div>

                    <div className="h-[1px] bg-white/5 my-2"></div>

                    <div className="text-[9px] text-white/30 leading-relaxed uppercase">
                      • SLA: Strategist core is reviewing your brand parameters. Preparing baseline search metrics.
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingReceipt(null)}
                    className="px-6 py-3.5 rounded-xl border border-white/10 text-xs font-mono font-bold text-white uppercase hover:border-[#00E0FF]/30 transition-all"
                  >
                    Schedule Another Session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-display font-black text-white tracking-wide flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-[#00E0FF]" />
                        Executive Calendar Scheduler
                      </h3>
                      <span className="text-[10px] font-mono text-[#00E0FF] font-bold uppercase bg-[#00E0FF]/10 border border-[#00E0FF]/15 px-2 py-0.5 rounded-full">
                        Live Slots
                      </span>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed font-light">
                      Reserve a dedicated virtual consult with our board. Perfect for outlining immediate SEO improvements and paid acquisition multipliers.
                    </p>
                  </div>

                  {/* Form inputs */}
                  <div className="space-y-4">
                    {/* Select Service */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                        Select Growth Service
                      </label>
                      <select
                        value={bookService}
                        onChange={(e) => setBookService(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:border-[#00E0FF] focus:outline-none"
                      >
                        {servicesList.map((srv, index) => (
                          <option key={index} value={srv} className="bg-black text-white">
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date picker */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          required
                          value={bookDate}
                          onChange={(e) => setBookDate(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#00E0FF] focus:outline-none cursor-pointer"
                        />
                      </div>

                      {/* Time slot picker */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                          Preferred Time Slot
                        </label>
                        <select
                          value={bookTime}
                          onChange={(e) => setBookTime(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-[#00E0FF] focus:outline-none cursor-pointer"
                        >
                          {timeSlots.map((slot, index) => (
                            <option key={index} value={slot} className="bg-black text-white">
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Profile detail */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={bookName}
                          onChange={(e) => setBookName(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:border-[#00E0FF] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                          Corporate Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={bookEmail}
                          onChange={(e) => setBookEmail(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:border-[#00E0FF] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Optional phone and messages */}
                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                          Contact Phone (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="+1 (555) 000-0000"
                          value={bookPhone}
                          onChange={(e) => setBookPhone(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:border-[#00E0FF] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                        Brief Project Scope / Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Core objectives or current challenges..."
                        value={bookMessage}
                        onChange={(e) => setBookMessage(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:border-[#00E0FF] focus:outline-none resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {bookingError && (
                    <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-light leading-relaxed">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isBookingLoading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00E0FF] to-[#BF00FF] text-black text-xs font-black uppercase tracking-widest font-mono shadow-lg hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 mt-4"
                  >
                    {isBookingLoading ? (
                      <span>DISPATCHING RESERVATION...</span>
                    ) : (
                      <>
                        <span>Lock In Consult Date</span>
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
