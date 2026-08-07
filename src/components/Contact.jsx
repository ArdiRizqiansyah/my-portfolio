import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, MapPin, Copy, Check, ExternalLink, Send, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative isolate-section py-24 bg-slate-50 dark:bg-[#0a0d14] border-b border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Background Crosshair Grid Pattern Layer */}
      <div className="absolute inset-0 bg-crosshair-pattern mask-radial-fade opacity-30 pointer-events-none z-0" />

      {/* Radiant Ambient Glow Orb */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-sky-500/10 dark:bg-sky-500/15 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Toast Notification for 1-Click Email Copy */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-2xl flex items-center gap-2 border border-emerald-400/40 backdrop-blur-md"
          >
            <Check className="w-4 h-4" />
            <span>Alamat email berhasil disalin ke clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 backdrop-blur-md shadow-sm">
            <Send className="w-4 h-4" />
            <span>Hubungi Saya</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Mari Berkolaborasi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium">
            Apakah Anda memiliki proyek menarik, penawaran posisi, atau ingin berdiskusi seputar pengembangan web?
          </p>
        </div>

        {/* Balanced 3-Column Direct Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Direct Email Card with 1-Click Copy & Direct Mailto */}
          <motion.div
            whileHover={{ y: -4 }}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Email Langsung
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Kirim pesan langsung ke inbox email saya
                </p>
              </div>
              <p className="text-xs font-bold text-sky-600 dark:text-sky-400 truncate">
                {personalInfo.socials.email}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleCopyEmail}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin!' : 'Salin Email'}</span>
              </button>
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="p-2.5 rounded-xl bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-sm"
                aria-label="Kirim Email"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* LinkedIn card commented out per user request
          <motion.div
            whileHover={{ y: -4 }}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300 flex flex-col justify-between space-y-5"
          >
            ...
          </motion.div>
          */}

          {/* Card 2: GitHub Profile */}
          <motion.div
            whileHover={{ y: -4 }}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  GitHub Repository
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lihat *source code* proyek dan kontribusi saya
                </p>
              </div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                github.com/ArdiRizqiansyah
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm"
              >
                <span>Buka GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 3: Location & Availability Info */}
          <motion.div
            whileHover={{ y: -4 }}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Lokasi & Ketersediaan
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Terbuka untuk pekerjaan Remote & On-site
                </p>
              </div>
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{personalInfo.location} • {personalInfo.status}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
                Waktu Respon: &lt; 24 Jam
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
