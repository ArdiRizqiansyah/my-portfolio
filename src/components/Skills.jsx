import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Layout, Server, Database } from 'lucide-react';
import { skills } from '../data/portfolioData';

const categories = [
  { name: 'Semua', icon: Layers },
  { name: 'Frontend', icon: Layout },
  { name: 'Backend', icon: Server },
  { name: 'Database & Tools', icon: Database },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredSkills = selectedCategory === 'Semua'
    ? skills
    : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative isolate-section py-24 bg-slate-100/70 dark:bg-[#0b0f19] border-b border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Soft & Subtle Dot Matrix Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 backdrop-blur-md shadow-sm">
            <Cpu className="w-4 h-4" />
            <span>Tech Stack & Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Keahlian & Teknologi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium">
            Ekosistem teknologi dan perangkat lunak yang saya kuasai untuk membangun aplikasi berbasis web modern.
          </p>
        </div>

        {/* Enhanced Modern Category Filter Bar */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex flex-wrap items-center justify-center p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md gap-1.5 backdrop-blur-md">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-colors duration-200 ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-slate-900 dark:bg-sky-500 rounded-xl shadow-md -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious Horizontal Skill Cards Grid (Generous Gaps & Padding) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 dark:hover:border-sky-500/50 shadow-sm hover:shadow-xl transition-all duration-200 flex items-center gap-4.5"
              >
                {/* Tech Icon Container */}
                <div className="w-13 h-13 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 p-3 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200 shadow-sm">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-7 h-7 object-contain"
                    loading="lazy"
                  />
                </div>

                {/* Tech Name & Tagline */}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors truncate">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0 border border-slate-200/50 dark:border-slate-700/50">
                      {skill.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-1">
                    {skill.tagline}
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
