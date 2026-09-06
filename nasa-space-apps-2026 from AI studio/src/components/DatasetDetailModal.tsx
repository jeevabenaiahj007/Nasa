import React, { useState } from 'react';
import { NasaDataset } from '../types';
import { X, ExternalLink, Copy, Check, Terminal, Layers, Globe, Clock, ShieldCheck } from 'lucide-react';

interface DatasetDetailModalProps {
  dataset: NasaDataset | null;
  onClose: () => void;
  onNavigateToMap?: () => void;
}

export const DatasetDetailModal: React.FC<DatasetDetailModalProps> = ({
  dataset,
  onClose,
  onNavigateToMap,
}) => {
  const [copied, setCopied] = useState(false);

  if (!dataset) return null;

  const sampleCurl = `curl -X GET "${dataset.apiEndpointTemplate || 'https://cmr.earthdata.nasa.gov/search/granules.json'}" \\
  -H "Accept: application/json"`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="dataset-detail-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="dataset-detail-modal-container"
        className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl shadow-cyan-950/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between bg-slate-950/50">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-2 py-0.5 rounded-full font-bold">
                {dataset.category}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                ID: {dataset.shortName}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white leading-snug">
              {dataset.name}
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Source Provider: <span className="text-slate-200">{dataset.source}</span> • Mission: <span className="text-slate-200">{dataset.missionOrProgram}</span>
            </p>
          </div>

          <button
            id="close-modal-button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Dataset Overview & Purpose
            </h3>
            <p className="text-slate-300 leading-relaxed bg-slate-950/60 border border-slate-800/80 p-4 rounded-xl">
              {dataset.description}
            </p>
          </div>

          {/* Technical Specifications Grid */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-950/50 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Data Format</span>
                </div>
                <p className="text-xs font-mono text-cyan-300 font-semibold">{dataset.dataType}</p>
                <p className="text-[11px] text-slate-400 mt-1">{dataset.dataFormatSummary}</p>
              </div>

              <div className="bg-slate-950/50 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Spatial Resolution</span>
                </div>
                <p className="text-xs font-mono text-cyan-300 font-semibold">{dataset.spatialResolution}</p>
              </div>

              <div className="bg-slate-950/50 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Temporal Coverage</span>
                </div>
                <p className="text-xs font-mono text-cyan-300 font-semibold">{dataset.temporalCoverage}</p>
              </div>

              <div className="bg-slate-950/50 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Update Frequency</span>
                </div>
                <p className="text-xs font-mono text-cyan-300 font-semibold">{dataset.updateFrequency}</p>
              </div>
            </div>
          </div>

          {/* API Integration Blueprint */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                API Query Blueprint (Ready for 2026 Challenge Integration)
              </h3>
              <button
                onClick={() => copyToClipboard(sampleCurl)}
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy cURL'}
              </button>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 overflow-x-auto">
              <p className="text-slate-500 mb-1">// Endpoint template from NASA Open Data / CMR Repository:</p>
              <code className="text-cyan-300 block mb-2 break-all">{dataset.apiEndpointTemplate}</code>
              <p className="text-slate-500 mb-1">// Sample query parameters for your challenge module:</p>
              <pre className="text-slate-400 text-[11px]">
                {JSON.stringify(dataset.sampleParameters, null, 2)}
              </pre>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-950/60 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] text-slate-400">
            Open access data provided under NASA Open Data Policy.
          </div>
          <div className="flex items-center gap-3">
            {dataset.documentationUrl && (
              <a
                href={dataset.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors"
              >
                <span>Official Docs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {dataset.earthdataSearchUrl && (
              <a
                href={dataset.earthdataSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-950/40 flex items-center gap-1.5 transition-all"
              >
                <span>Explore on Earthdata</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
