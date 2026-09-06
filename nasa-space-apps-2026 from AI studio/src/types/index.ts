/**
 * Type definitions for NASA Space Apps 2026 Starter Platform
 */

export type PageId = 'home' | 'explorer' | 'map' | 'analysis' | 'about';

export type DatasetCategory =
  | 'Earth Science'
  | 'Atmosphere & Climate'
  | 'Oceans & Hydrology'
  | 'Planetary Science'
  | 'Space Weather & Heliophysics'
  | 'Wildfire & Disasters';

export type DatasetFormat =
  | 'GeoTIFF / Cloud-Optimized GeoTIFF (COG)'
  | 'NetCDF-4 / HDF5'
  | 'WMS / WMTS (Tile Service)'
  | 'GeoJSON / REST API'
  | 'CSV / Tabular TSV'
  | 'FITS (Flexible Image Transport System)';

export interface NasaDataset {
  id: string;
  name: string;
  shortName: string;
  description: string;
  source: string;
  dataType: DatasetFormat;
  category: DatasetCategory;
  missionOrProgram: string;
  spatialResolution: string;
  temporalCoverage: string;
  updateFrequency: string;
  documentationUrl: string;
  earthdataSearchUrl?: string;
  apiEndpointTemplate?: string;
  dataFormatSummary: string;
  isReadyForIntegration: boolean;
  sampleParameters: Record<string, string>;
}

export interface GeoCoordinate {
  lat: number;
  lng: number;
  altKm?: number;
  label?: string;
}

export interface MapPreset {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
  missionRelevance: string;
}

export interface MapLayerOption {
  id: string;
  name: string;
  source: string;
  type: 'WMS' | 'WMTS' | 'Vector' | 'Thermal';
  status: 'Ready to bind' | 'Awaiting API key' | 'Configured';
  resolution: string;
}

export interface AnalysisMetric {
  id: string;
  title: string;
  category: 'observation' | 'environmental' | 'risk' | 'aiInsight';
  status: 'Awaiting NASA data' | 'Pending input' | 'Model pipeline ready';
  statusColor: 'cyan' | 'rose' | 'emerald' | 'amber';
  description: string;
  targetDataset: string;
  expectedUnits: string;
  apiHookLocation: string;
  placeholderValue: string;
}

export interface SystemTelemetry {
  status: 'Operational' | 'Ready';
  apiLatencyMs: number;
  targetYear: 2026;
  datasetCatalogCount: number;
  coordinates: GeoCoordinate;
}
