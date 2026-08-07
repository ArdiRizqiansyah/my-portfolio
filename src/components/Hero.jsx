import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ArrowRight, Github, Linkedin, Mail, MapPin, Briefcase, Terminal, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import TerminalBox from './TerminalBox';

const roles = [
  'Fullstack Web Developer',
  'Laravel & PHP Specialist',
  'React.js Frontend Engineer',
  'Database Architect'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative isolate-section pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0a0d14]">
      
      {/* Background Crosshair Grid Pattern Layer */}
      <div className="absolute inset-0 bg-crosshair-pattern mask-radial-fade opacity-40 pointer-events-none z-0" />

      {/* Radiant Ambient Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-sky-400/20 dark:bg-sky-500/25 blur-[130px] rounded-full pointer-events-none z-0"
      />

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Technical Frame Corner Brackets */}
        <div className="hidden sm:block absolute -top-4 -left-2 w-6 h-6 border-t-2 border-l-2 border-sky-500/60 dark:border-sky-400/60" />
        <div className="hidden sm:block absolute -top-4 -right-2 w-6 h-6 border-t-2 border-r-2 border-sky-500/60 dark:border-sky-400/60" />

        {/* Technical Watermark Header */}
        <div className="hidden sm:flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-8 border-b border-slate-200 dark:border-slate-800 pb-3 bg-white/70 dark:bg-slate-900/70 p-2.5 rounded-lg backdrop-blur-sm shadow-sm">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span className="font-semibold tracking-wider">PORTFOLIO // FULLSTACK_DEVELOPER</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/30 font-bold">
              SYSTEM: ACTIVE
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 w-fit backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Title & Role Switcher */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest font-extrabold text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Halo 👋, Saya</span>
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                {personalInfo.name}
              </h1>
              
              {/* Dynamic Role Cycling Animation */}
              <div className="h-9 sm:h-10 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={roles[roleIndex]}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent"
                  >
                    {roles[roleIndex]}
                  </motion.h2>
                </AnimatePresence>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {personalInfo.bio}
            </p>

            {/* Quick Stat Badges */}
            <div className="flex flex-wrap gap-3 pt-1">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-sm">
                <Briefcase className="w-4 h-4 text-sky-500" />
                <span>Pengalaman {personalInfo.experienceYears}+ Tahun</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-sm">
                <MapPin className="w-4 h-4 text-sky-500" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="relative group overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-600 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 w-1/2 bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000" />
                <span>Lihat Proyek Saya</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personalInfo.cvLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all shadow-sm hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-slate-500" />
                <span>Unduh CV</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hubungi:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${personalInfo.socials.email}`}
                  aria-label="Email Contact"
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Code Terminal Sandbox + Photo Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col space-y-4"
          >
            {/* Interactive Live Code Sandbox IDE Box */}
            <TerminalBox />

            {/* Developer Profile Banner Card */}
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex items-center gap-4">
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {personalInfo.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  Fullstack Web Developer (Laravel & React.js)
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                Verified
              </span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
