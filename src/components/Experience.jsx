import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, History, Building2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative isolate-section py-20 sm:py-24 bg-slate-100/70 dark:bg-[#0b0f19] border-b border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Soft & Subtle Dot Matrix Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 backdrop-blur-md shadow-sm">
            <History className="w-4 h-4" />
            <span>Pengalaman & Karir</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Perjalanan Karir
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium">
            Jejak profesional dan kontribusi teknis saya dalam industri pengembangan perangkat lunak.
          </p>
        </div>

        {/* Spacious Mobile-Friendly Single-Side Timeline Stack */}
        <div className="relative space-y-8 sm:space-y-10 before:absolute before:top-3 before:bottom-3 before:left-4 sm:before:left-8 before:-translate-x-px before:w-1 before:bg-gradient-to-b before:from-sky-500 before:via-indigo-500 before:to-sky-500/30">
          {experiences.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-12 sm:pl-16 group"
            >
              {/* Milestone Logo Node (Center at left-4 / left-8, 14px clean gap to card left border) */}
              <div className="absolute top-1 left-4 sm:left-8 -translate-x-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white dark:bg-slate-900 border-2 border-sky-500/50 dark:border-sky-500/50 shadow-md flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300 z-10">
                <img
                  src={item.logo}
                  alt={item.company}
                  className="w-5 h-5 sm:w-7 sm:h-7 object-contain rounded-lg sm:rounded-xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-sky-500 hidden group-has-[[style*='display: none']]:block" />
              </div>

              {/* Milestone Card with Generous Uniform Inner Padding */}
              <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300 space-y-4">
                
                {/* Header Row: Company, Role & Date Pill */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h3 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {item.role}
                    </h3>
                    <p className="text-xs font-bold text-sky-600 dark:text-sky-400 mt-1 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{item.company}</span>
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-sky-500" />
                    <span>{item.period}</span>
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {item.description}
                </p>

                {/* Key Achievements Bullet List */}
                {item.highlights && (
                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Tanggung Jawab & Pencapaian Utama:
                    </p>
                    <ul className="space-y-2">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500 shrink-0 mt-0.5" />
                          <span className="leading-normal">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technology Badges */}
                <div className="pt-2 sm:pt-3 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
