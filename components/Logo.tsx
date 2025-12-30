import React from 'react';

interface LogoProps {
  className?: string;
  withText?: boolean;
  showIcon?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12" }) => {
  return (
    <img 
      src="https://drive.google.com/uc?export=view&id=1KnHN3UYd6sKFfhWDmS39AVJ-AsDahozK" 
      alt="Stuck In Profit" 
      className={`w-auto object-contain ${className}`}
    />
  );
};