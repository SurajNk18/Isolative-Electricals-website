/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastNotificationHost } from './notifications/ToastNotificationHost';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        {/* Scroll restoration helper */}
        <ScrollToTop />

        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] selection:bg-[#EA580C] selection:text-white">
          {/* Consistent Corporate Navigation Header across all pages */}
          <Header />

          {/* Dynamic Multi-Page Content Area */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/industries-we-serve" element={<IndustriesPage />} />
              <Route path="/equipment" element={<EquipmentPage />} />
              <Route path="/our-equipment" element={<EquipmentPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />

              {/* Fallback route to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Consistent Corporate Footer across all pages */}
          <Footer />
        </div>
        <ToastNotificationHost />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
