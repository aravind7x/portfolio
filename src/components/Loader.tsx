import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div id="loader-screen" className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black p-8 text-white select-none">
      {/* Top section */}
      <div className="w-full flex justify-between text-xs tracking-[0.3em] text-neutral-500 font-mono">
        <span>RAMPAVALASA ARAVIND</span>
        <span>AI ENGINEER PORTFOLIO</span>
      </div>

      {/* Middle section with massive elegant title */}
      <div className="flex flex-col items-center">
        <div className="overflow-hidden mb-4">
          <motion.h1 
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-8xl tracking-tight text-center font-bold"
          >
            Rampavalasa
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic font-extralight text-4xl md:text-7xl tracking-wider text-neutral-400 text-center"
          >
            Aravind.
          </motion.h1>
        </div>
      </div>

      {/* Bottom section with percentage */}
      <div className="w-full flex flex-col md:flex-row justify-between items-end md:items-center text-xs text-neutral-500 font-mono gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <span className="w-8">{String(Math.min(progress, 100)).padStart(3, "0")}%</span>
          <div className="h-[1px] bg-neutral-800 flex-1 md:w-48 overflow-hidden">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>
        <div className="tracking-[0.2em]">LOADING ARCHITECTURE...</div>
      </div>
    </div>
  );
}
