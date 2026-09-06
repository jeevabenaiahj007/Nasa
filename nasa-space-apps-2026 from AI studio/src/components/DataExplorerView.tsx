import React, { useState, useMemo } from 'react';
import { NasaDataset, DatasetCategory } from '../types';
import { NASA_DATASET_CATALOG } from '../data/datasetCatalog';
import { DatasetDetailModal } from './DatasetDetailModal';
import { Search, Filter, Database, ExternalLink, Sparkles, Layers, Eye, Compass, Info } from 'lucide-react';

interface DataExplorerViewProps {
  onNavigateToMap?: () => void;
}

export const DataExplorerView: React.FC<DataExplorerViewProps> = ({ onNavigateToMap }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedDataset, setSelectedDataset] = useState<NasaDataset | null>(null);

  const categories = [
    'ALL',
    'Earth Science',
    'Atmosphere & Climate',
    'Oceans & Hydrology',
    'Wildfire & Disasters',
    'Planetary Science',
  ];

  const filteredDatasets = useMemo(() => {
    return NASA_DATASET_CATALOG.filter((ds) => {
      const matchesCategory = selectedCategory === 'ALL' || ds.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        ds.name.toLowerCase().includes(query) ||
        ds.description.toLowerCase().includes(query) ||
        ds.source.toLowerCase().includes(query) ||
        ds.dataType.toLowerCase().includes(query) ||
        ds.shortName.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div id="data-explorer-root" className="w-full flex-1 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header & Search/Filter Bar */}
      <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase bg-cyan-950 text-cyan-400 border border-cyan-800/50 px-2.5 py-0.5 rounded-full font-bold">
                NASA Open Data Repository
              </span>
              <span className="text-xs font-mono text-slate-500">
                {NASA_DATASET_CATALOG.length} Curated Datasets Ready
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              NASA Dataset Explorer
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Browse official NASA Earth observation and planetary open datasets prepared for integration with 2026 challenge tracks.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="dataset-search-input"
              type="text"
              placeholder="Search datasets (e.g. Landsat, MODIS, SWOT)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-750 focus:border-cyan-500 rounded-xl text-xs py-2.5 pl-10 pr-4 text-slate-100 placeholder-slate-500 focus:outline-none transition-colors shadow-inner"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-400 flex items-center gap-1 font-semibold text-[11px] shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5 text-cyan-400" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-medium cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-950/40 font-bold'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dataset Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Showing {filteredDatasets.length} of {NASA_DATASET_CATALOG.length} Datasets
          </h2>
          <span className="text-[11px] text-slate-500 font-mono">
            Integration Status: All Schemas Verified
          </span>
        </div>

        {filteredDatasets.length === 0 ? (
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
            <Database className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">No matching NASA datasets found</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try adjusting your search query or reset the category filter to explore all available NASA open science products.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="mt-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-cyan-400 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDatasets.map((dataset) => (
              <div
                key={dataset.id}
                id={`dataset-card-${dataset.id}`}
                className="bg-slate-900/40 border border-slate-800 hover:border-slate-700 p-5 rounded-2xl flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-cyan-950/20 group relative overflow-hidden"
              >
                <div className="space-y-3">
                  {/* Category & Tag */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase bg-slate-950 text-cyan-400 border border-slate-800 px-2 py-0.5 rounded font-semibold">
                      {dataset.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {dataset.shortName}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {dataset.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                      {dataset.description}
                    </p>
                  </div>

                  {/* Metadata Chips */}
                  <div className="pt-2 border-t border-slate-800/70 space-y-1.5 text-[11px] font-mono">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="text-slate-500">Source:</span>
                      <span className="text-slate-300 truncate max-w-[180px] font-sans text-right">{dataset.source}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="text-slate-500">Data Type:</span>
                      <span className="text-cyan-400 truncate max-w-[180px]">{dataset.dataType}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="text-slate-500">Resolution:</span>
                      <span className="text-slate-300">{dataset.spatialResolution}</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Ready to Bind</span>
                  </div>

                  <button
                    id={`view-dataset-btn-${dataset.id}`}
                    onClick={() => setSelectedDataset(dataset)}
                    className="px-3.5 py-1.5 bg-slate-800 hover:bg-cyan-900/60 text-slate-200 hover:text-cyan-300 border border-slate-700 hover:border-cyan-500/50 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Dataset</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dataset Detail Inspection Modal */}
      <DatasetDetailModal
        dataset={selectedDataset}
        onClose={() => setSelectedDataset(null)}
        onNavigateToMap={onNavigateToMap}
      />
    </div>
  );
};
