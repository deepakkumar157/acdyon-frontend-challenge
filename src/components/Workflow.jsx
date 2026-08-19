import { motion } from 'framer-motion';
import { Compass, Code2, Send, CheckCircle2 } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Plan',
    tagline: 'Organize projects and define the work.',
    description: 'Create focused project spaces, map technical requirements, and define clear deliverables before opening your IDE.',
    icon: Compass,
    detail: 'GitHub repo linking • Backlog priority • Spec documents',
    color: 'border-blue-500 bg-blue-50/50 text-blue-700'
  },
  {
    num: '02',
    title: 'Build',
    tagline: 'Track tasks while you develop.',
    description: 'Move through tasks with keyboard shortcuts. DevFlow automatically maps commits and branches to open tasks as you write code.',
    icon: Code2,
    detail: 'Auto branch tracking • Live PR status • Markdown notes',
    color: 'border-emerald-500 bg-emerald-50/50 text-emerald-700'
  },
  {
    num: '03',
    title: 'Ship',
    tagline: 'Monitor deployments and activity.',
    description: 'Watch build pipelines succeed in real-time. Know exactly what code is live across staging and production environments.',
    icon: Send,
    detail: 'Instant deployment logs • Environment health • Rollback alerts',
    color: 'border-purple-500 bg-purple-50/50 text-purple-700'
  }
];

export default function Workflow() {

  return (
    <section id="workflow" className="py-20 md:py-28 bg-white border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-4">
            <span>THE DEVFLOW LOOP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Three simple steps to calm releases.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            A frictionless loop designed to keep your engineering flow uninterrupted from concept to production.
          </p>
        </div>

        {/* 3 Steps Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          
          {/* Connector line for large screens */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-slate-200 -translate-y-6 z-0" />

          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50/90 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs relative z-10 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Step Number & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold font-mono text-slate-900">
                      {step.num}
                    </span>
                    <div className={`p-2.5 rounded-xl border ${step.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 mb-3">
                    {step.tagline}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Sub-features checklist */}
                <div className="pt-4 border-t border-slate-200/80">
                  <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{step.detail}</span>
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
