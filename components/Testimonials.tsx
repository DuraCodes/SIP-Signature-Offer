import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Martyn is a young trader from Philly, currently running his firm from the heart of NY. He trades the financial markets alongside maximizing his streams of income.",
    name: "Martyn Kingsley",
    role: "Manhattan / New York / Philly.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "An 18-year-old trader, the youngest on campus. Currently earning over six figures from trading, and he hasn't even started college yet.",
    name: "Mika",
    role: "Berlin, Germany",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "The only fisherman I know that trades. We call him T, the silent trader. He actively takes signals and profits from them while fishing and working his side hustles, creating financial freedom with ease.",
    name: "T Wanbee",
    role: "Berlin, Germany",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "Best investment I've made. No fluff, just straight value and actionable strategies that you can apply immediately.",
    name: "Daniel Foster",
    role: "Part-time Trader",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "I was skeptical at first, but the results speak for themselves. The risk management advice alone saved me more than the cost of entry.",
    name: "Mitchell Apparel",
    role: "Swing Trader",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "Finally a course that teaches you how to fish instead of just giving you fish. The educational content is top notch.",
    name: "Lucas Bennett",
    role: "Architect",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

const Testimonials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Initial States
    gsap.set(headerRef.current, { y: 30, opacity: 0, autoAlpha: 0 });
    gsap.set(cardsRef.current, { y: 50, opacity: 0, autoAlpha: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });

    tl.to(headerRef.current, {
      y: 0,
      opacity: 1,
      autoAlpha: 1,
      duration: 0.8,
      ease: "power3.out"
    })
    .to(cardsRef.current, {
      y: 0,
      opacity: 1,
      autoAlpha: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    }, "-=0.4");

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToCardsRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 relative z-10 overflow-hidden">
        {/* Decorative separator */}
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={headerRef} className="text-center mb-16 opacity-0 invisible">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            What Our Members Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our clients' words reflect our commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              ref={addToCardsRef}
              onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -5, duration: 0.3, ease: 'power2.out' })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: 'power2.out' })}
              className="bg-black/40 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 flex flex-col justify-between opacity-0 invisible"
            >
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {testimonial.quote}
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border border-white/20 blur-[3px]"
                />
                <div>
                  <h4 className="text-white font-medium">{testimonial.name}</h4>
                  <p className="text-brand-pink text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;