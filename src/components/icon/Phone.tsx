import React from 'react';

const Phone = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M22.6667 2.6665H9.33341C7.86066 2.6665 6.66675 3.86041 6.66675 5.33317V26.6665C6.66675 28.1393 7.86066 29.3332 9.33341 29.3332H22.6667C24.1395 29.3332 25.3334 28.1393 25.3334 26.6665V5.33317C25.3334 3.86041 24.1395 2.6665 22.6667 2.6665Z"
        stroke="currentColor"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 24H16.0133"
        stroke="currentColor"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Phone;
