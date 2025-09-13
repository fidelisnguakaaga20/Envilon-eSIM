// src/components/icons/MyBuildingIcon.tsx
import React from "react";

const Business = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} // lets you pass className, style, etc.
  >
    <path
      d="M24.5007 2.66675H8.50065C7.02789 2.66675 5.83398 3.86066 5.83398 5.33341V26.6667C5.83398 28.1395 7.02789 29.3334 8.50065 29.3334H24.5007C25.9734 29.3334 27.1673 28.1395 27.1673 26.6667V5.33341C27.1673 3.86066 25.9734 2.66675 24.5007 2.66675Z"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.4993 29.3333V24H20.4993V29.3333M11.166 8H11.1793M21.8327 8H21.846M16.4993 8H16.5127M16.4993 13.3333H16.5127M16.4993 18.6667H16.5127M21.8327 13.3333H21.846M21.8327 18.6667H21.846M11.166 13.3333H11.1793M11.166 18.6667H11.1793"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Business;
