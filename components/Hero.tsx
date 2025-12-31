import React, { useEffect, useRef } from 'react';
import { TrendingUp, Users, Zap } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Hero Entrance Animation
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state set via CSS or GSAP set to avoid flash
    gsap.set([badgeRef.current, titleRef.current, subtitleRef.current], { y: 30, opacity: 0, autoAlpha: 0 });
    
    tl.to([badgeRef.current, titleRef.current, subtitleRef.current], {
      duration: 1,
      y: 0,
      opacity: 1,
      autoAlpha: 1,
      stagger: 0.2,
      delay: 0.2
    });

    // Services Scroll Animation
    gsap.set(cardsRef.current, { y: 50, opacity: 0, autoAlpha: 0 });

    ScrollTrigger.create({
      trigger: servicesRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(cardsRef.current, {
          duration: 0.8,
          y: 0,
          opacity: 1,
          autoAlpha: 1,
          stagger: 0.15,
          ease: 'power3.out'
        });
      },
      once: true
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToCardsRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { scale: 1.02, duration: 0.3, ease: 'power2.out' });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: 'power2.out' });
  };

  return (
    <div id="hero" ref={containerRef} className="relative min-h-screen flex flex-col justify-center items-center pt-32 md:pt-40">
      
      <div className="container mx-auto px-4 z-10 text-center max-w-6xl">
        
        {/* Top Badge */}
        <div ref={badgeRef} className="inline-flex items-center justify-center mb-10 opacity-0 invisible">
          <div className="relative group cursor-pointer" 
               onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.3 })}
               onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.3 })}>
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
        <h1 ref={titleRef} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight opacity-0 invisible">
          <span className="block text-gray-200">Stop Guessing the Markets.</span>
          <span className="block mt-2">
            Start Trading 
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-orange px-3">
              With an Edge.
            </span>
          </span>
        </h1>

        {/* Sub-headline */}
        <p ref={subtitleRef} className="mt-6 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed opacity-0 invisible">
          Master the art of profitable trading with expert guidance, real-time trade alerts, and a community that has your back. 
          <span className="block mt-2 text-white font-medium">All for a one-time investment.</span>
        </p>

        {/* Feature Grid */}
        <div id="services" ref={servicesRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto scroll-mt-24">
          
          {/* Card 1: Expert Mentorship */}
          <div 
            ref={addToCardsRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/5 transition-colors duration-300 group text-left flex flex-col h-full opacity-0 invisible cursor-default"
          >
            <div className="mb-6 text-white">
              <TrendingUp size={32} className="text-white fill-white" />
            </div>
            <h3 className="text-white text-xl font-medium mb-3">Expert Mentorship</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Learn the strategies that actually work from experienced traders who walk the talk.
            </p>
          </div>

          {/* Card 2: Precision Signals */}
          <div 
            ref={addToCardsRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/5 transition-colors duration-300 group text-left flex flex-col h-full opacity-0 invisible cursor-default"
          >
            <div className="mb-6 text-white">
              <Zap size={32} className="text-white fill-white" />
            </div>
            <h3 className="text-white text-xl font-medium mb-3">Precision Signals</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Get high-probability setups delivered directly to your phone. Never miss a move.
            </p>
          </div>

          {/* Card 3: Private Community */}
          <div 
            ref={addToCardsRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/5 transition-colors duration-300 group text-left flex flex-col h-full opacity-0 invisible cursor-default"
          >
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
    </div>
  );
};

export default Hero;