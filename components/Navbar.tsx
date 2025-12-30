import React, { useState } from 'react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'checkout';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCheckout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigateHome, onNavigateCheckout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id?: string) => {
    e.preventDefault();
    if (id) {
      onNavigateHome(id);
    } else {
      onNavigateHome();
    }
    setIsOpen(false);
  };

  const handleJoinClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onNavigateCheckout();
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-brand-dark/50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <a 
              href="#hero" 
              onClick={(e) => handleLinkClick(e, 'hero')}
              className="cursor-pointer transition-opacity hover:opacity-80"
              aria-label="Back to top"
            >
              <Logo className="h-10" />
            </a>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {currentPage === 'home' && (
              <div className="flex items-center space-x-8">
                <a 
                  href="#services" 
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  Services
                </a>
                <a 
                  href="#testimonials" 
                  onClick={(e) => handleLinkClick(e, 'testimonials')}
                  className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  Testimonial
                </a>
                <a 
                  href="#pricing" 
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  Pricing
                </a>
              </div>
            )}

            {/* Animated CTA Button */}
            {currentPage !== 'checkout' && (
              <button 
                onClick={handleJoinClick}
                className="relative px-6 py-2.5 rounded-full text-white font-medium text-sm overflow-hidden group shadow-lg shadow-brand-purple/20 transition-all hover:scale-105 hover:shadow-brand-pink/40"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-[length:200%_auto] animate-gradient-x"></div>
                <span className="relative z-10">Join Academy</span>
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-brand-dark border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a 
              href="#services" 
              onClick={(e) => handleLinkClick(e, 'services')} 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
            >
              Services
            </a>
            <a 
              href="#testimonials" 
              onClick={(e) => handleLinkClick(e, 'testimonials')}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
            >
              Testimonial
            </a>
            <a 
              href="#pricing" 
              onClick={(e) => handleLinkClick(e, 'pricing')}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
            >
              Pricing
            </a>
            <button 
               onClick={handleJoinClick}
               className="w-full text-left mt-4 block relative px-3 py-3 rounded-md text-base font-medium text-white overflow-hidden group"
            >
               <div className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-[length:200%_auto] animate-gradient-x"></div>
               <span className="relative z-10">Join Academy</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;