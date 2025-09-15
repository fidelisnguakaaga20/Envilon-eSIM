// src/components/icons/MyTrendIcon.tsx
import React from "react";

const Trend = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} // allows className, style, etc.
  >
    <path
      d="M16 7H22V13"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 7L13.5 15.5L8.5 10.5L2 17"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Trend;
