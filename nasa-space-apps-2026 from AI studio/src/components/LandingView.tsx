import React from 'react';
import { PageId } from '../types';
import { Database, MapPin, BarChart3, Info, ArrowRight, Compass, Shield, Cpu, Sparkles } from 'lucide-react';

interface LandingViewProps {
  onNavigate: (page: PageId) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onNavigate }) => {
  return (
    <div id="landing-view-root" className="w-full flex-1 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Top Main Hero Section & Quick Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Hero Card */}
        <div
          id="hero-primary-card"
          className="lg:col-span-7 bg-slate-900/50 border border-slate-800 p-6 sm:p-10 rounded-2xl flex flex-col justify-between relative overflow-hidden backdrop-blur-sm shadow-xl"
        >
          {/* Subtle background grid pattern */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          ></div>

          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-400 text-xs font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              NASA Space Apps 2026 Foundation
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Turning NASA open data into <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]">real-world solutions.</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              A modern, production-grade starter platform engineered for the 2026 Space Apps Challenge.
              Architected with clean modular service layers ready for seamless connection to official NASA Earth science,
              heliophysics, and planetary observation datasets.
            </p>
          </div>

          {/* Action Buttons & Status */}
          <div className="relative z-10 pt-8 flex flex-wrap items-center gap-4">
            <button
              id="hero-explore-data-button"
              onClick={() => onNavigate('explorer')}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3.5 px-7 rounded-xl shadow-lg shadow-cyan-950/50 flex items-center justify-center gap-2.5 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Data</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-open-map-button"
              onClick={() => onNavigate('map')}
              className="bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Interactive Map</span>
            </button>
          </div>

          <div className="relative z-10 pt-6 border-t border-slate-800/80 mt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div>
              Framework: <span className="text-slate-200">React 19 / TypeScript / Vite / Tailwind</span>
            </div>
            <div>
              Target Release: <span className="text-cyan-400 font-semibold">October 2026</span>
            </div>
          </div>
        </div>

        {/* Right Pillar Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
          {/* Pillar 1: Data Explorer */}
          <div
            id="landing-card-explorer"
            onClick={() => onNavigate('explorer')}
            className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl hover:border-cyan-500/40 transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800/50 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-110 transition-transform">
              <Database className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                  NASA Data Explorer
                </h2>
                <span className="text-[10px] font-mono text-cyan-400/80 uppercase">Catalog</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                Curated open datasets from Landsat 9, MODIS, SWOT, SMAP, FIRMS, and NASA POWER ready for querying.
              </p>
            </div>
          </div>

          {/* Pillar 2: Geospatial Map */}
          <div
            id="landing-card-map"
            onClick={() => onNavigate('map')}
            className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl hover:border-cyan-500/40 transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800/50 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-110 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                  Geospatial Interactive Map
                </h2>
                <span className="text-[10px] font-mono text-cyan-400/80 uppercase">Coordinates</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                Select precise coordinates, calculate bounding boxes, and prepare GIBS WMS tile overlays.
              </p>
            </div>
          </div>

          {/* Pillar 3: Analysis Pipeline */}
          <div
            id="landing-card-analysis"
            onClick={() => onNavigate('analysis')}
            className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl hover:border-cyan-500/40 transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800/50 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                  Mission Analysis Suite
                </h2>
                <span className="text-[10px] font-mono text-cyan-400/80 uppercase">Inference</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                Standardized observation, environmental telemetry, risk assessment, and AI insight modules.
              </p>
            </div>
          </div>

          {/* Prototype Notice Box */}
          <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-xl flex items-center gap-3">
            <Shield className="w-5 h-5 text-slate-500 shrink-0" />
            <p className="text-[11px] text-slate-400 leading-normal">
              <strong className="text-slate-300">Space Apps 2026 Prototype Notice:</strong> Built strictly with real NASA dataset specifications. No mock responses or simulated data.
            </p>
          </div>
        </div>
      </div>

      {/* Challenge Readiness Architecture Strip */}
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            Hackathon Development Workflow
          </h2>
          <span className="text-xs font-mono text-cyan-400">Step 1 of 4: Starter Foundation Active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950/60 border border-cyan-500/40 p-4 rounded-xl space-y-1 relative">
            <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center mb-2">
              01
            </div>
            <h3 className="text-xs font-bold text-white">Starter Foundation</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Modular UI, typed service abstractions, and real NASA dataset architecture ready.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-slate-800/80 p-4 rounded-xl space-y-1 opacity-80">
            <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 text-xs font-mono font-bold flex items-center justify-center mb-2">
              02
            </div>
            <h3 className="text-xs font-bold text-slate-200">Challenge Announcement</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Select your specific 2026 Space Apps challenge track (e.g. Earth, Oceans, Climate, Space).
            </p>
          </div>

          <div className="bg-slate-950/40 border border-slate-800/80 p-4 rounded-xl space-y-1 opacity-80">
            <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 text-xs font-mono font-bold flex items-center justify-center mb-2">
              03
            </div>
            <h3 className="text-xs font-bold text-slate-200">API & Data Binding</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Plug the designated NASA CMR / GIBS endpoints directly into <code className="text-cyan-400">src/services/nasaApi.ts</code>.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-slate-800/80 p-4 rounded-xl space-y-1 opacity-80">
            <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 text-xs font-mono font-bold flex items-center justify-center mb-2">
              04
            </div>
            <h3 className="text-xs font-bold text-slate-200">Solution Deployment</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Deliver interactive dashboards, analysis charts, and project submission video.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
