import React, { useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PricingProps {
  onNavigateCheckout: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onNavigateCheckout }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    gsap.set(containerRef.current, { y: 40, opacity: 0, autoAlpha: 0 });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.to(containerRef.current, {
          y: 0,
          opacity: 1,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out"
        });
      },
      once: true
    });
  }, []);

  const handleMouseEnter = () => {
    gsap.to(buttonRef.current, { scale: 1.05, duration: 0.3, ease: "back.out(1.7)" });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, { scale: 1, duration: 0.3, ease: "power2.out" });
  };

  return (
    <section id="pricing" className="py-24 relative z-10 scroll-mt-20">
      <div className="container mx-auto px-4 text-center">
        <div ref={containerRef} className="flex flex-col items-center gap-6 opacity-0 invisible">
          <div className="text-base font-semibold text-brand-orange uppercase tracking-widest">
             Get Lifetime Access for ₦50,000
          </div>
          
          <button 
            ref={buttonRef}
            onClick={onNavigateCheckout}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative inline-flex items-center justify-center min-w-[280px]"
          >
             <div className="absolute inset-0 transition-all duration-1000 opacity-70 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange rounded-full blur-lg group-hover:opacity-100 group-hover:blur-xl group-hover:duration-200"></div>
             <div className="relative inline-flex items-center justify-center w-full px-8 py-5 text-lg font-bold text-white transition-all duration-200 bg-black border border-white/10 font-sans rounded-full hover:bg-white/5">
               JOIN THE ACADEMY NOW
               <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </div>
           </button>

           <div className="flex items-center gap-2 text-gray-500 text-sm">
             <ShieldCheck size={16} className="text-green-500" />
             <span>No monthly subscriptions. Just pure value.</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;