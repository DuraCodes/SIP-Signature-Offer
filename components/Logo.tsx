import React from 'react';

interface LogoProps {
  className?: string;
  withText?: boolean;
  showIcon?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="Stuck In Profit Logo"
    >
      <defs>
        <linearGradient id="logo_gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b92b9c" /> {/* Brand Purple */}
          <stop offset="50%" stopColor="#d946ef" /> {/* Brand Pink */}
          <stop offset="100%" stopColor="#f97316" /> {/* Brand Orange */}
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* Stylized S shape with Arrow */}
      <path 
        d="M 30 75 
           C 5 75, 5 50, 45 50 
           C 85 50, 85 25, 60 25 
           L 85 10" 
        stroke="url(#logo_gradient)" 
        strokeWidth="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Arrow Head */}
      <path 
        d="M 65 10 L 85 10 L 85 30" 
        stroke="url(#logo_gradient)" 
        strokeWidth="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};