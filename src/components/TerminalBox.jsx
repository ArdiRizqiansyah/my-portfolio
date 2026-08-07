import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, Check, Play, Code, FileCode, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function TerminalBox() {
  const [activeTab, setActiveTab] = useState('Profile.js');
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState(null);

  const tabs = [
    { name: 'Profile.js', icon: FileCode },
    { name: 'Stack.json', icon: Code },
  ];

  const codeSnippets = {
    'Profile.js': `const developer = {
  name: "${personalInfo.name}",
  role: "${personalInfo.role}",
  experience: "${personalInfo.experienceYears}+ Years",
  location: "${personalInfo.location}",
  status: "${personalInfo.status}",
  specialties: [
    "PHP / Laravel 11",
    "JavaScript / React.js",
    "Relational Database (MySQL)",
    "API & Microservices Architecture"
  ]
};

console.log("Welcome to Ardi's Portfolio!");`,
    'Stack.json': `{
  "core_stack": ["Laravel", "React.js", "MySQL"],
  "frontend": ["Tailwind CSS", "Bootstrap", "JavaScript ES6+"],
  "backend": ["PHP 8.x", "Laravel", "CodeIgniter 3"],
  "tools": ["Docker", "Git", "GitHub", "VS Code"]
}`,
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput(null);
    setTimeout(() => {
      setIsRunning(false);
      setOutput("✓ Process finished with status 0: Fullstack Developer ready for deployment!");
    }, 800);
  };

  return (
    <div className="w-full rounded-2xl bg-slate-900 border-2 border-slate-800 shadow-2xl overflow-hidden font-mono text-xs text-slate-200">
      {/* IDE Top Window Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>

        {/* IDE Tabs */}
        <div className="flex items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.name;
            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-sky-400 border-t-2 border-sky-500'
                    : 'text-slate-500 hover:text-slate-300 bg-slate-950'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* IDE Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            aria-label="Run Code"
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors text-[11px]"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isRunning ? 'Running...' : 'Run'}</span>
          </button>
          <button
            onClick={handleCopyCode}
            aria-label="Copy Code"
            className="p-1 rounded text-slate-400 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Code Editor Window */}
      <div className="p-4 overflow-x-auto min-h-[220px] max-h-[300px] leading-relaxed select-text">
        <pre className="text-slate-300">
          <code>
            {codeSnippets[activeTab].split('\n').map((line, idx) => (
              <div key={idx} className="flex">
                <span className="w-8 select-none text-slate-600 text-right pr-4 shrink-0">{idx + 1}</span>
                <span className="flex-1">{line}</span>
              </div>
            ))}
          </code>
        </pre>

        {/* Live Output Log */}
        {output && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{output}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
