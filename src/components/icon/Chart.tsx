// src/components/icons/MyChartIcon.tsx
import React from "react";

const Chart = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} // lets you pass className, style, etc.
  >
    <path
      d="M4.5 4V25.3333C4.5 26.0406 4.78095 26.7189 5.28105 27.219C5.78115 27.719 6.45942 28 7.16667 28H28.5"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24.5 22.6667V12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.834 22.6665V6.6665"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.166 22.6665V18.6665"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Chart;
