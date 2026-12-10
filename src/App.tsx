import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DemoBanner } from './components/common/DemoBanner';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ReportLostPage } from './pages/ReportLostPage';
import { ReportFoundPage } from './pages/ReportFoundPage';
import { InvestigationPage } from './pages/InvestigationPage';
import { VerificationPage } from './pages/VerificationPage';
import { RecoveryPage } from './pages/RecoveryPage';
import { StaffAdminPage } from './pages/StaffAdminPage';
import { CampusIntelligencePage } from './pages/CampusIntelligencePage';
import { InvestigationCommandPage } from './pages/InvestigationCommandPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { api } from './lib/api';

export const App: React.FC = () => {
  const [resetKey, setResetKey] = useState(0);

  const handleResetDemo = async () => {
    await api.resetDemo();
    setResetKey((prev) => prev + 1);
  };

  return (
    <BrowserRouter key={resetKey}>
      <div className="min-h-screen flex flex-col bg-[#0B0E14] text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-200">

        {/* WCAG Skip to Main Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:font-bold focus:rounded-xl focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Demo Banner */}
        <DemoBanner onResetDemo={handleResetDemo} />

        {/* Navigation Header */}
        <Navbar />

        {/* Main Content Landmark */}
        <main id="main-content" tabIndex={-1} aria-label="Main Content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 focus:outline-none">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/report-lost" element={<ReportLostPage />} />
            <Route path="/report-found" element={<ReportFoundPage />} />
            <Route path="/campus-intelligence" element={<CampusIntelligencePage />} />
            <Route path="/command-centre" element={<InvestigationCommandPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/investigations" element={<InvestigationCommandPage />} />
            <Route path="/investigations/:id" element={<InvestigationPage />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/recovery" element={<RecoveryPage />} />
            <Route path="/staff-portal" element={<StaffAdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
};
