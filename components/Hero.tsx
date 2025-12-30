import React from 'react';
import { TrendingUp, Users, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div id="hero" className="relative min-h-screen flex flex-col justify-center items-center pt-20">
      
      {/* Note: Background elements moved to App.tsx to be global */}

      <div className="container mx-auto px-4 z-10 text-center max-w-6xl">
        
        {/* Top Badge */}
        <div className="inline-flex items-center justify-center mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-pink to-brand-orange rounded-full opacity-75 blur group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative flex items-center gap-2 px-4 py-2 bg-black rounded-full border border-white/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
              </span>
              <span className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
                New Enrollment Open
              </span>
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <span className="block text-gray-200">Stop Guessing the Markets.</span>
          <span className="block mt-2">
            Start Trading 
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-orange px-3">
              With an Edge.
            </span>
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Master the art of profitable trading with expert guidance, real-time trade alerts, and a community that has your back. 
          <span className="block mt-2 text-white font-medium">All for a one-time investment.</span>
        </p>

        {/* Feature Grid */}
        <div id="services" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto animate-fade-in-up scroll-mt-24" style={{ animationDelay: '0.4s' }}>
          
          {/* Card 1: Expert Mentorship */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group text-left flex flex-col h-full">
            <div className="mb-6 text-white">
              <TrendingUp size={32} className="text-white fill-white" />
            </div>
            <h3 className="text-white text-xl font-medium mb-3">Expert Mentorship</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Learn the strategies that actually work from experienced traders who walk the talk.
            </p>
          </div>

          {/* Card 2: Precision Signals */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group text-left flex flex-col h-full">
            <div className="mb-6 text-white">
              <Zap size={32} className="text-white fill-white" />
            </div>
            <h3 className="text-white text-xl font-medium mb-3">Precision Signals</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Get high-probability setups delivered directly to your phone. Never miss a move.
            </p>
          </div>

          {/* Card 3: Private Community */}
          <div className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group text-left flex flex-col h-full">
            <div className="mb-6 text-white">
              <Users size={32} className="text-white fill-white" />
            </div>
            <h3 className="text-white text-xl font-medium mb-3">Private Community</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Network and grow with serious traders. Your environment dictates your success.
            </p>
          </div>

        </div>
      </div>
      
      {/* Bottom fade moved to main app layout or handled by spacing */}
    </div>
  );
};

export default Hero;