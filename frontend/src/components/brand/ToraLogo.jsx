import React from 'react';

const ToraLogo = ({ className = '', size = 'md', showText = true, animated = true }) => {
  const sizes = {
    sm: { icon: 40, text: 'text-lg' },
    md: { icon: 60, text: 'text-2xl' },
    lg: { icon: 80, text: 'text-3xl' },
    xl: { icon: 120, text: 'text-4xl' },
  };

  const { icon, text } = sizes[size] || sizes.md;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Logo Symbol */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animated ? 'animate-logo-glow' : ''}
      >
        <defs>
          {/* Premium Gold Gradient */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="25%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFF8DC" />
            <stop offset="75%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
          {/* Shimmer Animation Gradient */}
          <linearGradient id="shimmerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B">
              <animate attributeName="stop-color" values="#B8860B;#FFD700;#B8860B" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="50%" stopColor="#FFF8DC">
              <animate attributeName="stop-color" values="#FFF8DC;#FFFACD;#FFF8DC" dur="3s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#D4AF37">
              <animate attributeName="stop-color" values="#D4AF37;#FFD700;#D4AF37" dur="3s" repeatCount="indefinite" />
            </stop>
          </linearGradient>
          {/* Glow Filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer Circle */}
        <circle
          cx="100"
          cy="100"
          r="95"
          stroke="url(#shimmerGradient)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />
        
        {/* Inner Circle */}
        <circle
          cx="100"
          cy="100"
          r="85"
          stroke="url(#goldGradient)"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />
        
        {/* Triskelion-like Symbol - Three curved elements */}
        <g fill="url(#shimmerGradient)" filter="url(#glow)">
          {/* First curve */}
          <path d="M100 45 Q130 55, 145 85 Q155 115, 135 140 Q115 160, 100 155 Q110 130, 105 105 Q100 80, 100 45" />
          {/* Second curve */}
          <path d="M100 45 Q70 55, 55 85 Q45 115, 65 140 Q85 160, 100 155 Q90 130, 95 105 Q100 80, 100 45" transform="rotate(120, 100, 100)" />
          {/* Third curve */}
          <path d="M100 45 Q70 55, 55 85 Q45 115, 65 140 Q85 160, 100 155 Q90 130, 95 105 Q100 80, 100 45" transform="rotate(240, 100, 100)" />
        </g>
        
        {/* Center dot */}
        <circle cx="100" cy="100" r="8" fill="url(#shimmerGradient)" filter="url(#glow)" />
        
        {/* Decorative inner elements */}
        <circle cx="100" cy="100" r="25" stroke="url(#goldGradient)" strokeWidth="1" fill="none" opacity="0.6" />
      </svg>
      
      {/* Text */}
      {showText && (
        <div className="mt-2 text-center">
          <h1 className={`${text} font-['Playfair_Display'] tracking-[0.3em] gold-text font-semibold`}>
            TORA
          </h1>
          <div className="flex items-center justify-center gap-3 mt-1">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
            <span className="text-yellow-500/80 text-xs tracking-[0.4em] font-light">BULLION</span>
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ToraLogo;
