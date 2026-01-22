
import React from 'react';
import { ViewType } from '../App';

interface HeaderProps {
  onNavigate: (view: ViewType) => void;
  currentView: ViewType;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('verification');
  };

  const handleRefreshOrNav = (e: React.MouseEvent) => {
    e.preventDefault();
    if (currentView === 'verification') {
      window.location.reload();
    } else {
      onNavigate('verification');
    }
  };

  return (
    <header className="bg-white border-b border-gray-50 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Logo Placeholder - Usually Hilma Biocare logo */}
          <div className="flex-shrink-0">
            <a href="/" onClick={handleLogoClick} className="block">
              <img 
                src="https://hilmabiocare.com/wp-content/uploads/2022/03/logo-1.svg" 
                alt="Hilma Biocare" 
                className="h-10"
              />
            </a>
          </div>

          {/* Right Section */}
          <div className="flex items-center">
            <button 
              onClick={handleRefreshOrNav}
              className="flex items-center space-x-2 px-6 py-2.5 bg-[#00d1ff] text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all hover:bg-[#00c0eb] shadow-md shadow-cyan-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>PRODUCT VERIFICATION</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
