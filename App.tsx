import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import NewsSection from './components/NewsSection';
import HowToHelpSection from './components/HowToHelpSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import CooperacaoInternacional from './components/CooperacaoInternacional';
import Footer from './components/Footer';
import Admin from './pages/Admin';
import { initializeData } from './api';

const MainSite: React.FC<{ onNavigateToAdmin: () => void }> = ({ onNavigateToAdmin }) => (
  <>
    <Navbar />
    <main>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <HowToHelpSection />
      <NewsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
    <CooperacaoInternacional />
    <Footer onNavigateToAdmin={onNavigateToAdmin} />
  </>
);

const App: React.FC = () => {
  const [view, setView] = useState<'main' | 'admin'>('main');

  useEffect(() => {
    // Initialize localStorage with default data if it's empty
    initializeData();
  }, []);
  
  const renderView = () => {
    if (view === 'admin') {
      return <Admin onNavigateHome={() => setView('main')} />;
    }
    return <MainSite onNavigateToAdmin={() => setView('admin')} />;
  };

  return (
    <div className="bg-white font-roboto text-gray-800">
      {renderView()}
    </div>
  );
};

export default App;