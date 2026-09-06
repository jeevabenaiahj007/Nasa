/**
 * @file nasaApi.ts
 * @description Dedicated NASA Open Data & Earth Science API integration service layer.
 *
 * NASA Space Apps Challenge 2026 Starter Platform
 *
 * IMPORTANT ARCHITECTURE NOTE:
 * - This service layer isolates all external NASA endpoints from UI components.
 * - Real NASA endpoints will be populated once the official 2026 challenge statements are announced.
 * - API keys are read securely from Vite environment variables (VITE_NASA_API_KEY).
 * - Never expose private API keys in client-side code bundles.
 */

// Environment configuration
export const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';

/**
 * Interface for Error Payload dispatched from NASA API operations
 */
export interface NasaApiErrorPayload {
  title: string;
  message: string;
  severity?: 'error' | 'warning' | 'info';
  source: string;
  statusCode?: number;
  retryAction?: () => void | Promise<void>;
}

// Global error handler callback type
export type NasaApiErrorHandler = (error: NasaApiErrorPayload) => void;

/**
 * Official NASA Open Data Endpoints Catalog
 * Reference: https://api.nasa.gov/ & https://earthdata.nasa.gov/
 */
export const NASA_ENDPOINTS = {
  /**
   * NASA Earthdata Common Metadata Repository (CMR)
   * Search over 1 billion Earth science data records from EOSDIS missions.
   * Endpoint: https://cmr.earthdata.nasa.gov/search/
   */
  CMR_GRANULES: 'https://cmr.earthdata.nasa.gov/search/granules.json',
  CMR_COLLECTIONS: 'https://cmr.earthdata.nasa.gov/search/collections.json',

  /**
   * NASA Global Imagery Browse Services (GIBS)
   * Full-resolution imagery layers from MODIS, VIIRS, Landsat, AIRS, SMAP, etc.
   * Endpoint: WMTS / WMS REST services
   */
  GIBS_WMTS_BASE: 'https://gibs.earthdata.nasa.gov/wmts/epsg4326/best',
  GIBS_WMS_BASE: 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi',

  /**
   * NASA Earth Observatory Natural Event Tracker (EONET)
   * Real-time metadata on natural events (wildfires, storms, volcanoes, sea ice).
   * Endpoint: https://eonet.gsfc.nasa.gov/api/v3/events
   */
  EONET_EVENTS: 'https://eonet.gsfc.nasa.gov/api/v3/events',

  /**
   * NASA POWER (Prediction Of Worldwide Energy Resources)
   * Solar and meteorological data sets for renewable energy and agriculture.
   * Endpoint: https://power.larc.nasa.gov/api/temporal/
   */
  POWER_HOURLY: 'https://power.larc.nasa.gov/api/temporal/hourly/point',
  POWER_DAILY: 'https://power.larc.nasa.gov/api/temporal/daily/point',

  /**
   * NASA FIRMS (Fire Information for Resource Management System)
   * Active fire data from MODIS and VIIRS satellites.
   * Endpoint: https://firms.modaps.eosdis.nasa.gov/api/
   */
  FIRMS_ACTIVE_FIRE: 'https://firms.modaps.eosdis.nasa.gov/api/area/csv',

  /**
   * NASA Planetary Data System (PDS) & General api.nasa.gov
   */
  OPEN_API_BASE: 'https://api.nasa.gov',
  APOD: 'https://api.nasa.gov/planetary/apod',
  NEO_FEED: 'https://api.nasa.gov/neo/rest/v1/feed',
  MARS_WEATHER: 'https://api.nasa.gov/insight_weather/',
} as const;

/**
 * Parameters interface for CMR Granule Query
 */
export interface CmrGranuleQueryParams {
  short_name?: string;
  version?: string;
  bounding_box?: [number, number, number, number]; // [west, south, east, north]
  temporal?: string; // YYYY-MM-DDTHH:MM:SSZ,YYYY-MM-DDTHH:MM:SSZ
  page_size?: number;
  page_num?: number;
  sort_key?: string[];
}

/**
 * Parameters interface for NASA POWER meteorological query
 */
export interface PowerQueryParams {
  latitude: number;
  longitude: number;
  parameters: string[]; // e.g. ['T2M', 'PRECTOTCORR', 'ALLSKY_SFC_SW_DWN']
  community: 'AG' | 'RE' | 'SB'; // AG = Agroclimatology, RE = Renewable Energy, SB = Sustainable Buildings
  startDate: string; // YYYYMMDD
  endDate: string; // YYYYMMDD
}

