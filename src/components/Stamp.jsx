import React from 'react';

let ringIdCounter = 0;

// The recurring ink-stamp seal used across pages as the site's signature element.
export const Stamp = React.memo(function Stamp({ variant = 'rust', size = 'lg', rotate = -6 }) {
  const ringId = React.useMemo(() => `ringpath-${ringIdCounter++}`, []);
  const colorClass = variant === 'forest' ? 'stamp forest' : variant === 'saffron' ? 'stamp saffron' : 'stamp';
  const sizeClass = size === 'sm' ? 'stamp-sm' : '';

  return (
    <svg
      className={`${colorClass} ${sizeClass}`.trim()}
      viewBox="0 0 160 160"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <defs>
        <path id={ringId} d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
      </defs>
      <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="80" cy="80" r="58" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 4" />
      <text fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="2" fill="currentColor">
        <textPath href={`#${ringId}`} startOffset="2%">
          GRAMVIGO · BULK &amp; FRESH · WHOLESALE ·
        </textPath>
      </text>
      <path d="M80 55c-9 7-15 15-15 23a15 15 0 0 0 30 0c0-8-6-16-15-23Z" fill="currentColor" />
      <path d="M62 108h36M66 116h28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
});
