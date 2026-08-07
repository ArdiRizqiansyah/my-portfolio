import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Linkedin, Github, MessageSquare, ExternalLink, MapPin, Clock, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative isolate-section py-24 border-t border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/80 dark:bg-[#0a0d14]">
      {/* Subtle & Soft Background Crosshair Pattern */}
      <div className="absolute inset-0 bg-crosshair-pattern mask-radial-fade opacity-40 pointer-events-none z-0" />

      {/* Radiant Ambient Glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-sky-500/10 dark:bg-sky-500/15 blur-[140px] rounded-full pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 backdrop-blur-md shadow-sm">
            <MessageSquare className="w-4 h-4" />
            <span>Hubungi Saya</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Mari Berkolaborasi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium">
            Apakah Anda memiliki tawaran pekerjaan, proyek menarik, atau sekadar ingin berdiskusi? Silakan hubungi saya melalui kanal langsung di bawah ini.
          </p>
        </div>

        {/* 2x2 Clean Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Direct Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between space-y-6"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20">
                <Mail className="w-6 h-6" />
              </div>
              
              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Direct</p>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white break-all">
                {personalInfo.socials.email}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Kirim pesan langsung via aplikasi mail Anda
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Kirim Email Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 2: LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg hover:border-sky-500/40 dark:hover:border-sky-500/40 transition-all duration-200 flex flex-col justify-between space-y-6 group"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20 group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
                Profesional
              </span>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">LinkedIn</p>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Ardi Rizqiansyah
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Koneksi jejaring profesional & riwayat karir
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Kunjungi Profil LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 3: GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between space-y-6 group"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center border border-slate-200 dark:border-slate-700 group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Kode Sumber
              </span>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">GitHub Repositori</p>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                @ArdiRizqiansyah
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Eksplorasi repositori proyek & kontribusi open-source
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Lihat Repositori GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 4: Location & Responsiveness */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between space-y-6"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Clock className="w-6 h-6" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Respons Cepat</span>
              </span>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Lokasi & Ketersediaan</p>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-500" />
                <span>{personalInfo.location}</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Terbuka untuk posisi Full-time, Contract, maupun Freelance
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href={`mailto:${personalInfo.socials.email}?subject=Diskusi%20Proyek`}
                className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Mulai Diskusi Proyek</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
