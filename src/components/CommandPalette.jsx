import { useEffect, useState } from 'react';
import { Search, FolderGit2, CheckSquare, Rocket, Terminal, X, Sparkles, Command } from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, onOpen, onSelectTab }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          onOpen();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onOpen]);

  if (!isOpen) return null;

  const commands = [
    { id: 'overview', title: 'Go to Overview Dashboard', icon: Terminal, action: () => { onSelectTab('overview'); onClose(); } },
    { id: 'projects', title: 'View Active Projects (4)', icon: FolderGit2, action: () => { onSelectTab('projects'); onClose(); } },
    { id: 'tasks', title: 'Check Pending Tasks (18)', icon: CheckSquare, action: () => { onSelectTab('tasks'); onClose(); } },
    { id: 'deployments', title: 'Inspect Live Deployments (6)', icon: Rocket, action: () => { onSelectTab('deployments'); onClose(); } },
    { id: 'easter-egg', title: 'Easter Egg: Enable Developer Turbo Mode ⚡', icon: Sparkles, action: () => { alert('⚡ DevFlow Developer Mode activated! Turbo charging your dev loop.'); onClose(); } },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/40 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-slate-100 py-3">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            type="text"
            className="w-full text-slate-800 placeholder-slate-400 bg-transparent outline-none text-sm font-medium"
            placeholder="Type a command or search workspace... (Esc to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search workspace commands"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-sm">
              No workspace commands found for "{query}"
            </div>
          ) : (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 rounded-md bg-slate-100 text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{cmd.title}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono bg-slate-100 px-2 py-0.5 rounded group-hover:bg-slate-200 text-slate-600">
                    Jump
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-1 font-mono">
            <Command className="w-3 h-3" />
            <span>DevFlow Quick Actions</span>
          </div>
          <span>Tip: Click logo 3 times for Easter Egg</span>
        </div>
      </div>
    </div>
  );
}
