import { motion } from 'framer-motion';
import { ArrowRight, Terminal, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Hero({ onExploreWorkspace }) {
  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden bg-slate-50 border-b border-slate-200/60">
      {/* Background Dot Pattern Accent */}
      <div className="absolute inset-0 bg-dot-pattern opacity-60 pointer-events-none" />
      
      {/* Glow highlight subtle bg backdrop (tasteful slate glow) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-slate-200/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Hero Top Content Block */}
        <div className="max-w-3xl mx-auto text-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 border border-slate-900/10 text-xs font-semibold text-slate-800 mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-slate-700">DEVFLOW 1.0</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-normal">The Unified Developer Workspace</span>
          </motion.div>

          {/* Primary Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6"
          >
            Plan. Build. Ship. <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
              Without the chaos.
            </span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal mb-8 max-w-2xl mx-auto"
          >
            DevFlow gives developers one focused workspace for projects, tasks, deployments, and everything in between.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10"
          >
            <a
              href="#product"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm hover:shadow-md transition-all group"
            >
              <span>Start Building</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              type="button"
              onClick={onExploreWorkspace}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-slate-700 bg-white hover:bg-slate-100 hover:text-slate-900 border border-slate-300 rounded-xl shadow-xs transition-all"
            >
              <Terminal className="w-4 h-4 mr-2 text-slate-500" />
              <span>Explore the Workspace</span>
            </button>
          </motion.div>

          {/* Key Value Props Pill Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium"
          >
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Git & CI/CD Native</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Zero Context Switching</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Local-First Performance</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
