import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Focus states for input fields to implement floating label visuals
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate sending email natively without requiring external heavy SDKs immediately
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Decorative gradient blur (Restored blue/purple cosmic glows) */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#4F8CFF]/[0.05] dark:bg-[#4F8CFF]/[0.08] blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: CTA & Details (5 columns) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-neutral-600 dark:text-neutral-400 uppercase">
            <span>GET IN TOUCH</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400" />
          </div>

          <div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-4 text-neutral-900 dark:text-white">
              Let's Build <br />
              <span className="font-serif italic font-light text-neutral-400 dark:text-neutral-500">
                Something Amazing.
              </span>
            </h2>
            <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-300 font-light leading-relaxed max-w-sm">
              I am open to full-time opportunities, collaborative research initiatives, and machine learning projects. Reach out via the form, or direct communication lines.
            </p>
          </div>

          {/* Quick contact channels card */}
          <div className={`p-8 rounded-3xl border flex flex-col gap-6 ${
            darkMode ? "border-neutral-850 bg-neutral-950/40" : "border-neutral-300 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
          }`}>
            <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white">Contact Channels</h3>
            
            <div className="flex flex-col gap-4">
              {/* Email */}
              <a
                href="mailto:rampavalasaaravind@gmail.com"
                className="flex items-center gap-4 group transition-colors text-neutral-800 dark:text-neutral-200 hover:text-neutral-500 dark:hover:text-white"
              >
                <div className="p-3 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF]">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-widest font-semibold">EMAIL ADDRESS</span>
                  <span className="text-sm font-semibold truncate max-w-xs md:max-w-none">rampavalasaaravind@gmail.com</span>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:9908065042"
                className="flex items-center gap-4 group transition-colors text-neutral-800 dark:text-neutral-200 hover:text-neutral-500 dark:hover:text-white"
              >
                <div className="p-3 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF]">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-widest font-semibold">PHONE NUMBER</span>
                  <span className="text-sm font-semibold">+91 9908065042</span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 text-neutral-800 dark:text-neutral-200">
                <div className="p-3 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-widest font-semibold">LOCATION</span>
                  <span className="text-sm font-semibold">Vijayawada, India</span>
                </div>
              </div>
            </div>

            {/* Micro Social Link row */}
            <div className="flex items-center gap-3 mt-2 border-t pt-5 border-neutral-200 dark:border-neutral-850">
              <a
                href="https://github.com/rampavalasaaravind"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-xl border transition-all duration-300 hover:scale-105 flex-1 flex items-center justify-center gap-2 ${
                  darkMode 
                    ? "border-neutral-850 hover:border-neutral-700 bg-neutral-900/10 text-neutral-300 hover:text-white" 
                    : "border-neutral-300 hover:border-neutral-400 bg-neutral-50 text-neutral-700 hover:text-black"
                }`}
              >
                <Github className="w-4 h-4" />
                <span className="text-xs font-mono font-bold">GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/rampavalasa-aravind/"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-xl border transition-all duration-300 hover:scale-105 flex-1 flex items-center justify-center gap-2 ${
                  darkMode 
                    ? "border-neutral-850 hover:border-neutral-700 bg-neutral-900/10 text-neutral-300 hover:text-white" 
                    : "border-neutral-300 hover:border-neutral-400 bg-neutral-50 text-neutral-700 hover:text-black"
                }`}
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-xs font-mono font-bold">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form with Floating Labels (7 columns) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className={`p-8 md:p-12 rounded-3xl border flex flex-col gap-6 relative overflow-hidden ${
              darkMode ? "border-neutral-850 bg-neutral-950/20" : "border-neutral-300 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
            }`}
          >
            <h3 className="font-serif text-xl font-bold mb-2 text-neutral-900 dark:text-white">Send Message</h3>

            {/* Input Name */}
            <div className="relative flex flex-col">
              <label
                className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs font-bold ${
                  activeField === "name" || formData.name
                    ? "top-1.5 text-neutral-900 dark:text-white text-[9px] uppercase tracking-widest"
                    : "top-4 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onFocus={() => setActiveField("name")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className={`w-full pb-2.5 pt-6 px-4 rounded-xl text-sm outline-none transition-all duration-300 border text-neutral-900 dark:text-white ${
                  activeField === "name"
                    ? "border-neutral-800 dark:border-neutral-200 bg-neutral-50 dark:bg-neutral-900/80 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    : darkMode
                    ? "border-neutral-850 bg-neutral-900/10 placeholder-transparent"
                    : "border-neutral-200 bg-neutral-100/30 placeholder-transparent"
                }`}
              />
            </div>

            {/* Input Email */}
            <div className="relative flex flex-col">
              <label
                className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs font-bold ${
                  activeField === "email" || formData.email
                    ? "top-1.5 text-neutral-900 dark:text-white text-[9px] uppercase tracking-widest"
                    : "top-4 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onFocus={() => setActiveField("email")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className={`w-full pb-2.5 pt-6 px-4 rounded-xl text-sm outline-none transition-all duration-300 border text-neutral-900 dark:text-white ${
                  activeField === "email"
                    ? "border-neutral-800 dark:border-neutral-200 bg-neutral-50 dark:bg-neutral-900/80 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    : darkMode
                    ? "border-neutral-850 bg-neutral-900/10 placeholder-transparent"
                    : "border-neutral-200 bg-neutral-100/30 placeholder-transparent"
                }`}
              />
            </div>

            {/* Input Subject */}
            <div className="relative flex flex-col">
              <label
                className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs font-bold ${
                  activeField === "subject" || formData.subject
                    ? "top-1.5 text-neutral-900 dark:text-white text-[9px] uppercase tracking-widest"
                    : "top-4 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                Subject (Optional)
              </label>
              <input
                type="text"
                value={formData.subject}
                onFocus={() => setActiveField("subject")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                className={`w-full pb-2.5 pt-6 px-4 rounded-xl text-sm outline-none transition-all duration-300 border text-neutral-900 dark:text-white ${
                  activeField === "subject"
                    ? "border-neutral-800 dark:border-neutral-200 bg-neutral-50 dark:bg-neutral-900/80 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    : darkMode
                    ? "border-neutral-850 bg-neutral-900/10 placeholder-transparent"
                    : "border-neutral-200 bg-neutral-100/30 placeholder-transparent"
                }`}
              />
            </div>

            {/* Input Message */}
            <div className="relative flex flex-col">
              <label
                className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs font-bold ${
                  activeField === "message" || formData.message
                    ? "top-1.5 text-neutral-900 dark:text-white text-[9px] uppercase tracking-widest"
                    : "top-4 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                Your Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onFocus={() => setActiveField("message")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                className={`w-full pb-2.5 pt-6 px-4 rounded-xl text-sm outline-none transition-all duration-300 border resize-none text-neutral-900 dark:text-white ${
                  activeField === "message"
                    ? "border-neutral-800 dark:border-neutral-200 bg-neutral-50 dark:bg-neutral-900/80 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    : darkMode
                    ? "border-neutral-850 bg-neutral-900/10 placeholder-transparent"
                    : "border-neutral-200 bg-neutral-100/30 placeholder-transparent"
                }`}
              />
            </div>

            {/* Submit Action (Restored blue CTA button) */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 font-bold text-xs tracking-widest uppercase transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-100 hover:scale-[1.01] active:scale-[0.98] shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
            >
              {isSubmitting ? (
                <>
                  <div className={`w-4 h-4 rounded-full border-2 border-t-transparent animate-spin ${
                    darkMode ? "border-black" : "border-white"
                  }`} />
                  DISPATCHING SIGNAL...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  SEND ENVELOPE
                </>
              )}
            </button>

            {/* Success state */}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-850 flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider justify-center"
              >
                <CheckCircle2 className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
                Message successfully transmitted. Thank you!
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
