import React, { useState, useEffect } from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'white'; // light: dark navy text, dark: white text, white: all white
}

export default function Logo({ className = "h-12", variant }: LogoProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  // Determine active variant (defaulting to auto-detected theme if not provided)
  const activeVariant = variant || (isDark ? 'dark' : 'light');
  const textColor = activeVariant === 'light' ? '#061c4f' : '#ffffff';
  const taglineColor = activeVariant === 'light' ? '#0d1b3e' : '#ffffff';
  const goldColor = '#F1B51A';
  
  return (
    <svg 
      viewBox="0 0 540 150" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Swoosh gradient - from deep electric blue to cyan/light blue */}
        <linearGradient id="swooshGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0055ff" />
          <stop offset="40%" stopColor="#0088ff" />
          <stop offset="100%" stopColor="#00c8ff" />
        </linearGradient>
        {/* X gradient - bright electric blue to cyan */}
        <linearGradient id="xGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0d6efd" />
          <stop offset="100%" stopColor="#00a2ff" />
        </linearGradient>
      </defs>

      {/* "A" character - we'll render it as a custom path or structured text so it integrates perfectly */}
      <text 
        x="20" 
        y="100" 
        fill={textColor} 
        fontFamily="Inter, system-ui, -apple-system, sans-serif" 
        fontSize="100" 
        fontWeight="900"
        letterSpacing="-3"
      >
        A
      </text>

      {/* Swoosh on the A */}
      {/* Arcs over the crossbar of A */}
      <path 
        d="M 21,95 C 24,80 50,68 94,62 C 60,68 36,81 21,95 Z" 
        fill="url(#swooshGrad)" 
      />

      {/* "cademi" text */}
      <text 
        x="92" 
        y="100" 
        fill={textColor} 
        fontFamily="Inter, system-ui, -apple-system, sans-serif" 
        fontSize="100" 
        fontWeight="900"
        letterSpacing="-5"
      >
        cademi
      </text>

      {/* Stylized "x" as a checkmark */}
      {/* We draw the two intersecting thick bars of the X */}
      {/* Bar 1 (Top-Left to Bottom-Right): X starting at 445, Y from 42 to 100 */}
      <path 
        d="M 444,52 L 464,52 L 500,100 L 480,100 Z" 
        fill="url(#xGrad)" 
      />
      {/* Bar 2 (Bottom-Left to Top-Right checkmark): X starting at 444, Y from 100 to 20 */}
      {/* This rises higher than the top-left bar, creating the distinctive checkmark tick */}
      <path 
        d="M 444,100 L 464,100 L 522,24 L 502,24 Z" 
        fill="url(#xGrad)" 
      />

      {/* Underline & Tagline: LEARN • GROW • EXCEL */}
      {/* Left Gold Line */}
      <line 
        x1="20" 
        y1="126" 
        x2="95" 
        y2="126" 
        stroke={goldColor} 
        strokeWidth="4" 
        strokeLinecap="round" 
      />

      {/* "LEARN" text */}
      <text 
        x="108" 
        y="131" 
        fill={taglineColor} 
        fontFamily="Inter, system-ui, -apple-system, sans-serif" 
        fontSize="16" 
        fontWeight="800"
        letterSpacing="6"
      >
        LEARN
      </text>

      {/* Gold Dot 1 */}
      <circle 
        cx="210" 
        cy="126" 
        r="4.5" 
        fill={goldColor} 
      />

      {/* "GROW" text */}
      <text 
        x="231" 
        y="131" 
        fill={taglineColor} 
        fontFamily="Inter, system-ui, -apple-system, sans-serif" 
        fontSize="16" 
        fontWeight="800"
        letterSpacing="6"
      >
        GROW
      </text>

      {/* Gold Dot 2 */}
      <circle 
        cx="331" 
        cy="126" 
        r="4.5" 
        fill={goldColor} 
      />

      {/* "EXCEL" text */}
      <text 
        x="352" 
        y="131" 
        fill={taglineColor} 
        fontFamily="Inter, system-ui, -apple-system, sans-serif" 
        fontSize="16" 
        fontWeight="800"
        letterSpacing="6"
      >
        EXCEL
      </text>

      {/* Right Gold Line */}
      <line 
        x1="445" 
        y1="126" 
        x2="520" 
        y2="126" 
        stroke={goldColor} 
        strokeWidth="4" 
        strokeLinecap="round" 
      />
    </svg>
  );
}
