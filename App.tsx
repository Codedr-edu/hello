import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { UserProvider } from './context/UserContext';
import { HomePage } from './pages/HomePage';
import { SelfDiscoveryPage } from './pages/SelfDiscoveryPage';
import { GlowUpPlannerPage } from './pages/GlowUpPlannerPage';
import { MindMoodPage } from './pages/MindMoodPage';
import { StyleSelfCarePage } from './pages/StyleSelfCarePage';
import { DashboardPage } from './pages/DashboardPage';
import { CommunityPage } from './pages/CommunityPage';
import { FinanceFlowPage } from './pages/FinanceFlowPage';
import { LabPage } from './pages/LabPage';
export function App() {
  // Smooth scroll functionality
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        const id = target.getAttribute('href')?.substring(1);
        const element = document.getElementById(id || '');
        if (element) {
          e.preventDefault();
          element.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);
  return <UserProvider>
      <BrowserRouter>
        <div className="celestial-bg min-h-screen">
          <BackgroundAnimation />
          <Header />
          <main className="pt-24 pb-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/self-discovery" element={<SelfDiscoveryPage />} />
              <Route path="/glow-up-planner" element={<GlowUpPlannerPage />} />
              <Route path="/mind-mood" element={<MindMoodPage />} />
              <Route path="/style-self-care" element={<StyleSelfCarePage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/finance-flow" element={<FinanceFlowPage />} />
              <Route path="/lab" element={<LabPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </UserProvider>;
}