import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, Sparkles } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeSection: string;
  onOpenAssistant: () => void;
}

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ darkMode, setDarkMode, activeSection, onOpenAssistant }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  // Handle scroll behavior (hide on scroll down, show on scroll up)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isVisible = prevScrollPos > currentScrollPos || currentScrollPos < 50;

      setVisible(isVisible);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <motion.header
      id="main-nav-header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        darkMode ? "glass-effect border-b border-white/5" : "glass-effect-light border-b border-black/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Logo / Personal Brand */}
        <a href="#home" className="flex items-center gap-2 group">
          <span className="font-serif font-bold text-lg tracking-wider">
            R<span className="font-sans font-light tracking-widest text-xs text-neutral-400">.</span>A
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] group-hover:scale-150 transition-transform duration-300" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-2 transition-colors duration-300 ${
                  isActive 
                    ? (darkMode ? "text-[#4F8CFF] font-bold" : "text-[#4F8CFF] font-bold") 
                    : (darkMode ? "text-neutral-400 hover:text-white" : "text-neutral-600 hover:text-black")
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#4F8CFF]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* AI Companion Trigger */}
          <button
            onClick={onOpenAssistant}
            className={`flex items-center gap-2 px-4 py-2 font-bold text-[11px] tracking-widest transition-all duration-300 border cursor-pointer ${
              darkMode 
                ? "border-white/10 hover:border-white bg-neutral-950 hover:bg-neutral-900 text-neutral-200" 
                : "border-black/10 hover:border-black bg-white hover:bg-neutral-50 text-neutral-800"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400 animate-pulse" />
            AI TWIN
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2.5 border transition-all duration-300 cursor-pointer ${
              darkMode 
                ? "border-white/10 hover:border-white hover:bg-neutral-900 text-yellow-400" 
                : "border-black/10 hover:border-black hover:bg-neutral-100 text-neutral-600"
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenAssistant}
            className={`p-2 border transition-all duration-300 cursor-pointer ${
              darkMode ? "border-white/10 text-neutral-300" : "border-black/10 text-neutral-800"
            }`}
            aria-label="Open AI Twin"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 border transition-all duration-300 cursor-pointer ${
              darkMode ? "border-white/10 text-yellow-400" : "border-black/10 text-neutral-600"
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 border transition-all duration-300 cursor-pointer ${
              darkMode ? "border-white/10 text-neutral-200 hover:bg-neutral-900" : "border-black/10 text-neutral-800 hover:bg-neutral-100"
            }`}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`md:hidden overflow-hidden ${
              darkMode ? "bg-black/95 border-b border-neutral-900" : "bg-white/95 border-b border-neutral-100"
            }`}
          >
            <nav className="flex flex-col px-6 py-8 gap-5 text-lg font-medium">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-1 transition-colors ${
                      isActive ? "text-neutral-950 dark:text-white font-bold" : (darkMode ? "text-neutral-400" : "text-neutral-600")
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
               <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenAssistant();
                }}
                className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 text-xs font-bold tracking-widest border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-850 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-neutral-500 dark:text-neutral-400 animate-pulse" />
                CHAT WITH AI TWIN
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
