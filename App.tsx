import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Checkout from './components/Checkout';
import BackgroundParticles from './components/BackgroundParticles';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'checkout'>('home');

  const navigateToHome = (sectionId?: string) => {
    setCurrentPage('home');
    if (sectionId) {
      // Allow time for the DOM to render the home page content
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToCheckout = () => {
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#020410] text-white selection:bg-brand-pink selection:text-white font-sans">
      
      {/* Global Background Layer */}
      <div className="fixed inset-0 z-0 w-full h-full pointer-events-none">
        {/* Spline Background Video */}
        <iframe 
          src='https://my.spline.design/unchained-Pl0dPRgwCpzJV9cCAGmibZNf/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="w-full h-full opacity-40 mix-blend-screen scale-125"
          allow="autoplay"
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-brand-dark/60"></div>
        
        {/* Background Ambience */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#020410] to-[#020410] -z-10" />
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-purple/10 blur-[120px] rounded-full pointer-events-none -z-10" />
        
        <BackgroundParticles />
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
        <Navbar 
          currentPage={currentPage}
          onNavigateHome={navigateToHome}
          onNavigateCheckout={navigateToCheckout}
        />
        
        <main>
          {currentPage === 'home' ? (
            <>
              <Hero />
              <Testimonials />
              <Pricing onNavigateCheckout={navigateToCheckout} />
            </>
          ) : (
            <Checkout onBack={() => navigateToHome()} />
          )}
        </main>
        
        {/* Footer */}
        <footer className="border-t border-white/5 bg-black/60 backdrop-blur-md py-12 relative z-10">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Stuckinprofit Trading Academy. All rights reserved.
            </p>
            <div className="flex justify-center gap-6 mt-4">
              <a href="https://www.youtube.com/channel/UC20qtz5m3TTSKjs8-XEmlBw" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors">Youtube</a>
              <a href="#" className="text-gray-600 hover:text-white transition-colors">Instagram</a>
              <a href="https://t.me/stuckinprofitupdates" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors">Telegram</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;