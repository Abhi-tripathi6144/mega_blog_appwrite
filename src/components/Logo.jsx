import React from 'react';

function Logo({ width = "100%" }) {
  return (
    <div style={{ width }} className="flex items-center justify-center">
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        {/* Outer Circular Accent */}
        <circle cx="50" cy="50" r="45" stroke="black" strokeWidth="4" strokeDasharray="60 20" />
        
        {/* Orange Flame Background */}
        <path 
          d="M50 15 C30 40 35 65 50 85 C65 65 70 40 50 15 Z" 
          fill="#F97316" 
          className="animate-pulse duration-1000"
        />
        
        {/* Blue Pen/Quill Nib */}
        <path 
          d="M42 50 L58 50 L50 85 Z" 
          fill="#1E3A8A" 
        />
        <path 
          d="M50 50 L50 75" 
          stroke="white" 
          strokeWidth="2" 
        />
        
        {/* Abstract Book/Base */}
        <path 
          d="M35 85 Q50 95 65 85 L65 90 Q50 100 35 90 Z" 
          fill="#3B82F6" 
        />
      </svg>
    </div>
  );
}

export default Logo;