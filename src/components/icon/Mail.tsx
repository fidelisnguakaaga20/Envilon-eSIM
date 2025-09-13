// src/components/icons/MyMailIcon.tsx
import React from "react";

const Mail = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} // allows className, style, etc.
  >
    <path
      d="M27.166 5.33325H5.83268C4.35992 5.33325 3.16602 6.52716 3.16602 7.99992V23.9999C3.16602 25.4727 4.35992 26.6666 5.83268 26.6666H27.166C28.6388 26.6666 29.8327 25.4727 29.8327 23.9999V7.99992C29.8327 6.52716 28.6388 5.33325 27.166 5.33325Z"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M29.8327 9.33325L17.8727 16.9333C17.461 17.1912 16.9851 17.3279 16.4993 17.3279C16.0136 17.3279 15.5377 17.1912 15.126 16.9333L3.16602 9.33325"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Mail;
