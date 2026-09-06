# NASA Space Apps 2026 — Starter Project

A modern, production-grade starter web application for the **NASA International Space Apps Challenge 2026**.

This repository provides a modular, clean foundation architected for rapid integration with official NASA Earth observation and planetary open datasets when official 2026 challenge statements are published.

---

## 🚀 Key Features

* **Landing Page**: Professional space/science theme featuring project header, challenge foundation mission statement, and direct dataset navigation.
* **NASA Data Explorer**: Searchable catalog of real NASA open science datasets (Landsat 9, MODIS, GIBS WMTS, FIRMS, SMAP, SWOT, POWER, EONET, PDS) with technical specifications and copyable cURL/API query templates.
* **Geospatial Interactive Map**: Interactive coordinate selector with WGS84 latitude/longitude display, bounding box calculator, scientific presets (KSC, JPL, GSFC, Amazon, Greenland), and hooks for GIBS WMTS/WMS tile overlays.
* **Mission Analysis Suite**: Standardized 4-pillar analysis dashboard covering:
  * **Observation** (e.g., Multispectral surface reflectance) — *Awaiting NASA data*
  * **Environmental Condition** (e.g., Land surface temperature / soil moisture) — *Awaiting NASA data*
  * **Risk Assessment** (e.g., Active fire / natural hazard alerts) — *Pending input*
  * **AI Insight** (e.g., Predictive neural inference pipeline) — *Model pipeline ready*
* **About & Compliance**: Explicit hackathon notice and non-affiliation disclaimer adhering to official NASA Space Apps guidelines.

---

## 🛠️ Technology Stack

* **Frontend Framework**: [React 19](https://react.dev/)
* **Type System**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
* **Build System**: [Vite 6](https://vitejs.dev/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom space-science palette
* **Icons**: [Lucide React](https://lucide.dev/)

---

## 📦 Getting Started Locally

### 1. Prerequisites

* **Node.js**: v18.0.0 or higher
* **npm** or **pnpm** / **yarn**

### 2. Clone and Install Dependencies

```bash
git clone <your-repository-url>
cd <repository-directory>
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

To configure your NASA Open Data API key:

```env
# Free API key from https://api.nasa.gov/
VITE_NASA_API_KEY="DEMO_KEY"
```

> **Note**: `DEMO_KEY` works out-of-the-box for local testing (limited to 30 requests per hour and 50 requests per day). For higher throughput, register for a free key at [api.nasa.gov](https://api.nasa.gov/).

### 4. Run Development Server

```bash
npm run dev
```

The application will be accessible at `http://localhost:3000`.

### 5. Build for Production

```bash
npm run build
```

---

## 🛰️ Architecture & NASA API Integration Guide

All NASA API endpoints, token configurations, and network calls are isolated inside `src/services/nasaApi.ts`.

### Project Structure

```
├── .env.example              # Environment variable documentation
├── src/
│   ├── components/           # Modular UI Components
│   │   ├── Navigation.tsx    # Responsive header navigation
│   │   ├── Footer.tsx        # Telemetry footer
│   │   ├── LandingView.tsx   # Landing page view
│   │   ├── DataExplorerView.tsx # NASA dataset search and inspection
│   │   ├── InteractiveMapView.tsx # Geospatial coordinate selector
│   │   ├── AnalysisView.tsx  # 4-card analytical telemetry dashboard
│   │   ├── AboutView.tsx     # Project info, diagnostics, and NASA non-affiliation disclaimer
│   │   ├── DatasetDetailModal.tsx # Technical dataset blueprint modal
│   │   └── ErrorNotification.tsx # Non-intrusive global error toast/banner component
│   ├── context/
│   │   └── ErrorContext.tsx  # Global error management state & dispatch provider
│   ├── data/
│   │   └── datasetCatalog.ts # Catalog of real NASA Earthdata & planetary datasets
│   ├── services/
│   │   └── nasaApi.ts        # Dedicated NASA Open Data API service layer with error categorization
│   ├── types/
│   │   └── index.ts          # TypeScript domain interfaces
│   ├── App.tsx               # Root page router and coordinate state
│   ├── index.css             # Tailwind CSS layer and typography styling
│   └── main.tsx              # Application entrypoint
├── metadata.json             # AI Studio configuration
├── package.json              # Project dependencies
└── tsconfig.json             # TypeScript compiler configuration
```

### Error Handling & Rate Limit Management

The platform includes a robust, non-intrusive global error notification pipeline:
* **`ErrorContext`** (`src/context/ErrorContext.tsx`): React Context providing `showError`, `dismissError`, and `clearAllErrors` with auto-dismiss timers and severity classification (`error`, `warning`, `info`).
* **`ErrorNotification`** (`src/components/ErrorNotification.tsx`): Polished glassmorphism toast component with HTTP status codes, error details copy button, and optional retry action.
* **`NasaApiService`** (`src/services/nasaApi.ts`): Built-in error trapping for HTTP 429 (Rate Limits for DEMO_KEY), HTTP 401/403 (Invalid/Expired tokens), HTTP 400 (Malformed bounding boxes), HTTP 500/503 (DAAC maintenance), and network timeouts.

### How to Integrate Real Datasets for Your 2026 Challenge

1. **Find your challenge dataset** in `src/data/datasetCatalog.ts` or add new entries to the catalog.
2. **Hook the API query** into `src/services/nasaApi.ts`:
   * Use `executeFetch` with built-in error traps for HTTP calls.
   * Use `buildCmrGranuleUrl` for Earthdata granule searches.
   * Use `buildGibsTileUrl` for satellite tile feeds in web mapping libraries (Leaflet, MapLibre, OpenLayers).
   * Use `buildPowerApiUrl` for historical climate and solar irradiance data.
3. **Connect analysis results** to `src/components/AnalysisView.tsx` by replacing the placeholder values once your data ingestion pipeline executes.

---

## ⚖️ Hackathon Disclaimer & Legal Notice

This application is an independent submission prototype developed by participants for the **NASA International Space Apps Challenge 2026**.

* This project is **not affiliated with, sponsored by, or endorsed by NASA** (National Aeronautics and Space Administration).
* All references to NASA, NASA missions, and open science datasets are for educational, research, and hackathon competition purposes under US government open data directives.