/**
 * Service class for handling NASA Open Data API calls.
 * Designed for clean dependency injection, testing, and unified error handling.
 */
class NasaApiService {
  private apiKey: string;
  private errorListeners: Set<NasaApiErrorHandler> = new Set();

  constructor(apiKey: string = NASA_API_KEY) {
    this.apiKey = apiKey;
  }

  /**
   * Register a global error callback listener (hooked from ErrorContext)
   */
  public addErrorListener(listener: NasaApiErrorHandler): () => void {
    this.errorListeners.add(listener);
    return () => {
      this.errorListeners.delete(listener);
    };
  }

  /**
   * Internal dispatcher to notify all registered UI error listeners
   */
  private dispatchError(error: NasaApiErrorPayload): void {
    console.error(`[NASA API Error] [${error.source}] ${error.title}: ${error.message}`, error);
    this.errorListeners.forEach((listener) => {
      try {
        listener(error);
      } catch (err) {
        console.error('Error in NASA API error listener callback:', err);
      }
    });
  }

  /**
   * Update the active API key (e.g. from user configuration or backend proxy)
   */
  public setApiKey(key: string): void {
    this.apiKey = key.trim();
  }

  /**
   * Get the currently active API key (masked for security)
   */
  public getMaskedKey(): string {
    if (!this.apiKey || this.apiKey === 'DEMO_KEY') {
      return 'DEMO_KEY (30 req/hr)';
    }
    return `${this.apiKey.slice(0, 4)}••••••••${this.apiKey.slice(-4)}`;
  }

