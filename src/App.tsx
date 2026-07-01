import { useState, useEffect } from "react";
import { Sparkles, ArrowUp, ShieldCheck, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import VirtualTwin from "./components/VirtualTwin";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize Dark Mode Class
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Sync Dark Mode state to root class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Handle active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "education", "contact"];
      const scrollPos = window.scrollY + 250;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Show/hide Back To Top button
      if (window.scrollY > 600) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return <Loader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 grainy-bg relative overflow-hidden ${
      darkMode ? "bg-black text-[#f3f4f6]" : "bg-[#FCFAF7] text-[#1A1A1A]"
    }`}>
      {/* Editorial Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-[0.03] dark:opacity-[0.015]">
        <div className="absolute top-0 bottom-0 left-[8%] md:left-[12%] w-[1px] bg-neutral-500" />
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-neutral-500" />
        <div className="absolute top-0 bottom-0 right-[8%] md:right-[12%] w-[1px] bg-neutral-500" />
      </div>

      {/* Left Rail: Vertical Text */}
      <div className="hidden xl:flex fixed left-5 bottom-28 z-20 origin-bottom-left -rotate-90 whitespace-nowrap text-[9px] font-mono tracking-[0.4em] opacity-40 uppercase pointer-events-none select-none">
        Based in Vijayawada, India — Available for Hire
      </div>

      {/* Right Rail: Vertical Text */}
      <div className="hidden xl:flex fixed right-5 bottom-28 z-20 origin-bottom-right rotate-90 whitespace-nowrap text-[9px] font-mono tracking-[0.4em] opacity-40 uppercase pointer-events-none select-none">
        Rampavalasa Aravind — AI Engineer
      </div>

      {/* Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
        onOpenAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Main Content Layout */}
      <main className="relative">
        <Hero darkMode={darkMode} onOpenAssistant={() => setAiAssistantOpen(true)} />
        <About darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Experience darkMode={darkMode} />
        <Education darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      {/* Elegant Footer */}
      <footer className={`py-12 px-6 md:px-12 border-t font-mono text-xs transition-colors duration-300 ${
        darkMode ? "border-neutral-900 bg-black text-neutral-500" : "border-neutral-200 bg-[#f9f8f9] text-neutral-600"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-sm tracking-widest text-neutral-800 dark:text-neutral-200">RAMPAVALASA ARAVIND</span>
            <span>•</span>
            <span className="tracking-widest uppercase">PORTFOLIO v1.0.0</span>
          </div>

          <div className="flex items-center gap-6 tracking-wider">
            <a href="https://github.com/rampavalasaaravind" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-900 dark:hover:text-white transition-colors">GITHUB</a>
            <a href="https://www.linkedin.com/in/rampavalasa-aravind/" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-900 dark:hover:text-white transition-colors">LINKEDIN</a>
            <span className="hidden md:inline text-neutral-600 dark:text-neutral-700">|</span>
            <span className="hidden md:inline">VIJAYAWADA, IN</span>
          </div>
        </div>
      </footer>

      {/* Back to Top Floating Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`fixed bottom-6 left-6 z-40 p-4 rounded-full border shadow-lg transition-all duration-300 hover:scale-115 active:scale-95 flex items-center justify-center cursor-pointer ${
            darkMode 
              ? "bg-black border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white" 
              : "bg-white border-neutral-200 hover:border-neutral-300 text-neutral-600 hover:text-black"
          }`}
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* AI Virtual Twin Chat Assistant Side Panel */}
      <VirtualTwin
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        darkMode={darkMode}
      />
    </div>
  );
}
