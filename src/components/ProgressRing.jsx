import React from "react";

/**
 * SVG circular progress indicator
 * percent (0‑100)
 */
const ProgressRing = ({ percent, size = 120, stroke = 8 }) => {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const dash = circ * (1 - percent / 100);

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={stroke}
        stroke="#d1d5db"
        fill="transparent"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${circ} ${circ}`}
        strokeDashoffset={dash}
        stroke="currentColor"
        fill="transparent"
        className="text-primary"
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        className="text-xl font-bold fill-current text-primary"
      >
        {percent}%
      </text>
    </svg>
  );
};

export default ProgressRing;