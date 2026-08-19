import { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, CheckSquare, Rocket, Activity, Sparkles } from 'lucide-react';

const FEATURE_LIST = [
  {
    id: 'projects',
    icon: FolderGit2,
    title: 'Projects',
    headline: 'Keep every project organized from first commit to final deployment.',
    description: 'Link GitHub repositories directly into unified workspace cards. Monitor branches, pull requests, and commit frequency without switching browser tabs.',
    highlightColor: 'bg-blue-50 text-blue-600 border-blue-200',
    tag: 'Git Integrated',
    demoCode: 'git checkout main && devflow status'
  },
  {
    id: 'tasks',
    icon: CheckSquare,
    title: 'Tasks',
    headline: 'Turn ideas into focused, trackable work without unnecessary complexity.',
    description: 'Streamlined task management designed for developers. Keyboard shortcuts, branch linking, and Markdown descriptions keep your workflow in high gear.',
    highlightColor: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    tag: 'Linear-Style Simplicity',
    demoCode: 'devflow task create "Fix PKCE auth bug"'
  },
  {
    id: 'deployments',
    icon: Rocket,
    title: 'Deployments',
    headline: "See what shipped, when it shipped, and what's moving next.",
    description: 'Consolidate Vercel, AWS, Cloudflare, or Docker build signals into one live pipeline timeline. Instantly verify environment health and release tags.',
    highlightColor: 'bg-purple-50 text-purple-600 border-purple-200',
    tag: 'Live CI/CD Pipelines',
    demoCode: 'devflow deploy --env production'
  },
  {
    id: 'activity',
    icon: Activity,
    title: 'Activity',
    headline: 'Understand what changed across your workspace at a glance.',
    description: 'A unified activity feed aggregating commit merges, task updates, deploy failures, and team PR reviews in real-time.',
    highlightColor: 'bg-amber-50 text-amber-600 border-amber-200',
    tag: 'Unified Audit Stream',
    demoCode: 'devflow log --workspace engineering'
  }
];

export default function Features() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="features" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/5 text-slate-700 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Built for how engineers actually work.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            No bloat, no complex onboarding. Four essential tools engineered to work together seamlessly.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURE_LIST.map((feat, idx) => {
            const Icon = feat.icon;
            const isHovered = hoveredIndex === idx;

            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`bg-white rounded-2xl p-6 sm:p-8 border transition-all duration-200 relative flex flex-col justify-between ${
                  isHovered
                    ? 'border-slate-400 shadow-lg -translate-y-1'
                    : 'border-slate-200 shadow-xs'
                }`}
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-xl border ${feat.highlightColor} transition-all`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                      {feat.tag}
                    </span>
                  </div>

                  {/* Title & Headline */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 mb-3 leading-snug">
                    "{feat.headline}"
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                    {feat.description}
                  </p>
                </div>

                {/* Minimalist Developer Terminal Snippet Box */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="bg-slate-900 rounded-lg p-3 text-xs font-mono text-slate-300 flex items-center justify-between">
                    <span className="text-slate-400">$ <span className="text-emerald-400">{feat.demoCode}</span></span>
                    <span className="text-[10px] text-slate-500 font-sans">CLI Ready</span>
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
