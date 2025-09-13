// src/components/icons/MyClockIcon.tsx
import React from "react";

const Time = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} // allows className, style, etc.
  >
    <path
      d="M16.4993 29.3334C23.8631 29.3334 29.8327 23.3639 29.8327 16.0001C29.8327 8.63628 23.8631 2.66675 16.4993 2.66675C9.13555 2.66675 3.16602 8.63628 3.16602 16.0001C3.16602 23.3639 9.13555 29.3334 16.4993 29.3334Z"
      stroke="currentColor" // inherits text color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.5 8V16L21.8333 18.6667"
      stroke="currentColor" // inherits text color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Time;