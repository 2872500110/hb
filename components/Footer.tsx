
import React from 'react';
import { ViewType } from '../App';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
  currentView: ViewType;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, currentView }) => {
  const handleNav = (view: ViewType) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(view);
  };

  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Products Column */}
          <div>
            <h4 className="text-hilma-blue font-bold uppercase tracking-widest mb-8 border-b border-gray-800 pb-2">Products</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Injectable</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Oral tablets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Erectile</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PCT</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Peptides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">HGH</a></li>
            </ul>
          </div>

          {/* About Column */}
          <div>
            <h4 className="text-hilma-blue font-bold uppercase tracking-widest mb-8 border-b border-gray-800 pb-2">About Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mission</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Production</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Quality standards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">News</a></li>
            </ul>
          </div>

          {/* Protection Column */}
          <div>
            <h4 className="text-hilma-blue font-bold uppercase tracking-widest mb-8 border-b border-gray-800 pb-2">Hilma Protection</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a 
                  href="#" 
                  onClick={handleNav('verification')}
                  className={currentView === 'verification' ? "text-white font-bold" : "hover:text-white transition-colors"}
                >
                  Product verification
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={handleNav('distributor-verification')}
                  className={currentView === 'distributor-verification' ? "text-white font-bold" : "hover:text-white transition-colors"}
                >
                  Distributor verification
                </a>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Product protection</a></li>
              <li>
                <a 
                  href="#" 
                  onClick={handleNav('legit-check')}
                  className={currentView === 'legit-check' ? "text-white font-bold" : "hover:text-white transition-colors"}
                >
                  Is legit Hilma Biocare?
                </a>
              </li>
            </ul>
          </div>

          {/* Verification Callout */}
          <div className="lg:col-span-1">
             <a href="#" onClick={handleNav('verification')} className="flex items-center space-x-3 text-hilma-blue font-bold uppercase mb-6 group">
                <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xl">Product verification</span>
             </a>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">
               Another level of protection is the security code system. Each product unit has its own unique alphanumeric code.
             </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <a href="#" onClick={handleNav('verification')}>
            <img 
              src="https://hilmabiocare.com/wp-content/uploads/2022/03/logo-1.svg" 
              alt="Logo" 
              className="h-10 mb-6 md:mb-0 invert brightness-0" 
            />
          </a>
          <p className="text-gray-500 text-sm">
            © 2013 - {new Date().getFullYear()} Hilma Biocare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
