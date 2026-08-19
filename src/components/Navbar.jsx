import { useState } from 'react';
import { Layers, Menu, X, Command, Sparkles } from 'lucide-react';
import GithubIcon from './GithubIcon';


export default function Navbar({ onOpenCommandPalette }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [easterEggActive, setEasterEggActive] = useState(false);

  const handleLogoClick = () => {
    const nextCount = logoClickCount + 1;
    setLogoClickCount(nextCount);
    if (nextCount >= 3) {
      setEasterEggActive(true);
      setLogoClickCount(0);
      setTimeout(() => setEasterEggActive(false), 4000);
    }
  };

  const navLinks = [
    { label: 'Product', href: '#product' },
    { label: 'Features', href: '#features' },
    { label: 'Workflow', href: '#workflow' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-50/85 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <a
            href="#"
            onClick={handleLogoClick}
            className="flex items-center space-x-2.5 group focus:outline-none"
            title="DevFlow — Click 3 times for Easter Egg!"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white shadow-sm group-hover:bg-slate-800 transition-colors">
              <Layers className="w-4 h-4 text-emerald-400 group-hover:scale-105 transition-transform" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900 flex items-center space-x-1.5">
              <span>DevFlow</span>
              {easterEggActive && (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-100 text-amber-800 border border-amber-300 animate-pulse">
                  <Sparkles className="w-3 h-3 mr-0.5" /> Turbo
                </span>
              )}
            </span>
          </a>

          {/* Command Palette Trigger Pill */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 text-xs text-slate-500 bg-slate-200/60 hover:bg-slate-200 hover:text-slate-800 rounded-md transition-colors border border-slate-300/50"
            title="Quick Action Palette"
            aria-label="Open Command Palette (Control+K)"
          >
            <Command className="w-3 h-3" />
            <span className="font-mono text-[11px]">⌘K</span>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-slate-900 transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-slate-900 after:absolute after:bottom-0 after:left-0 after:transition-all"
            >
              {link.label}
            </a>
          ))}
          
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="#product"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm hover:shadow transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded-md"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-slate-50 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 px-3 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center space-x-2 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 px-3 rounded-md transition-colors"
          >
            <GithubIcon className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <div className="pt-2 border-t border-slate-200">
            <a
              href="#product"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center px-4 py-2.5 text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      )}

      {/* Easter Egg Banner Notification */}
      {easterEggActive && (
        <div className="bg-slate-900 text-white text-xs font-mono text-center py-1.5 px-4 flex items-center justify-center space-x-2 border-b border-slate-800 animate-in fade-in duration-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>DevFlow Easter Egg Unlocked: You found Developer Mode! (Tip: Press Ctrl+K anytime)</span>
        </div>
      )}
    </header>
  );
}
