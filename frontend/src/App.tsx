import { useLiveSite } from "./data/site";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RouteMetadata } from './components/RouteMetadata';
import { PrivacyPage, NotFoundPage } from './pages/InformationPages';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastNotificationHost } from './notifications/ToastNotificationHost';

const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage').then(m => ({ default: m.IndustriesPage })));
const EquipmentPage = lazy(() => import('./pages/EquipmentPage').then(m => ({ default: m.EquipmentPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then(m => ({ default: m.CareersPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));

export default function App() {
  useLiveSite();
  return (
    <ErrorBoundary>
      <BrowserRouter>
        {/* Scroll restoration helper */}
        <ScrollToTop />
        <RouteMetadata />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed top-0 left-0 z-[80] bg-white text-[#0F2A56] font-semibold focus:p-4">Skip to main content</a>

        <div className="min-h-screen flex flex-col bg-white text-[#334155] selection:bg-[#F7931E] selection:text-[#0F2A56]">
          {/* Consistent Corporate Navigation Header across all pages */}
          <Header />

          {/* Dynamic Multi-Page Content Area */}
          <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
            <Suspense fallback={<p role="status" className="p-10 text-center">Loading page…</p>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/industries-we-serve" element={<Navigate to="/industries" replace />} />
                <Route path="/equipment" element={<EquipmentPage />} />
                <Route path="/our-equipment" element={<Navigate to="/equipment" replace />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />

                <Route path="/privacy-policy" element={<PrivacyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>

          {/* Consistent Corporate Footer across all pages */}
          <Footer />
        </div>
        <ToastNotificationHost />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
