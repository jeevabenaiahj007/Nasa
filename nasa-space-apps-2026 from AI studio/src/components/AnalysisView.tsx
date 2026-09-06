import React, { useState } from 'react';
import { GeoCoordinate, AnalysisMetric } from '../types';
import { BarChart3, Activity, AlertTriangle, Sparkles, Database, Terminal, CheckCircle2, Clock, RefreshCw, Cpu, Layers } from 'lucide-react';

interface AnalysisViewProps {
  coordinates: GeoCoordinate;
  onNavigateToExplorer?: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({
  coordinates,
  onNavigateToExplorer,
}) => {
  const [pipelineActive, setPipelineActive] = useState<boolean>(false);

  const formattedLat = `${Math.abs(coordinates.lat).toFixed(4)}° ${coordinates.lat >= 0 ? 'N' : 'S'}`;
  const formattedLng = `${Math.abs(coordinates.lng).toFixed(4)}° ${coordinates.lng >= 0 ? 'E' : 'W'}`;

  // 4 Core Required Analysis Metric Cards labeled "Awaiting NASA data"
  const analysisCards: AnalysisMetric[] = [
    {
      id: 'observation-card',
      title: 'Observation Metric',
      category: 'observation',
      status: 'Awaiting NASA data',
      statusColor: 'cyan',
      description: 'Multispectral band reflectance and optical radiometric telemetry for the targeted ground coordinate.',
      targetDataset: 'Landsat 9 C2L2 Surface Reflectance / Sentinel-2',
      expectedUnits: 'Normalized Surface Reflectance (SR_B1..B7)',
      apiHookLocation: 'src/services/nasaApi.ts -> queryCmrGranules()',
      placeholderValue: 'Awaiting NASA data',
    },
    {
      id: 'environmental-card',
      title: 'Environmental Condition',
      category: 'environmental',
      status: 'Awaiting NASA data',
      statusColor: 'cyan',
      description: 'Climatological ground surface temperature, atmospheric humidity, and soil moisture index.',
      targetDataset: 'NASA POWER Climatology / MOD11A1 Land Surface Temp / SMAP',
      expectedUnits: 'Kelvin / °C / volumetric fraction (m³/m³)',
      apiHookLocation: 'src/services/nasaApi.ts -> buildPowerApiUrl()',
      placeholderValue: 'Awaiting NASA data',
    },
    {
      id: 'risk-card',
      title: 'Risk Assessment',
      category: 'risk',
      status: 'Pending input',
      statusColor: 'rose',
      description: 'Hazard probability index calculated from thermal anomalies, natural event alerts, or flood vectors.',
      targetDataset: 'NASA FIRMS Active Fires / EONET Natural Events v3',
      expectedUnits: 'Categorical Risk Index [Nominal / Elevated / Critical]',
      apiHookLocation: 'src/services/nasaApi.ts -> queryEonetEvents()',
      placeholderValue: 'Pending input',
    },
    {
      id: 'ai-insight-card',
      title: 'AI Insight & Inference',
      category: 'aiInsight',
      status: 'Model pipeline ready',
      statusColor: 'emerald',
      description: 'Synthesized neural feature classification, anomaly detection, and predictive scenario modeling.',
      targetDataset: 'Custom Model Inference Pipeline / Gemini Server API',
      expectedUnits: 'Confidence Score [0.00 – 1.00] & Analytical Summary',
      apiHookLocation: 'server/analysisPipeline.ts (or client inference service)',
      placeholderValue: 'Model pipeline ready',
    },
  ];

  return (
    <div id="analysis-view-root" className="w-full flex-1 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header & Target Coordinates Context */}
      <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase bg-cyan-950 text-cyan-400 border border-cyan-800/50 px-2.5 py-0.5 rounded-full font-bold">
              Mission Analysis Suite
            </span>
            <span className="text-xs font-mono text-slate-500">
              NASA 2026 Analytical Foundation
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Mission Data Analysis
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Standardized 4-pillar analysis dashboard. All values are explicitly awaiting official challenge dataset ingestion.
          </p>
        </div>

        {/* Selected Target Coordinates Badge */}
        <div className="bg-slate-950/80 border border-slate-750 p-3.5 rounded-xl font-mono text-xs text-slate-300 space-y-1 shrink-0">
          <div className="text-[10px] uppercase text-slate-500 font-bold flex items-center justify-between gap-4">
            <span>Target Coordinates</span>
            <span className="text-cyan-400">WGS84</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-400">LAT: <strong className="text-cyan-300">{formattedLat}</strong></span>
            <span className="text-slate-400">LNG: <strong className="text-cyan-300">{formattedLng}</strong></span>
          </div>
        </div>
      </div>

      {/* 4 Required Analysis Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {analysisCards.map((card) => {
          const isAwaiting = card.status === 'Awaiting NASA data';
          const isPending = card.status === 'Pending input';
          const isReady = card.status === 'Model pipeline ready';

          return (
            <div
              key={card.id}
              id={`analysis-card-${card.category}`}
              className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg"
            >
              <div className="space-y-3">
                {/* Header & Status Indicator */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {card.category === 'observation' && <Activity className="w-4 h-4 text-cyan-400" />}
                    {card.category === 'environmental' && <Layers className="w-4 h-4 text-cyan-400" />}
                    {card.category === 'risk' && <AlertTriangle className="w-4 h-4 text-rose-400" />}
                    {card.category === 'aiInsight' && <Sparkles className="w-4 h-4 text-emerald-400" />}
                    <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                      {card.title}
                    </h2>
                  </div>

                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full font-bold border ${
                      isAwaiting
                        ? 'bg-cyan-950/60 text-cyan-400 border-cyan-800/60'
                        : isPending
                        ? 'bg-rose-950/60 text-rose-400 border-rose-800/60'
                        : 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60'
                    }`}
                  >
                    {card.status}
                  </span>
                </div>

                {/* Primary Metric Display Area */}
                <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] uppercase text-slate-500 font-mono font-semibold">
                    Current Output State:
                  </span>
                  <div
                    className={`text-lg font-mono font-bold tracking-tight ${
                      isAwaiting
                        ? 'text-cyan-400'
                        : isPending
                        ? 'text-rose-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {card.placeholderValue}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                    {card.description}
                  </p>
                </div>

                {/* Technical Metadata Breakdown */}
                <div className="space-y-1.5 text-[11px] font-mono pt-1">
                  <div className="flex items-start justify-between gap-2 text-slate-400">
                    <span className="text-slate-500 shrink-0">Target Dataset:</span>
                    <span className="text-slate-300 font-sans text-right">{card.targetDataset}</span>
                  </div>
                  <div className="flex items-start justify-between gap-2 text-slate-400">
                    <span className="text-slate-500 shrink-0">Expected Units:</span>
                    <span className="text-slate-300 font-mono text-right">{card.expectedUnits}</span>
                  </div>
                </div>
              </div>

              {/* Bottom API Hook Path */}
              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Hook: <code className="text-cyan-400/80">{card.apiHookLocation}</code></span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analysis Pipeline Blueprint Section */}
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Data Ingestion & Analytical Pipeline Roadmap
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Pipeline Ready for Challenge Release
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-cyan-400 font-mono font-bold text-[11px]">Phase 1: Ingestion</span>
            <h4 className="font-bold text-white">CMR / GIBS Fetch</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Fetch granules or cloud-optimized GeoTIFFs matching coordinates bounding box from NASA EOSDIS.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-cyan-400 font-mono font-bold text-[11px]">Phase 2: Computation</span>
            <h4 className="font-bold text-white">Band Math & Indices</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Calculate domain indices (e.g. NDVI, NDWI, NBR, LST anomaly) using numpy, rasterio, or WebGL shaders.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-emerald-400 font-mono font-bold text-[11px]">Phase 3: Decision Support</span>
            <h4 className="font-bold text-white">Insight & Action Engine</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Synthesize environmental risk alerts and localized recommendations for challenge stakeholders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
