import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, History } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-slate-100/90 dark:bg-[#0b0f19] border-b border-slate-300 dark:border-slate-800 overflow-hidden">
      {/* HIGHLY VISIBLE Dot Matrix Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-100 pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-700 dark:text-sky-400 border border-sky-500/40 backdrop-blur-md shadow-sm">
            <History className="w-4 h-4" />
            <span>Pengalaman & Karir</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Perjalanan Karir
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium">
            Jejak profesional dan kontribusi teknis saya dalam industri pengembangan perangkat lunak.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative space-y-8 before:absolute before:inset-0 before:left-5 sm:before:left-1/2 before:-translate-x-px before:h-full before:w-1 before:bg-sky-500">
          {experiences.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}
              >
                {/* Timeline Icon Node with Glow */}
                <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 w-11 h-11 rounded-full border-4 border-slate-200 dark:border-[#0b0f19] bg-white dark:bg-slate-900 shadow-xl flex items-center justify-center overflow-hidden z-10 group-hover:scale-110 transition-transform">
                  <img
                    src={item.logo}
                    alt={item.company}
                    className="w-6 h-6 object-contain rounded-full"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <Briefcase className="w-4 h-4 text-sky-500 hidden group-has-[[style*='display: none']]:block" />
                </div>

                {/* Experience Card */}
                <div className="w-[calc(100%-3.5rem)] sm:w-[calc(50%-2.5rem)] ml-auto sm:ml-0 p-6 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all duration-200">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-bold bg-sky-500/15 text-sky-700 dark:text-sky-400 border border-sky-500/30">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                    </span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                      {item.company}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {item.role}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mb-4 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  {/* Highlights Bullet List */}
                  {item.highlights && (
                    <ul className="space-y-2 mb-4">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
