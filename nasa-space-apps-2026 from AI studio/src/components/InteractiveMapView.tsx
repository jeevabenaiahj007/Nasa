import React, { useState, useRef } from 'react';
import { GeoCoordinate, MapPreset, MapLayerOption } from '../types';
import { SCIENTIFIC_PRESETS } from '../data/datasetCatalog';
import { nasaApiService } from '../services/nasaApi';
import { useError } from '../context/ErrorContext';
import { MapPin, Layers, Crosshair, ZoomIn, ZoomOut, RotateCcw, Info, Terminal, Sparkles, Navigation } from 'lucide-react';

interface InteractiveMapViewProps {
  coordinates: GeoCoordinate;
  onCoordinatesChange: (coords: GeoCoordinate) => void;
  onNavigateToAnalysis?: () => void;
}

export const InteractiveMapView: React.FC<InteractiveMapViewProps> = ({
  coordinates,
  onCoordinatesChange,
  onNavigateToAnalysis,
}) => {
  const { showError } = useError();
  const [zoomLevel, setZoomLevel] = useState<number>(3);
  const [selectedLayer, setSelectedLayer] = useState<string>('MODIS_Terra_CorrectedReflectance_TrueColor');
  const [isLayerDrawerOpen, setIsLayerDrawerOpen] = useState<boolean>(false);
  const [customLatInput, setCustomLatInput] = useState<string>(coordinates.lat.toString());
  const [customLngInput, setCustomLngInput] = useState<string>(coordinates.lng.toString());
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Available NASA GIBS WMS / WMTS layers prepared for hookup
  const gibsLayers: MapLayerOption[] = [
    {
      id: 'MODIS_Terra_CorrectedReflectance_TrueColor',
      name: 'MODIS Terra True Color (NRT)',
      source: 'NASA GIBS / EOSDIS',
      type: 'WMTS',
      status: 'Ready to bind',
      resolution: '250m Global',
    },
    {
      id: 'VIIRS_SNPP_CorrectedReflectance_TrueColor',
      name: 'VIIRS Suomi-NPP True Color',
      source: 'NASA GIBS / NOAA',
      type: 'WMTS',
      status: 'Ready to bind',
      resolution: '250m Global',
    },
    {
      id: 'VIIRS_CityLights_2012',
      name: 'VIIRS Earth at Night (Lights)',
      source: 'NASA GIBS',
      type: 'WMTS',
      status: 'Ready to bind',
      resolution: '500m Global',
    },
    {
      id: 'AIRS_L3_Surface_Air_Temp_Daily_Day',
      name: 'AIRS Surface Air Temperature',
      source: 'NASA JPL / GES DISC',
      type: 'WMS',
      status: 'Ready to bind',
      resolution: '1 degree',
    },
  ];

  // Handle map canvas click to select latitude / longitude
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapContainerRef.current) return;
    const rect = mapContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert click position to approximate latitude (-90 to +90) and longitude (-180 to +180) (Equirectangular)
    const normX = x / rect.width;
    const normY = y / rect.height;

    const lng = parseFloat(((normX * 360) - 180).toFixed(4));
    const lat = parseFloat(((0.5 - normY) * 180).toFixed(4));

    const updatedCoord: GeoCoordinate = {
      lat,
      lng,
      altKm: 408, // Orbital altitude reference (ISS altitude)
      label: 'Custom User Coordinate',
    };

    setCustomLatInput(lat.toString());
    setCustomLngInput(lng.toString());
    onCoordinatesChange(updatedCoord);
  };

  const handleApplyCustomInputs = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedLat = parseFloat(customLatInput);
    const parsedLng = parseFloat(customLngInput);

    if (isNaN(parsedLat) || isNaN(parsedLng)) {
      showError({
        title: 'Invalid Coordinate Format',
        message: 'Latitude and Longitude must be valid decimal numbers (e.g., Lat: 28.5729, Lng: -80.6490).',
        severity: 'warning',
        source: 'Geospatial HUD',
      });
      return;
    }

    if (parsedLat < -90 || parsedLat > 90) {
      showError({
        title: 'Latitude Out of Range',
        message: `Latitude ${parsedLat}° exceeds WGS84 boundaries. Valid range is between -90.0° and +90.0°.`,
        severity: 'error',
        source: 'Geospatial HUD',
      });
      return;
    }

    if (parsedLng < -180 || parsedLng > 180) {
      showError({
        title: 'Longitude Out of Range',
        message: `Longitude ${parsedLng}° exceeds WGS84 boundaries. Valid range is between -180.0° and +180.0°.`,
        severity: 'error',
        source: 'Geospatial HUD',
      });
      return;
    }

    onCoordinatesChange({
      lat: parsedLat,
      lng: parsedLng,
      altKm: 408,
      label: 'Manual Coordinate Input',
    });
  };

  const handleSelectPreset = (preset: MapPreset) => {
    setCustomLatInput(preset.lat.toString());
    setCustomLngInput(preset.lng.toString());
    onCoordinatesChange({
      lat: preset.lat,
      lng: preset.lng,
      altKm: 408,
      label: preset.name,
    });
  };

  // Convert lat/lng to canvas marker position percentages
  const markerXPercent = ((coordinates.lng + 180) / 360) * 100;
  const markerYPercent = ((90 - coordinates.lat) / 180) * 100;

  // Compute standard bounding box (± 1.0 degree for analysis footprint)
  const bboxWest = (coordinates.lng - 1.0).toFixed(4);
  const bboxSouth = (coordinates.lat - 1.0).toFixed(4);
  const bboxEast = (coordinates.lng + 1.0).toFixed(4);
  const bboxNorth = (coordinates.lat + 1.0).toFixed(4);

  const formattedLat = `${Math.abs(coordinates.lat).toFixed(4)}° ${coordinates.lat >= 0 ? 'N' : 'S'}`;
  const formattedLng = `${Math.abs(coordinates.lng).toFixed(4)}° ${coordinates.lng >= 0 ? 'E' : 'W'}`;

  return (
    <div id="interactive-map-root" className="w-full flex-1 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl backdrop-blur-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase bg-cyan-950 text-cyan-400 border border-cyan-800/50 px-2.5 py-0.5 rounded-full font-bold">
              Geospatial Coordinates Engine
            </span>
            <span className="text-xs font-mono text-slate-500">
              EPSG:4326 Equirectangular Coordinate Space
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Geospatial Interactive Map
          </h1>
          <p className="text-xs text-slate-400">
            Select coordinates to target NASA Earth Observation (NEO) and CMR datasets. No mock data injected.
          </p>
        </div>

        {/* Quick Coordinate Form */}
        <form onSubmit={handleApplyCustomInputs} className="flex items-center gap-2">
          <div className="flex items-center bg-slate-950 border border-slate-750 rounded-xl px-2.5 py-1 text-xs">
            <span className="text-slate-500 font-mono mr-1.5 text-[10px]">LAT:</span>
            <input
              id="map-input-lat"
              type="number"
              step="0.0001"
              min="-90"
              max="90"
              value={customLatInput}
              onChange={(e) => setCustomLatInput(e.target.value)}
              className="w-20 bg-transparent text-white font-mono focus:outline-none"
            />
          </div>

          <div className="flex items-center bg-slate-950 border border-slate-750 rounded-xl px-2.5 py-1 text-xs">
            <span className="text-slate-500 font-mono mr-1.5 text-[10px]">LNG:</span>
            <input
              id="map-input-lng"
              type="number"
              step="0.0001"
              min="-180"
              max="180"
              value={customLngInput}
              onChange={(e) => setCustomLngInput(e.target.value)}
              className="w-20 bg-transparent text-white font-mono focus:outline-none"
            />
          </div>

          <button
            id="map-btn-apply-coords"
            type="submit"
            className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Set
          </button>
        </form>
      </div>

      {/* Main Map View Container & Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Interactive Stage (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div
            id="geospatial-canvas-viewport"
            ref={mapContainerRef}
            onClick={handleMapClick}
            className="relative w-full h-[460px] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden cursor-crosshair shadow-2xl select-none group"
          >
            {/* Background Geo Grid Mesh */}
            <div
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px), linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)',
                backgroundSize: '40px 40px, 80px 80px, 80px 80px',
              }}
            ></div>

            {/* Simulated Equator and Prime Meridian Lines */}
            <div className="absolute left-0 right-0 top-1/2 border-t border-cyan-500/20 pointer-events-none">
              <span className="absolute left-2 -top-4 text-[9px] font-mono text-cyan-500/60">EQUATOR (0.0000° N)</span>
            </div>
            <div className="absolute top-0 bottom-0 left-1/2 border-l border-cyan-500/20 pointer-events-none">
              <span className="absolute top-2 left-2 text-[9px] font-mono text-cyan-500/60">PRIME MERIDIAN (0.0000° E)</span>
            </div>

            {/* Continents Outline (Stylized SVG Projection) */}
            <svg
              className="absolute inset-0 w-full h-full opacity-35 pointer-events-none text-slate-700"
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              {/* North America */}
              <path d="M 120 70 Q 200 40 280 80 Q 260 140 210 180 Q 180 230 160 220 Q 130 170 110 120 Z" />
              {/* South America */}
              <path d="M 230 260 Q 300 290 280 380 Q 250 450 230 420 Q 200 340 230 260 Z" />
              {/* Eurasia */}
              <path d="M 450 70 Q 600 50 820 90 Q 860 160 760 200 Q 680 180 590 200 Q 500 160 450 70 Z" />
              {/* Africa */}
              <path d="M 460 180 Q 560 180 560 270 Q 530 380 490 370 Q 440 290 460 180 Z" />
              {/* Australia */}
              <path d="M 760 300 Q 860 300 860 370 Q 800 400 760 360 Z" />
            </svg>

            {/* Target Crosshair Marker */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-150 ease-out z-20"
              style={{
                left: `${markerXPercent}%`,
                top: `${markerYPercent}%`,
              }}
            >
              <div className="relative flex items-center justify-center">
                {/* Pulsing ring */}
                <div className="w-16 h-16 rounded-full border border-cyan-400/40 animate-ping absolute"></div>
                <div className="w-10 h-10 rounded-full border border-cyan-400/80 flex items-center justify-center bg-cyan-950/40 backdrop-blur-xs">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></div>
                </div>

                {/* Reticle axis lines */}
                <div className="w-8 h-[1px] bg-cyan-400/60 absolute left-full"></div>
                <div className="w-8 h-[1px] bg-cyan-400/60 absolute right-full"></div>
                <div className="h-8 w-[1px] bg-cyan-400/60 absolute top-full"></div>
                <div className="h-8 w-[1px] bg-cyan-400/60 absolute bottom-full"></div>

                {/* Coordinate label tag */}
                <div className="absolute top-7 left-7 whitespace-nowrap bg-slate-900/90 border border-cyan-500/40 text-[10px] font-mono px-2 py-1 rounded shadow-xl text-cyan-300">
                  {formattedLat}, {formattedLng}
                </div>
              </div>
            </div>

            {/* Top-Left Controls Overlay */}
            <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700/80 p-3 rounded-xl backdrop-blur-md max-w-[240px] z-20 shadow-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
                  Map Coordinates
                </span>
                <div className="flex items-center gap-1">
                  <button
                    id="map-zoom-in-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomLevel((z) => Math.min(z + 1, 10));
                    }}
                    className="w-6 h-6 bg-slate-800 hover:bg-slate-750 text-slate-200 flex items-center justify-center rounded text-xs transition-colors cursor-pointer"
                    title="Zoom In"
                  >
                    +
                  </button>
                  <button
                    id="map-zoom-out-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomLevel((z) => Math.max(z - 1, 1));
                    }}
                    className="w-6 h-6 bg-slate-800 hover:bg-slate-750 text-slate-200 flex items-center justify-center rounded text-xs transition-colors cursor-pointer"
                    title="Zoom Out"
                  >
                    -
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-snug">
                Click anywhere on the map grid to update latitude and longitude coordinates.
              </p>
            </div>

            {/* Bottom-Right Telemetry HUD Box */}
            <div
              id="map-telemetry-hud"
              className="absolute bottom-4 right-4 bg-slate-900/90 border border-slate-700/90 p-3.5 rounded-xl backdrop-blur-md text-[11px] font-mono space-y-1.5 shadow-2xl z-20 min-w-[200px]"
            >
              <div className="text-[9px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-800 pb-1">
                Target Telemetry
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">LATITUDE:</span>
                <span className="text-cyan-400 font-semibold">{formattedLat}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">LONGITUDE:</span>
                <span className="text-cyan-400 font-semibold">{formattedLng}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">ALTITUDE:</span>
                <span className="text-slate-200">408 KM (ISS ORBIT)</span>
              </div>
              <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                <span className="text-slate-400">ZOOM LVL:</span>
                <span className="text-cyan-300 font-bold">{zoomLevel}x</span>
              </div>
            </div>

            {/* Bottom-Left Status Pill */}
            <div className="absolute bottom-4 left-4 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] font-mono text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span>NASA GIBS WMS/WMTS Layer Hook: Standby</span>
            </div>
          </div>

          {/* Geospatial Architecture Integration Note */}
          <div className="bg-slate-900/30 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>NASA Geospatial Integration Architecture</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              When the official 2026 Challenge requires Leaflet, OpenLayers, or MapLibre rendering, hook the tile feed directly to <code className="text-cyan-300 font-mono">nasaApiService.buildGibsTileUrl('{selectedLayer}')</code>.
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg font-mono text-[10px] text-slate-300 break-all border border-slate-850">
              WMTS Tile Template: https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/{selectedLayer}/default/{'{Time}'}/EPSG4326_250m/{'{z}'}/{'{y}'}/{'{x}'}.jpg
            </div>
          </div>
        </div>

        {/* Right Presets & Layer Selection Panel (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Scientific Presets Card */}
          <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                Scientific Presets
              </h2>
              <span className="text-[10px] font-mono text-slate-400">6 Locations</span>
            </div>

            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {SCIENTIFIC_PRESETS.map((preset) => {
                const isSelected =
                  Math.abs(coordinates.lat - preset.lat) < 0.01 &&
                  Math.abs(coordinates.lng - preset.lng) < 0.01;
                return (
                  <button
                    key={preset.id}
                    id={`map-preset-${preset.id}`}
                    onClick={() => handleSelectPreset(preset)}
                    className={`w-full p-2.5 rounded-xl text-left transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-950/60 border-cyan-500/50 text-white'
                        : 'bg-slate-950/60 border-slate-850 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{preset.name}</span>
                      <span className="text-[10px] font-mono text-cyan-400">
                        {preset.lat.toFixed(1)}°, {preset.lng.toFixed(1)}°
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{preset.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bounding Box Calculator Card */}
          <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-3">
            <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              CMR Query Bounding Box (±1.0°)
            </h2>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 font-mono text-xs space-y-1.5 text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">WEST (Min Lng):</span>
                <span className="text-cyan-400">{bboxWest}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SOUTH (Min Lat):</span>
                <span className="text-cyan-400">{bboxSouth}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">EAST (Max Lng):</span>
                <span className="text-cyan-400">{bboxEast}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">NORTH (Max Lat):</span>
                <span className="text-cyan-400">{bboxNorth}°</span>
              </div>
            </div>

            {onNavigateToAnalysis && (
              <button
                id="map-btn-proceed-analysis"
                onClick={onNavigateToAnalysis}
                className="w-full py-2.5 bg-slate-800 hover:bg-cyan-900/40 text-cyan-400 hover:text-cyan-300 border border-slate-700 hover:border-cyan-500/40 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Analyze Selected Coordinates</span>
                <span>→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
