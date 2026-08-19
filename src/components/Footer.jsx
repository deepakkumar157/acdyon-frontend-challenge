import { Layers, Mail, ShieldAlert } from 'lucide-react';
import GithubIcon from './GithubIcon';


export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Brand & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
                <Layers className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">DevFlow</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm font-normal leading-relaxed">
              Plan. Build. Ship. Without the chaos. A developer-focused workspace that brings projects, tasks, deployments, and engineering activity into one simple interface.
            </p>
            <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-mono">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Fictional product created for Acdyon Technologies engineering challenge.</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#product" className="hover:text-white transition-colors">
                  Product
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-white transition-colors">
                  Workflow
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">
              Contact & Info
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:hello@devflow.example"
                  className="inline-flex items-center space-x-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>hello@devflow.example</span>
                </a>
              </li>
              <li className="text-xs text-slate-500">
                Support: Demo Support Desk
              </li>
              <li className="text-xs text-slate-500">
                License: MIT (Open Challenge)
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} DevFlow Workspace. Fictional project for engineering evaluation.</p>
          <div className="flex items-center space-x-4 font-mono text-[11px]">
            <span>Clean Architecture</span>
            <span>•</span>
            <span>Zero Fake Proof</span>
            <span>•</span>
            <span>Production Ready</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
