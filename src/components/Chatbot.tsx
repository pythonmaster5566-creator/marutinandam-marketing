import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, Bot, ArrowRight } from "lucide-react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([
    {
      role: "assistant",
      content: "Hello! I am the MARUTI NANDAN AI Specialist. 🚀 We drive brands beyond limits using AI-enhanced SEO, Paid Ad optimization, and custom React applications. Ask me anything about our strategies or pricing structures!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Assemble request history (excluding the first welcome message for clean context)
      const historyToSend = messages.slice(1).map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyToSend,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to reach AI assistant core.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Apologies, the AI connection encountered a transient glitch. However, Maruti Nandan is fully prepared to drive your brand! Reach our directors directly at contact@marutinandan.agency.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const quickPrompts = [
    "What are your SEO services?",
    "Show me the pricing plans",
    "What results did you get for Solis Energy?",
    "How can I book a free consultation?",
  ];

  return (
    <div id="ai-chatbot-system" className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Trigger floating button with pulsating neon ring */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,224,255,0.4)] hover:shadow-[0_0_30px_rgba(191,0,255,0.6)] hover:scale-105 transition-all duration-300 group"
          title="Chat with Maruti Nandan AI"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] blur-md opacity-60 animate-pulse"></div>
          <Sparkles className="w-6 h-6 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
          {/* Animated notification dot */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-black flex items-center justify-center text-[8px] font-bold">
            1
          </span>
        </button>
      )}

      {/* Expanded Terminal Panel */}
      {isOpen && (
        <div className="relative w-[340px] sm:w-[380px] h-[500px] rounded-2xl border border-white/15 bg-[#050505]/95 shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Glowing top line */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#00E0FF] to-[#BF00FF]"></div>

          {/* Panel Header */}
          <div className="p-4 border-b border-white/10 bg-white/[0.02] flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] flex items-center justify-center">
                <Bot className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">BRAND CHATBOT CORE</span>
                <span className="text-[9px] font-mono text-[#00E0FF] uppercase tracking-wider block">
                  ● AGENT INFERENCE ONLINE
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages Panel */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => {
              const isAi = msg.role === "assistant";
              return (
                <div
                  key={index}
                  className={`flex ${isAi ? "justify-start" : "justify-end"} items-start gap-2.5`}
                >
                  {isAi && (
                    <div className="w-7 h-7 rounded-md bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5 text-[#00E0FF]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs font-light leading-relaxed ${
                      isAi
                        ? "bg-white/5 border border-white/5 text-white/90 rounded-tl-none"
                        : "bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] text-white rounded-tr-none shadow-[0_0_15px_rgba(0,224,255,0.15)]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex justify-start items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5 text-[#00E0FF]" />
                </div>
                <div className="bg-white/5 border border-white/5 text-white/50 rounded-2xl rounded-tl-none px-3.5 py-2.5 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#00E0FF] rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-[#00E0FF] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-[#00E0FF] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Shortcut Prompts lists */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 border-t border-transparent space-y-1.5">
              <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block text-left">
                Suggested briefings
              </span>
              <div className="flex flex-wrap gap-1.5 justify-start">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickQuestion(p)}
                    className="px-2.5 py-1 rounded-full border border-white/10 text-[10px] text-white/60 hover:text-[#00E0FF] hover:border-[#00E0FF]/30 bg-white/5 text-left transition-colors whitespace-nowrap overflow-hidden max-w-full text-ellipsis"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* User inputs forms */}
          <div className="p-3.5 border-t border-white/10 bg-white/[0.01]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Inquire about branding, SEO audits..."
                className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:border-[#00E0FF] transition-colors focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 rounded-xl bg-gradient-to-tr from-[#00E0FF] to-[#BF00FF] text-black hover:shadow-[0_0_15px_rgba(0,224,255,0.4)] transition-all flex items-center justify-center shrink-0 disabled:opacity-40 disabled:hover:shadow-none"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
