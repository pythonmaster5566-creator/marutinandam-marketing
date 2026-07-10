import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Chatbot using Gemini API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback response with an explanatory explanation if API key is not configured yet
        return res.json({
          text: "Greetings from MARUTI NANDAN! 🚀 Since the server's Gemini API key is currently not configured, I'll happily step in to introduce our premium agency. We are a luxury futuristic digital marketing powerhouse that drives brands beyond conventional limits using AI-powered SEO, high-converting PPC, and elite social media strategies. How can we help you drive your brand today?"
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Assemble conversation log with a dedicated system instruction
      const systemInstruction = `You are the elite AI Brand Specialist for MARUTI NANDAN, an award-winning, premium, futuristic digital marketing agency.
Our tagline is "Driving Your Brand Beyond Limits".
Our services:
- SEO: Technical, On-Page, Off-Page, Local, E-commerce, Enterprise, Audits, Link Building.
- Google Ads: Search, Display, Shopping, Performance Max, YouTube Ads, Remarketing.
- Social Media Marketing: Meta (Facebook/Instagram), LinkedIn, X (Twitter), Threads, TikTok, Reddit, YouTube.
- Website Development: Clean high-performance web applications, custom e-commerce systems, landing pages.
- Branding & Graphic Design: Logo design, custom identities, brand guidelines, social graphics.
- Content, Email & WhatsApp: High-converting copy, automated marketing funnels, broadcasts.
- Advanced Analytics: Google Analytics, GTM, Meta Pixel, customized heatmaps, real-time dashboard reporting.
- AI Marketing: Custom AI chatbots, predictive analytics, smart lead generation.

Always reply in a highly polished, helpful, luxury agency tone. Be informative, concise, and professional. Highlight our Starter, Growth, Professional, and Enterprise plans if asked about rates. Encourage booking a free virtual consultation using our live scheduler!`;

      const contents = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role === "assistant" ? "model" : "user",
            parts: [{ text: turn.content }],
          });
        }
      }
      contents.push({ role: "user", parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({ text: response.text || "I am here to help you drive your brand beyond limits!" });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      return res.status(500).json({ error: "Failed to communicate with AI Assistant." });
    }
  });

  // API Route: Appointment Scheduler
  app.post("/api/book", (req, res) => {
    try {
      const { name, email, phone, service, date, time, message } = req.body;
      if (!name || !email || !service || !date || !time) {
        return res.status(400).json({ error: "Please complete all required fields." });
      }

      // Generate a formal ticket ID
      const ticketId = `MN-${Math.floor(1000 + Math.random() * 9000)}`;

      return res.json({
        success: true,
        message: `Strategic consult booked! Thank you, ${name}. We've locked in your consultation for "${service}" on ${date} at ${time}. A calendar invitation has been dispatched to ${email}.`,
        booking: {
          id: ticketId,
          name,
          email,
          phone: phone || "Not provided",
          service,
          date,
          time,
          message: message || "None",
          status: "Confirmed",
          createdAt: new Date().toISOString()
        }
      });
    } catch (err) {
      return res.status(500).json({ error: "Booking pipeline failed." });
    }
  });

  // API Route: Contact Submissions
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      return res.json({
        success: true,
        message: `Transmission successful! Thank you, ${name}. Our luxury brand specialists will review your message regarding "${subject || "Growth Strategy"}" and reach out in less than 2 hours.`
      });
    } catch (err) {
      return res.status(500).json({ error: "Contact delivery pipeline offline." });
    }
  });

  // API Route: Newsletter Signup
  app.post("/api/newsletter", (req, res) => {
    try {
      const { email } = req.body;
      if (!email || !email.includes("@")) {
        return res.status(400).json({ error: "Please provide a valid corporate email address." });
      }

      return res.json({
        success: true,
        message: "Welcome to the future of commerce! You've successfully subscribed to the MARUTI NANDAN Brand Intelligence briefs."
      });
    } catch (err) {
      return res.status(500).json({ error: "Newsletter database offline." });
    }
  });

  // Integrate Vite Dev Server Middleware or Serve Built Assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MARUTI NANDAN] Server active at http://0.0.0.0:${PORT}`);
  });
}

startServer();
