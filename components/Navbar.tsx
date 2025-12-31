import React, { useState, useRef } from 'react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

interface NavbarProps {
  currentPage: 'home' | 'checkout';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCheckout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigateHome, onNavigateCheckout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  const handleButtonEnter = () => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
    }
  };

  const handleButtonLeave = () => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, { scale: 1, duration: 0.3, ease: 'power2.out' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-brand-dark/50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 relative">
          
          {/* LEFT: Logo */}
          <div className="flex-shrink-0 flex items-center z-10">
            <a 
              href="#hero" 
              onClick={(e) => handleLinkClick(e, 'hero')}
              className="cursor-pointer transition-opacity hover:opacity-80"
              aria-label="Back to top"
            >
              <Logo className="h-10" />
            </a>
          </div>
          
          {/* CENTER: Navigation Links (Desktop only) */}
          {currentPage === 'home' && (
            <div className="hidden md:flex items-center space-x-8 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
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

          {/* RIGHT: CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-4 z-10">
            {/* Animated CTA Button - Desktop */}
            <div className="hidden md:block">
              {currentPage !== 'checkout' && (
                <button 
                  ref={buttonRef}
                  onClick={handleJoinClick}
                  onMouseEnter={handleButtonEnter}
                  onMouseLeave={handleButtonLeave}
                  className="relative px-6 py-2.5 rounded-full text-white font-medium text-sm overflow-hidden group shadow-lg shadow-brand-purple/20"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-[length:200%_auto] animate-gradient-x"></div>
                  <span className="relative z-10">Join Academy</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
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
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-brand-dark border-b border-white/10 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {currentPage === 'home' && (
              <>
                <a 
                  href="#services" 
                  onClick={(e) => handleLinkClick(e, 'services')} 
                  className="block px-3 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
                >
                  Services
                </a>
                <a 
                  href="#testimonials" 
                  onClick={(e) => handleLinkClick(e, 'testimonials')}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
                >
                  Testimonial
                </a>
                <a 
                  href="#pricing" 
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
                >
                  Pricing
                </a>
              </>
            )}
            {currentPage !== 'checkout' && (
              <button 
                onClick={handleJoinClick}
                className="w-full text-center mt-4 block relative px-3 py-4 rounded-xl text-base font-bold text-white overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-[length:200%_auto] animate-gradient-x"></div>
                <span className="relative z-10">Join Academy</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;