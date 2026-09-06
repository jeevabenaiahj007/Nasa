import React, { useState } from 'react';
import { PageId } from '../types';
import { Menu, X, Database, MapPin, BarChart3, Info, Home, Terminal, Sparkles } from 'lucide-react';

interface NavigationProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explorer', label: 'Data Explorer', icon: Database },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <nav
      id="main-navigation-bar"
      className="h-16 border-b border-slate-800 px-4 sm:px-8 flex items-center justify-between bg-slate-900/60 backdrop-blur-md sticky top-0 z-40 shrink-0"
    >
      {/* Brand Identity */}
      <div
        id="nav-brand-container"
        className="flex items-center space-x-3 cursor-pointer group"
        onClick={() => onNavigate('home')}
      >
        <div
          id="nav-brand-logo"
          className="w-9 h-9 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.45)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.65)] transition-all"
        >
          <svg className="w-5 h-5 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-lg sm:text-xl tracking-tight text-white leading-none">
            NASA <span className="text-cyan-400">Space Apps 2026</span>
          </span>
          <span className="text-[10px] text-slate-400 font-mono tracking-wider mt-0.5">OPEN DATA STARTER</span>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <div id="desktop-nav-links" className="hidden md:flex items-center space-x-1 lg:space-x-4 text-sm font-medium">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.15)] font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right Telemetry Badge & Mobile Menu Trigger */}
      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 bg-slate-950/70 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-slate-400">Challenge Status:</span>
          <span className="text-cyan-400 font-bold">2026 Ready</span>
        </div>

        {/* Mobile menu button */}
        <button
          id="mobile-menu-toggle-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden absolute top-16 left-0 right-0 bg-slate-950 border-b border-slate-800 p-4 space-y-2 shadow-2xl z-50 backdrop-blur-lg"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-950/50 border border-cyan-500/40 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-850'
                }`}
              >
                <Icon className="w-5 h-5 text-cyan-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span>NASA Space Apps 2026 Foundation</span>
            <span className="text-emerald-400 font-bold">Prototype</span>
          </div>
        </div>
      )}
    </nav>
  );
};
