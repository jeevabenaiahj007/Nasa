import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="app-global-footer"
      className="h-10 bg-slate-950 border-t border-slate-800/80 px-4 sm:px-8 flex items-center justify-between shrink-0 text-[11px] text-slate-400 font-medium z-30"
    >
      <div className="flex items-center space-x-2 truncate">
        <span className="text-slate-300 font-mono">NASA Space Apps Challenge 2026</span>
        <span className="text-slate-600">//</span>
        <span className="text-slate-500 font-mono hidden sm:inline">v0.1.0-starter-alpha</span>
      </div>

      <div className="flex items-center space-x-4 shrink-0 font-mono text-[10px]">
        <div className="flex items-center space-x-1.5">
          <span className="text-slate-500 hidden md:inline">Open Data Framework:</span>
          <span className="text-emerald-400 uppercase font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Operational
          </span>
        </div>
        <span className="w-1 h-1 bg-slate-700 rounded-full hidden sm:inline"></span>
        <span className="text-slate-400 hidden sm:inline">
          Architecture: <span className="text-cyan-400">Modular API Layer</span>
        </span>
      </div>
    </footer>
  );
};
