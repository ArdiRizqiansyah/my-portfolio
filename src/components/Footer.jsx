import React from 'react';
import { FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-10 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Brand Logo & Copyright */}
          <div className="flex items-center gap-3">
            <img
              src="/favicon.svg"
              alt="Ardi.dev Logo"
              className="w-8 h-8 rounded-lg shadow-sm"
            />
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
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <a href="#hero" className="hover:text-slate-900 dark:hover:text-white transition-colors">Beranda</a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">Keahlian</a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Proyek</a>
            <a href="#experience" className="hover:text-slate-900 dark:hover:text-white transition-colors">Pengalaman</a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Kontak</a>
            <a
              href="/cv-ats.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-bold hover:underline"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Format CV ATS</span>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