  /**
   * Unified HTTP fetch wrapper with NASA-specific error classification.
   *
   * [FUTURE INTEGRATION POINT: NASA API ERROR HANDLING]
   * When making real network requests to NASA endpoints, wrap calls with this method.
   * Specific error cases handled:
   *  1. HTTP 429: Rate Limit Exceeded (DEMO_KEY hit 30 req/hr or personal key limit).
   *  2. HTTP 401 / 403: Invalid or Missing NASA API Key or unauthorized DAAC access.
   *  3. HTTP 400: Bad Request (Invalid bounding box format, malformed temporal ISO strings).
   *  4. HTTP 500 / 503: NASA EOSDIS / DAAC maintenance or server downtime.
   *  5. TypeError / NetworkError: Offline status, DNS resolution failure, or CORS restriction.
   */
  public async executeFetch<T>(
    endpointUrl: string,
    options: RequestInit = {},
    sourceName: string = 'NASA Open API'
  ): Promise<T | null> {
    try {
      const response = await fetch(endpointUrl, {
        ...options,
        headers: {
          Accept: 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        let errorData: Record<string, unknown> = {};
        try {
          errorData = await response.json();
        } catch {
          // If response body is not JSON (e.g., HTML error page from server)
        }

        // =========================================================================
        // [ERROR HANDLING HOOK 1: Rate Limiting (429)]
        // NASA's DEMO_KEY is strictly rate-limited to 30 requests per hour and 50 per day.
        // When real challenge APIs are invoked, notify user to provide their free key from api.nasa.gov.
        // =========================================================================
        if (response.status === 429) {
          this.dispatchError({
            title: 'NASA API Rate Limit Exceeded',
            message:
              'You have exceeded the request quota for the current NASA API Key (DEMO_KEY limit: 30 req/hr). Register for a free personal key at api.nasa.gov to continue uninterrupted.',
            severity: 'warning',
            source: sourceName,
            statusCode: 429,
            retryAction: async () => {
              await this.executeFetch<T>(endpointUrl, options, sourceName);
            },
          });
          return null;
        }

        // =========================================================================
        // [ERROR HANDLING HOOK 2: Authentication / Access Denied (401 / 403)]
        // Triggered when an invalid API key or restricted Earthdata dataset is requested.
        // =========================================================================
        if (response.status === 401 || response.status === 403) {
          this.dispatchError({
            title: 'NASA Authentication Failed',
            message:
              'The NASA API rejected the request with status ' +
              response.status +
              '. Verify your VITE_NASA_API_KEY in .env or check dataset access permissions.',
            severity: 'error',
            source: sourceName,
            statusCode: response.status,
          });
          return null;
        }

        // =========================================================================
        // [ERROR HANDLING HOOK 3: Malformed Query or Bounding Box (400)]
        // Common in NASA CMR / GIBS when bounding boxes exceed -180..180 or dates are invalid.
        // =========================================================================
        if (response.status === 400) {
          const detail = typeof errorData.errors === 'string' ? errorData.errors : 'The query parameters (coordinates, bounding box, or date filter) are invalid.';
          this.dispatchError({
            title: 'Invalid NASA Query Parameters',
            message: `${detail} Check the coordinate bounds and temporal parameters.`,
            severity: 'error',
            source: sourceName,
            statusCode: 400,
          });
          return null;
        }

        // =========================================================================
        // [ERROR HANDLING HOOK 4: NASA Server Downtime / Maintenance (500 / 502 / 503)]
        // Triggered if LP DAAC, GES DISC, or CMR undergoes scheduled maintenance.
        // =========================================================================
        if (response.status >= 500) {
          this.dispatchError({
            title: 'NASA Server Error',
            message: `NASA data provider (${sourceName}) returned HTTP ${response.status}. The service might be experiencing temporary downtime or maintenance.`,
            severity: 'error',
            source: sourceName,
            statusCode: response.status,
            retryAction: async () => {
              await this.executeFetch<T>(endpointUrl, options, sourceName);
            },
          });
          return null;
        }

        // Generic fallback HTTP error
        this.dispatchError({
          title: `NASA API Request Failed (${response.status})`,
          message: `Unexpected response from ${sourceName}: ${response.statusText || 'Unknown error'}`,
          severity: 'error',
          source: sourceName,
          statusCode: response.status,
        });
        return null;
      }

      return (await response.json()) as T;
    } catch (networkError: unknown) {
      // =========================================================================
      // [ERROR HANDLING HOOK 5: Network / CORS / Client Offline Errors]
      // Triggered when client is offline, requests timeout, or CORS policy blocks request.
      // =========================================================================
      const errorMsg = networkError instanceof Error ? networkError.message : 'Network communication failed';
      this.dispatchError({
        title: 'NASA API Connection Error',
        message: `Could not reach ${sourceName}. Please check your internet connection or verify if browser CORS extensions are required. Error: ${errorMsg}`,
        severity: 'error',
        source: sourceName,
        retryAction: async () => {
          await this.executeFetch<T>(endpointUrl, options, sourceName);
        },
      });
      return null;
    }
  }

  /**
   * Helper method to manually trigger a test error notification for verification.
   */
  public triggerTestError(
    type: 'rate_limit' | 'network' | 'bad_params' | 'auth'
  ): void {
    switch (type) {
      case 'rate_limit':
        this.dispatchError({
          title: 'NASA API Rate Limit Exceeded (Simulated)',
          message: 'DEMO_KEY quota reached. Add your free NASA API Key from api.nasa.gov to .env for higher rate limits.',
          severity: 'warning',
          source: 'NASA Open API Gateway',
          statusCode: 429,
        });
        break;
      case 'network':
        this.dispatchError({
          title: 'Network Timeout (Simulated)',
          message: 'Failed to contact NASA EOSDIS CMR server within 10000ms. Please check your network connection.',
          severity: 'error',
          source: 'NASA CMR Granules API',
        });
        break;
      case 'bad_params':
        this.dispatchError({
          title: 'Invalid Bounding Box (Simulated)',
          message: 'Bounding box coordinates out of range [-180, -90, 180, 90]. Verification failed for spatial filter.',
          severity: 'error',
          source: 'NASA CMR Spatial Indexer',
          statusCode: 400,
        });
        break;
      case 'auth':
        this.dispatchError({
          title: 'Authentication Required (Simulated)',
          message: 'Earthdata Login Bearer token missing or expired for restricted LP DAAC science data product.',
          severity: 'error',
          source: 'NASA Earthdata Login',
          statusCode: 401,
        });
        break;
    }
  }

  /**
   * Builds a CMR Earthdata search query URL for remote-sensing granules.
   * Integration spot: Connect here when filtering official satellite granules (Landsat, MODIS, Sentinel).
   */
  public buildCmrGranuleUrl(params: CmrGranuleQueryParams): string {
    const url = new URL(NASA_ENDPOINTS.CMR_GRANULES);

    if (params.short_name) url.searchParams.set('short_name', params.short_name);
    if (params.version) url.searchParams.set('version', params.version);
    if (params.bounding_box) {
      // Validate bounding box bounds [-180, -90, 180, 90]
      const [w, s, e, n] = params.bounding_box;
      if (w < -180 || e > 180 || s < -90 || n > 90 || w > e || s > n) {
        // [ERROR LOGGING HOOK: Spatial validation before CMR query]
        this.dispatchError({
          title: 'Invalid Bounding Box Format',
          message: `Supplied bounding box [${params.bounding_box.join(', ')}] violates WGS84 bounds. CMR queries require valid [west, south, east, north].`,
          severity: 'warning',
          source: 'CMR Granule Query Builder',
        });
      }
      url.searchParams.set('bounding_box', params.bounding_box.join(','));
    }
    if (params.temporal) url.searchParams.set('temporal', params.temporal);
    if (params.page_size) url.searchParams.set('page_size', params.page_size.toString());
    if (params.page_num) url.searchParams.set('page_num', params.page_num.toString());

    return url.toString();
  }

  /**
   * Builds a NASA GIBS WMTS tile template URL.
   * Integration spot: Pass this URL template to Leaflet / MapLibre / OpenLayers tile layers.
   *
   * @param layer Layer identifier (e.g., 'MODIS_Terra_CorrectedReflectance_TrueColor')
   * @param date Date in ISO YYYY-MM-DD
   * @param tileMatrixSet Projection matrix ('EPSG4326_250m' or 'GoogleMapsCompatible_Level9')
   */
  public buildGibsTileUrl(
    layer: string = 'MODIS_Terra_CorrectedReflectance_TrueColor',
    date: string = new Date().toISOString().split('T')[0],
    tileMatrixSet: string = 'EPSG4326_250m'
  ): string {
    return `${NASA_ENDPOINTS.GIBS_WMTS_BASE}/${layer}/default/${date}/${tileMatrixSet}/{z}/{y}/{x}.jpg`;
  }

  /**
   * Builds a NASA POWER API meteorological query URL.
   * Integration spot: Connect here when analyzing surface temperature, solar radiance, or precipitation.
   */
  public buildPowerApiUrl(params: PowerQueryParams): string {
    const url = new URL(NASA_ENDPOINTS.POWER_DAILY);
    url.searchParams.set('latitude', params.latitude.toFixed(4));
    url.searchParams.set('longitude', params.longitude.toFixed(4));
    url.searchParams.set('parameters', params.parameters.join(','));
    url.searchParams.set('community', params.community);
    url.searchParams.set('start', params.startDate);
    url.searchParams.set('end', params.endDate);
    url.searchParams.set('format', 'JSON');
    return url.toString();
  }

  /**
   * Query CMR Granules with integrated error trapping
   *
   * [FUTURE INTEGRATION POINT]
   * When 2026 challenge track is active:
   * Replace the preview return with:
   *   return await this.executeFetch(this.buildCmrGranuleUrl(params), {}, 'NASA CMR Granules API');
   */
  public async queryCmrGranules(params: CmrGranuleQueryParams): Promise<{
    status: 'ready_for_challenge_data';
    queryUrl: string;
    note: string;
  }> {
    const queryUrl = this.buildCmrGranuleUrl(params);
    return {
      status: 'ready_for_challenge_data',
      queryUrl,
      note: 'NASA CMR API query pipeline is structured and ready for active challenge dataset identifier.',
    };
  }

  /**
   * Query EONET Natural Events with integrated error trapping
   *
   * [FUTURE INTEGRATION POINT]
   * When 2026 challenge track is active:
   * Replace preview return with:
   *   return await this.executeFetch(endpoint, {}, 'NASA EONET Events v3');
   */
  public async queryEonetEvents(category?: string): Promise<{
    status: 'ready_for_challenge_data';
    endpoint: string;
    category?: string;
  }> {
    const endpoint = category
      ? `${NASA_ENDPOINTS.EONET_EVENTS}?category=${encodeURIComponent(category)}`
      : NASA_ENDPOINTS.EONET_EVENTS;

    return {
      status: 'ready_for_challenge_data',
      endpoint,
      category,
    };
  }
}

// Export singleton instance
export const nasaApiService = new NasaApiService();
