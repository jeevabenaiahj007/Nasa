import React from 'react';
import { PageId } from '../types';
import { useError } from '../context/ErrorContext';
import { nasaApiService } from '../services/nasaApi';
import {
  Shield,
  Terminal,
  Database,
  Code2,
  Cpu,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Flame,
  WifiOff,
  KeyRound,
  FileWarning,
} from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const { showError } = useError();

  return (
    <div id="about-view-root" className="w-full flex-1 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header Card */}
      <div className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 rounded-2xl backdrop-blur-sm space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase bg-cyan-950 text-cyan-400 border border-cyan-800/50 px-2.5 py-0.5 rounded-full font-bold">
            Project Overview
          </span>
          <span className="text-xs font-mono text-slate-500">
            NASA Space Apps Challenge 2026 Foundation
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          About the 2026 Prototype
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          This web application serves as a clean, modular foundation for our team’s submission to the
          <strong> NASA Space Apps Challenge 2026</strong>. It provides pre-configured scaffolding for
          ingesting official NASA open data feeds, calculating geospatial coordinates, and running scientific analysis with global error handling.
        </p>
      </div>

      {/* Official Disclaimer Card (Mandatory Hackathon Compliance) */}
      <div
        id="official-disclaimer-card"
        className="bg-slate-950/90 border border-amber-500/40 p-6 rounded-2xl flex items-start gap-4 shadow-xl"
      >
        <Shield className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-2 text-xs text-slate-300">
          <h2 className="text-sm font-bold text-amber-300 uppercase tracking-wide">
            NASA Space Apps Hackathon Notice & Non-Affiliation Disclaimer
          </h2>
          <p className="leading-relaxed text-slate-300">
            This project is an independent submission prototype developed by participants for the <strong>NASA International Space Apps Challenge 2026</strong>.
            The final solution and analytical algorithms will be tailored to an official challenge statement upon release.
          </p>
          <p className="text-slate-400 italic">
            This application is not created by, affiliated with, endorsed by, or directly supported by the National Aeronautics and Space Administration (NASA).
            All referenced NASA open datasets, mission names, and logos are properties of NASA and their respective mission partners under US government open data policies.
          </p>
        </div>
      </div>

      {/* Core Architectural Tenets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-800/40 flex items-center justify-center text-cyan-400">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">No Mock Data Policy</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            All dataset specifications and endpoints reference real NASA Earthdata, CMR, GIBS, and POWER open repositories. No synthetic or hallucinated statistics are used.
          </p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-800/40 flex items-center justify-center text-cyan-400">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Isolated Services Layer & Error Handling</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            API endpoints, HTTP error categorization (429, 401, 400, 500), and rate-limit mitigation are strictly encapsulated in <code className="text-cyan-300 font-mono">src/services/nasaApi.ts</code> and wired to a global notification system.
          </p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-800/40 flex items-center justify-center text-cyan-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Challenge Adaptability</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Designed to seamlessly adapt to any 2026 Earth Science, Heliophysics, Planetary, or Climate track as soon as the official challenge statements are unveiled.
          </p>
        </div>
      </div>

      {/* Interactive Error Handling & API Diagnostics Panel */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              API Error Handling & Diagnostics Testbed
            </h2>
          </div>
          <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/70 border border-cyan-800/60 px-2.5 py-1 rounded-md">
            Global ErrorContext Active
          </span>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Test how the application responds to real-world NASA API exceptions (rate limits, spatial validation errors, token expiry, and network drops). Click any trigger below to test the non-intrusive notification toast:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Rate Limit Trigger */}
          <button
            id="test-rate-limit-err-btn"
            onClick={() => nasaApiService.triggerTestError('rate_limit')}
            className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-amber-500/30 hover:border-amber-500/60 rounded-xl text-left flex flex-col gap-1.5 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                Rate Limit (429)
              </span>
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-[11px] text-slate-400 leading-tight">
              Simulates DEMO_KEY quota exhaustion (30 req/hr).
            </p>
          </button>

          {/* Bad Bounds 400 Trigger */}
          <button
            id="test-bad-bounds-err-btn"
            onClick={() => nasaApiService.triggerTestError('bad_params')}
            className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-rose-500/30 hover:border-rose-500/60 rounded-xl text-left flex flex-col gap-1.5 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-300 group-hover:text-rose-200">
                Bad Bounds (400)
              </span>
              <FileWarning className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-[11px] text-slate-400 leading-tight">
              Simulates invalid bounding box coordinates in CMR.
            </p>
          </button>

          {/* Auth 401 Trigger */}
          <button
            id="test-auth-err-btn"
            onClick={() => nasaApiService.triggerTestError('auth')}
            className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-rose-500/30 hover:border-rose-500/60 rounded-xl text-left flex flex-col gap-1.5 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-300 group-hover:text-rose-200">
                Earthdata Auth (401)
              </span>
              <KeyRound className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-[11px] text-slate-400 leading-tight">
              Simulates expired or restricted dataset token.
            </p>
          </button>

          {/* Network Timeout Trigger */}
          <button
            id="test-network-err-btn"
            onClick={() => nasaApiService.triggerTestError('network')}
            className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-cyan-500/30 hover:border-cyan-500/60 rounded-xl text-left flex flex-col gap-1.5 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 group-hover:text-cyan-200">
                Network Timeout (504)
              </span>
              <WifiOff className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-[11px] text-slate-400 leading-tight">
              Simulates connection drop to NASA EOSDIS.
            </p>
          </button>
        </div>
      </div>

      {/* Tech Stack & Developer Quickstart */}
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          Technology Foundation & Development Guide
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* Tech Stack Specifications */}
          <div className="bg-slate-950/70 border border-slate-800 p-5 rounded-xl space-y-3">
            <h3 className="text-xs font-bold text-white uppercase text-slate-400 tracking-wider">
              Core Tech Stack
            </h3>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>Framework:</strong> React 19 + TypeScript (Strict Mode)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>Error Management:</strong> React ErrorContext + Non-Intrusive Toast UI</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>Build Tool:</strong> Vite 6 with instant ESM HMR</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>Styling:</strong> Tailwind CSS v4 + Professional Polish theme</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>Icons:</strong> Lucide React Vector Icons</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>API Keys:</strong> Vite environment variables (<code className="text-cyan-300 font-mono">VITE_NASA_API_KEY</code>)</span>
              </li>
            </ul>
          </div>

          {/* Quickstart Command Reference */}
          <div className="bg-slate-950/70 border border-slate-800 p-5 rounded-xl space-y-3">
            <h3 className="text-xs font-bold text-white uppercase text-slate-400 tracking-wider">
              Local Setup & Execution
            </h3>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 font-mono text-[11px] text-slate-300 space-y-1 overflow-x-auto">
              <p className="text-slate-500"># 1. Install dependencies</p>
              <p className="text-cyan-300">npm install</p>
              <p className="text-slate-500 pt-1"># 2. Configure NASA API Key in .env</p>
              <p className="text-cyan-300">cp .env.example .env</p>
              <p className="text-slate-500 pt-1"># 3. Start local development server</p>
              <p className="text-cyan-300">npm run dev</p>
            </div>
            <p className="text-[11px] text-slate-400">
              Obtain a free NASA Open API key from <a href="https://api.nasa.gov/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">api.nasa.gov</a>.
            </p>
          </div>
        </div>

        {/* CTA to Explore Data */}
        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Ready to explore open science datasets?
          </span>
          <button
            id="about-cta-explore-data"
            onClick={() => onNavigate('explorer')}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-cyan-950/40 transition-all cursor-pointer"
          >
            <span>Explore Dataset Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
