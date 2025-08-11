import React from 'react';

const Logo = ({ w = 200, h = 76, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={w}
      height={h}
      viewBox="0 0 360 120"
      role="img"
      aria-label="Airhub logo"
      preserveAspectRatio="xMidYMid meet"
      {...props}
    >
      <defs>
        {/* subtle drop shadow for pin */}
        <filter id="pinShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Icon (left) */}
      <g transform="translate(26,12)">
        {/* dark pin body */}
        <g filter="url(#pinShadow)">
          <path
            d="M48 0C35.6 0 25.6 9.6 24.5 22.6 21.6 47 48 84 48 84s26.4-37 23.5-61.4C70.4 9.6 60.4 0 48 0z"
            fill="#0a10c4"               /* dark navy */
            stroke="#0f172a"
            strokeWidth="1.2"
            strokeOpacity="0.9"
            style={{ vectorEffect: 'non-scaling-stroke' }}
          />
        </g>

        {/* inner white circle (shine/window) */}
        <circle cx="48" cy="28" r="9" fill="#ffffff" opacity="0.98" />

        {/* rooftop (house) - light green */}
        <path
          d="M24 38 L48 18 L72 38 L72 54 L24 54 Z"
          fill="#34D399"               /* light green */
          transform="translate(0,6)"
        />

        {/* door - slightly darker green for contrast */}
        <rect
          x="44"
          y="44"
          width="8"
          height="10"
          rx="1"
          fill="#059669"               /* darker green door */
          transform="translate(0,6)"
        />
      </g>

      {/* Wordmark centered in canvas */}
      <g>
        {/* subtle low-opacity shadow behind text for depth */}
        <text
          x="180"
          y="76"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="Inter, Segoe UI, Roboto, Arial, sans-serif"
          fontWeight="800"
          fontSize="36"
          letterSpacing="-0.5px"
          fill="#000"
          opacity="0.06"
        >
          <tspan>Air</tspan>
          <tspan dx="8">hub</tspan>
        </text>

        {/* main text: 'Air' (light green) and 'hub' (dark) */}
        <text
          x="180"
          y="74"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="Inter, Segoe UI, Roboto, Arial, sans-serif"
          fontWeight="800"
          fontSize="34"
          letterSpacing="-0.5px"
        >
          <tspan fill="#34D399">Air</tspan>
          <tspan dx="8" fill="#081826">
            hub
          </tspan>
        </text>
      </g>
    </svg>
  );
};

export default Logo;
