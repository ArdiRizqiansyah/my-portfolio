import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Logo & Copyright */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {personalInfo.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                &copy; {new Date().getFullYear()} All rights reserved. Built with Vite & React.
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#hero" className="hover:text-slate-900 dark:hover:text-white transition-colors">Beranda</a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">Keahlian</a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Proyek</a>
            <a href="#experience" className="hover:text-slate-900 dark:hover:text-white transition-colors">Pengalaman</a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Kontak</a>
          </div>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>
      </div>
    </footer>
  );
}
