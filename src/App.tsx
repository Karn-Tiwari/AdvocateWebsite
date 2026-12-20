import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BciNoticeModal } from './components/BciNoticeModal';
import { MobileQuickBar } from './components/MobileQuickBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PracticeAreasPage } from './pages/PracticeAreasPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { CompliancePage } from './pages/CompliancePage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

const PageRouter: React.FC = () => {
  const { currentPath } = useApp();

  const normalized =
    currentPath.length > 1 && currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath;

  if (normalized === '/' || normalized === '') {
    return <HomePage />;
  }
  if (normalized === '/about') {
    return <AboutPage />;
  }
  if (normalized === '/practice-areas') {
    return <PracticeAreasPage />;
  }
  if (normalized === '/blog') {
    return <BlogListPage />;
  }
  if (normalized.startsWith('/blog/')) {
    const slug = normalized.replace('/blog/', '');
    return <BlogDetailPage slug={slug} />;
  }
  if (normalized === '/faq') {
    return <FaqPage />;
  }
  if (normalized === '/contact') {
    return <ContactPage />;
  }
  if (normalized === '/appointment') {
    return <AppointmentPage />;
  }
  if (normalized === '/privacy-policy') {
    return <CompliancePage type="privacy" />;
  }
  if (normalized === '/legal-disclaimer') {
    return <CompliancePage type="disclaimer" />;
  }
  if (normalized === '/professional-conduct') {
    return <CompliancePage type="conduct" />;
  }
  if (normalized === '/admin') {
    return <AdminPage />;
  }

  return <NotFoundPage />;
};

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#252525] font-sans-legal">
        <BciNoticeModal />
        <Navbar />
        <main className="flex-1">
          <PageRouter />
        </main>
        <Footer />
        <MobileQuickBar />
      </div>
    </AppProvider>
  );
}

export default App;
