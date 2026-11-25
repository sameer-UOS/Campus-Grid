import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import RouteMetadata from './components/RouteMetadata';

// Route-level code splitting via dynamic imports
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// Lightweight, accessible loading fallback
function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page content"
      className="min-h-[50vh] flex items-center justify-center py-24"
    >
      <div className="flex flex-col items-center gap-3">
        <div
          className="w-8 h-8 rounded-full border-2 border-surface-border border-t-accent animate-spin"
          aria-hidden="true"
        />
        <span className="sr-only">Loading page content...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-surface font-sans text-charcoal">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
