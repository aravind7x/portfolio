import { motion } from "motion/react";
import { ArrowDown, Mail, Github, Linkedin, Sparkles } from "lucide-react";

interface HeroProps {
  darkMode: boolean;
  onOpenAssistant: () => void;
}

export default function Hero({ darkMode, onOpenAssistant }: HeroProps) {
  // Letters of first name for animated stagger
  const firstName = "Rampavalasa".split("");
  const lastName = "Aravind.".split("");

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 overflow-hidden pt-32 pb-16 grainy-bg"
    >
      {/* Absolute floating gradient backgrounds (Restored blue/purple cosmic glows) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#4F8CFF]/[0.08] dark:bg-[#4F8CFF]/[0.12] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#8b5cf6]/[0.06] dark:bg-[#8b5cf6]/[0.08] blur-[100px] pointer-events-none" />

      {/* Floating subtle circle shapes for tech feel */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute top-[20%] right-[15%] w-16 h-16 rounded-xl border border-dashed flex items-center justify-center ${
            darkMode ? "border-white/5 bg-white/[0.01]" : "border-black/5 bg-black/[0.01]"
          }`}
        >
          <Sparkles className="w-5 h-5 text-neutral-400 dark:text-neutral-500" />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col justify-between h-full">
        {/* Top small label */}
        <div className="overflow-hidden mb-6 md:mb-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`text-xs md:text-sm tracking-[0.4em] flex items-center gap-2 font-mono font-bold uppercase ${
              darkMode ? "text-neutral-400" : "text-neutral-600"
            }`}
          >
            <span>ASPIRING AI ENGINEER</span>
            <span className="text-neutral-500">•</span>
            <span>VIJAYAWADA</span>
          </motion.div>
        </div>

        {/* Massive Editorial Name */}
        <div className="relative mb-8 select-none">
          {/* First Name - Elegant Display Serif Bold */}
          <div className="overflow-hidden leading-none block">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[8.5rem] font-bold tracking-tight mb-2 flex flex-wrap">
              {firstName.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%", opacity: 0, filter: "blur(10px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${
                    darkMode ? "text-white" : "text-black"
                  }`}
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* Second Name - Italic Serif Thin */}
          <div className="overflow-hidden leading-none block -mt-2 md:-mt-4">
            <h1 className="font-serif italic font-light text-4xl sm:text-5xl md:text-6xl lg:text-[7rem] tracking-wide flex flex-wrap">
              {lastName.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%", opacity: 0, filter: "blur(10px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 1.2,
                    delay: 0.4 + index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block text-neutral-400 dark:text-neutral-500"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </div>
        </div>

        {/* Short Summary Section */}
        <div className="max-w-2xl mb-12">
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`text-lg md:text-xl font-light leading-relaxed tracking-wide ${
              darkMode ? "text-neutral-300" : "text-neutral-800"
            }`}
          >
            Aspiring AI Engineer passionate about Machine Learning, Generative AI, AI Agents, and scalable FastAPI backend systems. Building real-world solutions grounded in intelligent architecture with strong high-contrast typography.
          </motion.p>
        </div>

        {/* Buttons & Socials */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-4 md:gap-6"
        >
          {/* Primary Action - Chat with AI Twin */}
          <button
            onClick={onOpenAssistant}
            className="group relative px-8 py-4 font-bold text-xs tracking-widest uppercase overflow-hidden transition-all duration-300 bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
          >
            <div className="absolute inset-0 w-full h-full bg-white/15 dark:bg-black/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
              Chat with AI Twin
            </span>
          </button>

          {/* Secondary Action - Get In Touch / Email */}
          <a
            href="mailto:rampavalasaaravind@gmail.com"
            className={`px-8 py-4 font-bold text-xs tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] ${
              darkMode
                ? "border-white/20 hover:border-white bg-neutral-900/40 text-white hover:bg-neutral-900/80"
                : "border-black/20 hover:border-black bg-neutral-100/50 text-neutral-800 hover:bg-neutral-100"
            }`}
          >
            <Mail className="w-4 h-4" />
            Get In Touch
          </a>

          {/* Icon Social Links */}
          <div className="flex items-center gap-3 ml-2 md:ml-4">
            <a
              href="https://github.com/rampavalasaaravind"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3.5 transition-all duration-300 hover:scale-110 border ${
                darkMode
                  ? "border-white/10 hover:border-white hover:bg-neutral-900 text-neutral-400 hover:text-white"
                  : "border-black/10 hover:border-black hover:bg-neutral-100 text-neutral-700 hover:text-black"
              }`}
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/rampavalasa-aravind/"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3.5 transition-all duration-300 hover:scale-110 border ${
                darkMode
                  ? "border-white/10 hover:border-white hover:bg-neutral-900 text-neutral-400 hover:text-white"
                  : "border-black/10 hover:border-black hover:bg-neutral-100 text-neutral-700 hover:text-black"
              }`}
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
