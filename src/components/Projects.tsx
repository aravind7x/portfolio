import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, ChevronDown, ChevronUp, Sparkles, MessageSquare, Database, Film } from "lucide-react";
import { Project } from "../types";
import { projectsData } from "../data/portfolioData";

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number, e?: React.MouseEvent) => {
    if (e) {
      // Avoid toggling when clicking raw links or buttons inside the card
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button") || target.tagName === "A" || target.tagName === "BUTTON") {
        return;
      }
    }
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section
      id="projects"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Background Decorative Element (Restored blue accents) */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#4F8CFF]/[0.03] dark:bg-[#4F8CFF]/[0.05] blur-[150px] pointer-events-none" />

      <div className="flex flex-col gap-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-neutral-600 dark:text-neutral-400 uppercase">
              <span>PROJECT CASE STUDIES</span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400" />
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Selected <br />
              <span className="font-serif italic font-light text-neutral-400 dark:text-neutral-500">
                Prototypes.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-mono text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Explorations in Conversational Voice AI, Vector Similarity Stores, and Recommendation Matrices. Formulated with strict architectural integrity.
          </p>
        </div>

        {/* Large Premium Project Cards */}
        <div className="flex flex-col gap-10">
          {projectsData.map((project, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={project.title}
                onClick={(e) => toggleExpand(index, e)}
                whileHover={{ 
                  scale: 1.015,
                  borderColor: "#4F8CFF",
                  boxShadow: darkMode 
                    ? "0 10px 40px rgba(79, 140, 255, 0.15)" 
                    : "0 10px 40px rgba(79, 140, 255, 0.05)"
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative rounded-3xl border overflow-hidden transition-all duration-300 cursor-pointer ${
                  darkMode
                    ? "border-neutral-850 bg-neutral-950/20"
                    : "border-neutral-300 bg-white"
                }`}
              >
                {/* Thin top accent line on hover */}
                <div className={`absolute top-0 left-0 right-0 h-[3px] transition-all duration-300 ${
                  isExpanded 
                    ? "bg-[#4F8CFF]" 
                    : "bg-transparent group-hover:bg-[#4F8CFF]"
                }`} />

                <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Visual mockup representation (Left: 5 cols) */}
                  <div className="lg:col-span-5 relative h-64 md:h-76 rounded-2xl overflow-hidden flex items-center justify-center p-6 border border-neutral-300/30 dark:border-neutral-800/30 bg-neutral-900/5 dark:bg-white/[0.01]">
                    
                    {index === 0 && (
                      <div className="flex flex-col items-center gap-4 text-center">
                        <div className="relative">
                          <motion.div
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="w-16 h-16 rounded-full bg-neutral-900/10 dark:bg-neutral-800/20 flex items-center justify-center border border-neutral-200 dark:border-neutral-800"
                          >
                            <MessageSquare className="w-8 h-8 text-neutral-800 dark:text-neutral-200" />
                          </motion.div>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 border border-dashed border-neutral-500/30 rounded-full scale-125"
                          />
                        </div>
                        <div>
                          <span className="font-mono text-xs text-neutral-800 dark:text-neutral-300 uppercase tracking-widest block font-semibold">ARIX assistant</span>
                          <span className="font-mono text-[9px] text-neutral-500 dark:text-neutral-400 mt-1 block uppercase">STATUS: ACTIVE • PORT 3000</span>
                        </div>
                        {/* Audio wave simulation */}
                        <div className="flex items-center gap-1.5 h-6 mt-2">
                          {[1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 5, 2, 1].map((val, idx) => (
                            <motion.div
                              key={idx}
                              animate={{ height: ["15%", "85%", "15%"] }}
                              transition={{ duration: 1.0 + idx * 0.1, repeat: Infinity }}
                              className="w-1 bg-[#4F8CFF] rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {index === 1 && (
                      <div className="flex flex-col items-center gap-4 text-center w-full">
                        <Database className="w-10 h-10 text-neutral-800 dark:text-neutral-200" />
                        <div className={`w-full max-w-xs font-mono text-[10px] p-4 rounded-xl text-left border ${
                          darkMode ? "bg-neutral-900/45 border-white/5 text-neutral-400" : "bg-neutral-100/60 border-neutral-200 text-neutral-700"
                        } flex flex-col gap-1.5`}>
                          <div><span className="font-bold">INPUT:</span> uploaded_doc.pdf</div>
                          <div><span className="font-bold text-neutral-800 dark:text-white">CHUNKS:</span> 512 tokens (overlap 50)</div>
                          <div><span className="font-bold">EMBEDDINGS:</span> text-embedding-ada-002</div>
                          <div className="flex items-center gap-1"><span className="font-bold">INDEX:</span> FAISS <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-white animate-ping ml-1" /></div>
                        </div>
                        <span className="font-mono text-xs text-neutral-800 dark:text-neutral-300 uppercase tracking-widest block font-semibold">PDF Chatbot (RAG)</span>
                      </div>
                    )}

                    {index === 2 && (
                      <div className="flex flex-col items-center gap-4 text-center w-full">
                        <Film className="w-10 h-10 text-neutral-800 dark:text-neutral-200" />
                        <div className="flex items-center gap-3">
                          {[1, 2, 3].map((num) => (
                            <div key={num} className={`w-14 h-14 rounded-lg flex items-center justify-center font-mono text-xs ${
                              darkMode ? "bg-neutral-900/65 border-white/5 text-neutral-400" : "bg-neutral-100 border-neutral-200 text-neutral-800"
                            } border`}>
                              M-{num}
                            </div>
                          ))}
                        </div>
                        <div className={`w-full max-w-xs h-1.5 rounded-full overflow-hidden border ${
                          darkMode ? "bg-neutral-900 border-white/5" : "bg-neutral-200 border-neutral-300"
                        }`}>
                          <motion.div
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="h-full bg-[#4F8CFF] w-1/3 rounded-full"
                          />
                        </div>
                        <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest font-semibold">
                          Cosine Similarity Aligned
                        </div>
                        <span className="font-mono text-xs text-neutral-800 dark:text-neutral-300 uppercase tracking-widest block font-semibold">Movie Recommendations</span>
                      </div>
                    )}
                  </div>

                  {/* Project description (Right: 7 cols) */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">{project.period}</span>
                      <span className={`flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase font-semibold ${
                        darkMode ? "text-neutral-300" : "text-neutral-700"
                      }`}>
                        <Sparkles className="w-3.5 h-3.5" />
                        ACTIVE EXPERIMENT
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-neutral-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className={`font-sans font-semibold text-xs tracking-widest uppercase mb-4 ${
                        darkMode ? "text-neutral-300" : "text-neutral-600"
                      }`}>
                        {project.subtitle}
                      </p>
                      <p className="text-neutral-800 dark:text-neutral-300 text-sm md:text-base leading-relaxed tracking-wide font-light">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Badges with hover animations */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, tIdx) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.1, backgroundColor: darkMode ? "#262626" : "#e5e5e5" }}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-mono select-none transition-all duration-300 ${
                            darkMode
                              ? "bg-neutral-900/60 text-neutral-200 border border-neutral-800"
                              : "bg-neutral-100 text-neutral-800 border border-neutral-300/60"
                          }`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    {/* Expand/Collapse Action Button & Links */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 border-neutral-200 dark:border-neutral-850">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(index);
                        }}
                        className={`flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase cursor-pointer hover:opacity-80 transition-opacity ${
                          darkMode ? "text-neutral-300" : "text-neutral-900"
                        }`}
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4.5 h-4.5" />
                            CLOSE CASE BREAKDOWN
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4.5 h-4.5" />
                            VIEW CASE BREAKDOWN
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-3 border flex items-center justify-center transition-all duration-300 hover:scale-105 ${
                              darkMode
                                ? "border-white/10 hover:border-white hover:bg-neutral-900 text-neutral-400 hover:text-white"
                                : "border-black/10 hover:border-black hover:bg-neutral-100 text-neutral-700 hover:text-black"
                            }`}
                            title="View GitHub Repository"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-3 border flex items-center justify-center transition-all duration-300 hover:scale-105 ${
                              darkMode
                                ? "border-white/10 hover:border-white hover:bg-neutral-900 text-neutral-400 hover:text-white"
                                : "border-black/10 hover:border-black hover:bg-neutral-100 text-neutral-700 hover:text-black"
                            }`}
                            title="Open Project App"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Details Section */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={`overflow-hidden border-t ${
                        darkMode ? "border-neutral-850 bg-neutral-950/40" : "border-neutral-300 bg-neutral-50"
                      }`}
                    >
                      <div className="p-8 md:p-12 flex flex-col gap-8">
                        <div className="flex flex-col gap-2">
                          <h4 className="font-mono text-xs tracking-widest uppercase text-neutral-500 dark:text-neutral-400 font-semibold">Technical Breakdown & Contributions</h4>
                          <div className="h-[1px] w-12 bg-neutral-400 dark:bg-neutral-700 mt-1" />
                        </div>

                        <ul className="flex flex-col gap-4">
                          {project.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400 mt-2 shrink-0" />
                              <p className="text-sm text-neutral-800 dark:text-neutral-300 leading-relaxed font-light">
                                {detail}
                              </p>
                            </li>
                          ))}
                        </ul>

                        {/* Premium view project CTA inside the expanded drawer */}
                        <div className="pt-4 border-t border-neutral-200 dark:border-neutral-850 flex justify-end">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-900 font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:bg-neutral-700 dark:hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
                          >
                            <span>View Live Project</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
