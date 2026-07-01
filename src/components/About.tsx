import { motion } from "motion/react";
import { Quote, Brain, Cpu } from "lucide-react";

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  return (
    <section
      id="about"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left column: Editorial Heading & Context */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-neutral-600 dark:text-neutral-400 uppercase">
            <span>ABOUT INTENT</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400" />
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-neutral-900 dark:text-white">
            Engineering <br />
            <span className="font-serif italic font-light text-neutral-400 dark:text-neutral-500">
              Intelligence.
            </span>
          </h2>

          <div className="mt-4 p-6 rounded-2xl border flex flex-col gap-4 relative overflow-hidden bg-neutral-50 dark:bg-neutral-950/40 border-neutral-200 dark:border-neutral-850">
            <Quote className="w-8 h-8 text-neutral-400 dark:text-neutral-600 opacity-25 absolute -top-1 -left-1" />
            <p className="italic text-base text-neutral-800 dark:text-neutral-200 font-serif leading-relaxed">
              "Continuous learning and architectural discipline are the foundation of reliable artificial systems. My objective is to bridge the gap between complex model parameters and tangible, real-world utility."
            </p>
            <span className="text-xs font-mono tracking-wider text-neutral-600 dark:text-neutral-400">— RAMPAVALASA ARAVIND</span>
          </div>
        </div>

        {/* Right column: Main Paragraphs & Core Focus Pillars */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <div className="flex flex-col gap-8 text-lg md:text-[19px] font-normal leading-relaxed tracking-wide text-neutral-800 dark:text-neutral-200 max-w-[700px]">
            <p className="mb-2">
              I am an aspiring AI Engineer from Vijayawada, focused on constructing high-efficiency machine learning pipelines and conversational AI assistants. My approach combines structural software engineering (using FastAPI and OOP) with state-of-the-art retrieval systems (RAG, vector stores) to build secure and context-grounded AI ecosystems.
            </p>
            <p>
              With practical experience developed during internships at <strong className="font-semibold text-neutral-950 dark:text-white">Cognifyz Technologies</strong> and <strong className="font-semibold text-neutral-950 dark:text-white">Skill Dzire</strong>, I have designed classification engines, handled large dataset preprocessing, and debugged structured data pipelines. I am committed to advancing my understanding of Large Language Models, agentic structures, and production-grade deployments.
            </p>
          </div>

          {/* Asymmetrical Grid of core philosophies based directly on skills/resume */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Philosophy 1 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
              darkMode 
                ? "border-neutral-800 bg-neutral-900/10 hover:bg-neutral-900/30 hover:border-neutral-750" 
                : "border-neutral-200 bg-white hover:bg-neutral-50 hover:border-neutral-350 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
            }`}>
              <Brain className="w-6 h-6 text-neutral-800 dark:text-neutral-200 mb-4" />
              <h3 className="text-md font-semibold mb-2 tracking-wide text-neutral-900 dark:text-white">Neural Synthesis</h3>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-mono">
                Designing predictive models and utilizing frameworks like PyTorch and Scikit-learn for supervised machine learning and predictive logic.
              </p>
            </div>

            {/* Philosophy 2 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
              darkMode 
                ? "border-neutral-800 bg-neutral-900/10 hover:bg-neutral-900/30 hover:border-neutral-750" 
                : "border-neutral-200 bg-white hover:bg-neutral-50 hover:border-neutral-350 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
            }`}>
              <Cpu className="w-6 h-6 text-neutral-800 dark:text-neutral-200 mb-4" />
              <h3 className="text-md font-semibold mb-2 tracking-wide text-neutral-900 dark:text-white">Agentic Retrieval (RAG)</h3>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-mono">
                Leveraging vector databases like FAISS, prompt engineering, and semantic context loaders to ground AI agents in highly relevant custom datasets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
