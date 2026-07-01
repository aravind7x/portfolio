import { GraduationCap, Award, Calendar, Bookmark } from "lucide-react";
import { EducationItem, Certification } from "../types";
import { educationData, certificationsData } from "../data/portfolioData";

interface EducationProps {
  darkMode: boolean;
}

export default function Education({ darkMode }: EducationProps) {
  return (
    <section
      id="education"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      <div className="flex flex-col gap-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-neutral-600 dark:text-neutral-400 uppercase">
              <span>ACADEMIC FOUNDATIONS</span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 dark:bg-neutral-400" />
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Education & <br />
              <span className="font-serif italic font-light text-neutral-400 dark:text-neutral-500">
                Credentials.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-mono text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Electrical Engineering curriculum coupled with specialized industry certifications in Artificial Intelligence and computational syntax.
          </p>
        </div>

        {/* Education & Certifications Side-By-Side Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Education (7 columns) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex items-center gap-3 border-b pb-4 border-neutral-300/30 dark:border-white/5">
              <GraduationCap className="w-6 h-6 text-neutral-800 dark:text-neutral-200" />
              <h3 className="font-serif text-2xl font-bold text-neutral-900 dark:text-white">Degrees & Diplomas</h3>
            </div>

            <div className="flex flex-col gap-6">
              {educationData.map((item, index) => (
                <div
                  key={index}
                  className={`group p-8 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                    darkMode
                      ? "border-neutral-850 bg-neutral-950/20 hover:border-neutral-700"
                      : "border-neutral-300 bg-white hover:border-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
                  }`}
                >
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400 flex items-center gap-1.5 font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>
                      <h4 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-700 dark:group-hover:text-white transition-colors duration-300">
                        {item.degree}
                      </h4>
                      <p className="text-sm text-neutral-700 dark:text-neutral-300 font-light">
                        {item.institution}
                      </p>
                      <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                        {item.location}
                      </span>
                    </div>

                    <div className="shrink-0">
                      <span className="text-xs font-mono font-bold px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-800">
                        {item.grade}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex items-center gap-3 border-b pb-4 border-neutral-300/30 dark:border-white/5">
              <Award className="w-6 h-6 text-neutral-800 dark:text-neutral-200" />
              <h3 className="font-serif text-2xl font-bold text-neutral-900 dark:text-white">Industry Certifications</h3>
            </div>

            <div className="flex flex-col gap-4">
              {certificationsData.map((cert, index) => (
                <div
                  key={index}
                  className={`p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.01] flex items-center gap-4 ${
                    darkMode
                      ? "border-neutral-850 bg-neutral-950/20 hover:border-neutral-800 hover:bg-neutral-950/40"
                      : "border-neutral-300 bg-white hover:border-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
                  }`}
                >
                  <div className="p-3 rounded-xl shrink-0 bg-[#4F8CFF]/10 text-[#4F8CFF]">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                      {cert.title}
                    </h4>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 font-semibold">
                        {cert.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
