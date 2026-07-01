import { motion } from "motion/react";
import { Sparkles, Cpu, Code, Database, Terminal } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

interface SkillsProps {
  darkMode: boolean;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Sparkles,
  Cpu,
  Code,
  Database,
  Terminal,
};


export default function Skills({ darkMode }: SkillsProps) {
  return (
    <section
      id="skills"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative"
    >
      {/* Decorative Cosmic Blur Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-[#4F8CFF]/[0.05] dark:bg-[#4F8CFF]/[0.08] blur-[130px] pointer-events-none" />

      <div className="flex flex-col gap-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-neutral-600 dark:text-neutral-400 uppercase">
              <span>ABILITIES</span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400" />
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Skill <br />
              <span className="font-serif italic font-light text-neutral-400 dark:text-neutral-500">
                Ecosystem.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-mono text-neutral-800 dark:text-neutral-300 leading-relaxed">
            A comprehensive overview of Aravind's technical capabilities, categorized by functional focus. Hover over any badge to reveal premium glow states.
          </p>
        </div>

        {/* Dynamic Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => {
            const IconComponent = iconMap[category.iconName] || Code;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                className={`p-8 rounded-3xl border flex flex-col justify-between h-full transition-all duration-300 ${
                  darkMode
                    ? "border-neutral-800 bg-neutral-950/40 hover:border-neutral-700"
                    : "border-neutral-200 bg-white hover:border-neutral-350 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl ${
                      darkMode 
                        ? "bg-neutral-900 text-neutral-200" 
                        : "bg-neutral-100 text-neutral-900"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white">
                        {category.title}
                      </h3>
                      <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-400 uppercase tracking-widest mt-0.5 font-bold">
                        {category.skills.length} core competencies
                      </span>
                    </div>
                  </div>

                  {/* Category Description */}
                  <p className="text-sm text-neutral-800 dark:text-neutral-300 leading-relaxed font-light mb-8">
                    {category.description}
                  </p>
                </div>

                {/* Animated Badges / Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ 
                        scale: 1.06,
                        borderColor: "#4F8CFF",
                        boxShadow: darkMode 
                          ? "0 0 15px rgba(79,140,255,0.2)" 
                          : "0 0 15px rgba(79,140,255,0.12)"
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`px-4 py-2.5 rounded-xl border text-xs font-semibold tracking-wide flex items-center gap-2 select-none transition-all duration-300 ${
                        darkMode
                          ? "border-neutral-850 bg-neutral-900/40 text-neutral-200"
                          : "border-neutral-200 bg-neutral-50 text-neutral-900"
                      }`}
                    >
                      {/* Interactive indicator dot */}
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4F8CFF]" />
                      <span>{skill.name}</span>
                      
                      {/* Mini level tag */}
                      <span className="text-[8px] font-mono opacity-60 px-1 py-0.5 rounded uppercase font-bold">
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
