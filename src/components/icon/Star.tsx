// src/components/icon/Star.tsx
import React from 'react';

const Star = ({ className = '' }: { className?: string }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M7.99992 1.33301L10.0599 5.50634L14.6666 6.17968L11.3333 9.42634L12.1199 14.013L7.99992 11.8463L3.87992 14.013L4.66659 9.42634L1.33325 6.17968L5.93992 5.50634L7.99992 1.33301Z"
      fill="#EB9653"
      stroke="#EB9653"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Star;
