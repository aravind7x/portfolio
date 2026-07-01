import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Briefcase, Award, BookOpen, Calendar, MapPin } from "lucide-react";
import { Internship, Achievement } from "../types";
import { internships, achievements } from "../data/portfolioData";

interface ExperienceProps {
  darkMode: boolean;
}

export default function Experience({ darkMode }: ExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the experience container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Map scroll progress to line height (0% to 100%)
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 md:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Decorative Cosmic Blur Blob (Restored blue accents) */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-[#4F8CFF]/[0.03] dark:bg-[#4F8CFF]/[0.05] blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Heading and Context (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28 self-start">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-neutral-600 dark:text-neutral-400 uppercase">
            <span>JOURNAL & MILESTONES</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 dark:bg-neutral-400" />
          </div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Journey & <br />
            <span className="font-serif italic font-light text-neutral-400 dark:text-neutral-500">
              Milestones.
            </span>
          </h2>

          <p className="text-sm font-mono text-neutral-700 dark:text-neutral-300 leading-relaxed mt-2 max-w-sm">
            Professional internships, published IEEE academic research, and engineering accomplishments structured along a chronological visual trajectory.
          </p>

          <div className={`mt-6 p-6 rounded-2xl border transition-all duration-300 ${
            darkMode 
              ? "border-neutral-850 bg-neutral-950/20 text-neutral-300" 
              : "border-neutral-300 bg-white text-neutral-800 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
          }`}>
            <div className="flex items-center gap-3 mb-3 text-sm font-semibold tracking-wide">
              <Award className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
              <span>IEEE PUBLICATIONS</span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Co-authored and published two distinct papers focusing on electric vehicle cell equalization and power dispatcher optimization models.
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Timeline Grid (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-16">
          
          {/* INTERNSHIPS TIMELINE */}
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-3 border-b pb-4 border-neutral-300/30 dark:border-white/5">
              <Briefcase className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
              <h3 className="font-serif text-2xl font-bold text-neutral-900 dark:text-white">Professional Internships</h3>
            </div>

            {/* Timeline container with dynamic line */}
            <div className="relative pl-6 md:pl-10 flex flex-col gap-16">
              
              {/* Background trace line */}
              <div className="absolute left-[7px] md:left-[15px] top-2 bottom-2 w-[2px] bg-neutral-200 dark:bg-neutral-850" />

              {/* Dynamic Scroll-Drawing Line */}
              <motion.div 
                style={{ height: lineHeight }}
                className="absolute left-[7px] md:left-[15px] top-2 w-[2px] bg-[#4F8CFF] origin-top"
              />

              {internships.map((intern, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div 
                    key={intern.role + index} 
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.1 }}
                    className="relative group"
                  >
                    {/* Pulsing Node Dot */}
                    <span className="absolute -left-[30px] md:-left-[48px] top-1.5 w-[14px] h-[14px] rounded-full border-2 border-[#4F8CFF] bg-white dark:bg-black group-hover:scale-125 transition-transform duration-300 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4F8CFF]" />
                    </span>

                    <div className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 ${
                      darkMode
                        ? "border-neutral-850 bg-neutral-950/20 group-hover:border-neutral-700"
                        : "border-neutral-300 bg-white group-hover:border-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.01)] group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
                    }`}>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 border-neutral-200/50 dark:border-neutral-850">
                          <h4 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-600 dark:group-hover:text-white transition-colors duration-300">
                            {intern.role}
                          </h4>
                          <span className="text-xs font-mono px-3 py-1 rounded-full bg-neutral-900/5 dark:bg-neutral-900/40 text-neutral-700 dark:text-neutral-400 border border-neutral-300/30 dark:border-white/5">
                            {intern.company}
                          </span>
                        </div>

                        <ul className="flex flex-col gap-3 mt-1">
                          {intern.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 dark:bg-neutral-600 mt-2 shrink-0" />
                              <p className="text-sm text-neutral-700 dark:text-neutral-300 font-light leading-relaxed">
                                {bullet}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ACADEMIC RESEARCH PUBLICATIONS */}
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-3 border-b pb-4 border-neutral-300/30 dark:border-white/5">
              <BookOpen className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
              <h3 className="font-serif text-2xl font-bold text-neutral-900 dark:text-white">Research Papers</h3>
            </div>

            <div className="flex flex-col gap-6">
              {achievements.map((pub, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.1 }}
                    className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 hover:scale-[1.01] ${
                      darkMode
                        ? "border-neutral-850 bg-neutral-950/20 hover:border-neutral-850 hover:bg-neutral-950/40"
                        : "border-neutral-300 bg-white hover:border-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)] text-neutral-900"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2.5 rounded-xl shrink-0 mt-1 bg-[#4F8CFF]/10 text-[#4F8CFF]`}>
                        <Award className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <h4 className="text-base font-semibold leading-snug text-neutral-900 dark:text-neutral-100">
                          {pub.title}
                        </h4>
                        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                          {pub.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
