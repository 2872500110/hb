
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import VerificationSection from './components/VerificationSection';
import LegitCheckSection from './components/LegitCheckSection';
import DistributorVerificationSection from './components/DistributorVerificationSection';
import NewsModal from './components/NewsModal';

export type ViewType = 'verification' | 'legit-check' | 'distributor-verification';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [view, setView] = useState<ViewType>('verification');

  useEffect(() => {
    const isModalShown = localStorage.getItem("isModalShown");
    if (!isModalShown) {
      setIsModalOpen(true);
      localStorage.setItem("isModalShown", "true");
    }
    
    // Check URL hash for simple navigation support
    const hash = window.location.hash;
    if (hash === '#legit-check') {
      setView('legit-check');
    } else if (hash === '#distributor-verification') {
      setView('distributor-verification');
    }
  }, []);

  const closeModal = () => setIsModalOpen(false);
  
  const navigateTo = (newView: ViewType) => {
    setView(newView);
    window.scrollTo(0, 0);
    window.location.hash = newView === 'verification' ? '' : newView;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onNavigate={navigateTo} currentView={view} />
      
      <main className="flex-grow">
        {view === 'verification' && <VerificationSection onNavigate={navigateTo} />}
        {view === 'distributor-verification' && <DistributorVerificationSection onNavigate={navigateTo} />}
        {view === 'legit-check' && <LegitCheckSection onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={navigateTo} currentView={view} />
      
      {isModalOpen && <NewsModal onClose={closeModal} />}
    </div>
  );
};

export default App;
