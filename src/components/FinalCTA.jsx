import { motion } from 'framer-motion';
import { ArrowRight, Layers, Terminal } from 'lucide-react';

export default function FinalCTA({ onOpenCommandPalette }) {
  return (
    <section className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="bg-slate-800/80 rounded-3xl p-8 sm:p-14 border border-slate-700/80 shadow-2xl backdrop-blur-sm"
        >
          {/* Logo Mark */}
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Layers className="w-6 h-6 text-emerald-400" />
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Your next release deserves a calmer workspace.
          </h2>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            Bring projects, tasks, and deployments together with DevFlow.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#product"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl shadow-lg hover:shadow-xl transition-all group"
            >
              <span>Start Building</span>
              <ArrowRight className="w-5 h-5 ml-2 text-slate-900 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-900 border border-slate-700 rounded-xl transition-all font-mono text-sm"
            >
              <Terminal className="w-4 h-4 mr-2 text-emerald-400" />
              <span>Press ⌘K for Commands</span>
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700/60 text-xs font-mono text-slate-400 flex flex-wrap items-center justify-center gap-4">
            <span>Free for individuals</span>
            <span>•</span>
            <span>No credit card required</span>
            <span>•</span>
            <span>Local & cloud sync</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
