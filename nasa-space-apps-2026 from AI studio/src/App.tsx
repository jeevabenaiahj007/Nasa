import React, { useState, useEffect } from 'react';
import { PageId, GeoCoordinate } from './types';
import { ErrorProvider, useError } from './context/ErrorContext';
import { ErrorNotification } from './components/ErrorNotification';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { LandingView } from './components/LandingView';
import { DataExplorerView } from './components/DataExplorerView';
import { InteractiveMapView } from './components/InteractiveMapView';
import { AnalysisView } from './components/AnalysisView';
import { AboutView } from './components/AboutView';
import { nasaApiService, NasaApiErrorPayload } from './services/nasaApi';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [coordinates, setCoordinates] = useState<GeoCoordinate>({
    lat: 28.5729,
    lng: -80.6490,
    altKm: 408,
    label: 'Kennedy Space Center, FL',
  });

  const { showError } = useError();

  // Bridge NASA API error dispatcher with the React ErrorContext UI
  useEffect(() => {
    const unsubscribe = nasaApiService.addErrorListener((errorPayload: NasaApiErrorPayload) => {
      showError({
        title: errorPayload.title,
        message: errorPayload.message,
        severity: errorPayload.severity || 'error',
        source: errorPayload.source,
        statusCode: errorPayload.statusCode,
        retryAction: errorPayload.retryAction,
      });
    });

    return () => {
      unsubscribe();
    };
  }, [showError]);

  return (
    <div id="nasa-space-apps-app-container" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Main Navigation */}
      <Navigation
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <main id="main-content-viewport" className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col justify-start overflow-x-hidden">
        {currentPage === 'home' && (
          <LandingView
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'explorer' && (
          <DataExplorerView
            onNavigateToMap={() => {
              setCurrentPage('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'map' && (
          <InteractiveMapView
            coordinates={coordinates}
            onCoordinatesChange={setCoordinates}
            onNavigateToAnalysis={() => {
              setCurrentPage('analysis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'analysis' && (
          <AnalysisView
            coordinates={coordinates}
            onNavigateToExplorer={() => {
              setCurrentPage('explorer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'about' && (
          <AboutView
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Global Error Notification Toast / Banner */}
      <ErrorNotification />

      {/* Global Telemetry Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorProvider>
      <AppContent />
    </ErrorProvider>
  );
}
