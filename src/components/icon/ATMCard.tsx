import React from 'react';

const ATMCard = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={32}
    height={32}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.3359 16H18.6693"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.3359 10.6665H18.6693"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.6693 28.0002V24.0002C18.6693 23.2929 18.3883 22.6146 17.8882 22.1145C17.3881 21.6144 16.7098 21.3335 16.0026 21.3335C15.2954 21.3335 14.6171 21.6144 14.117 22.1145C13.6169 22.6146 13.3359 23.2929 13.3359 24.0002V28.0002"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.9974 13.3335H5.33073C4.62349 13.3335 3.94521 13.6144 3.44511 14.1145C2.94501 14.6146 2.66406 15.2929 2.66406 16.0002V25.3335C2.66406 26.0407 2.94501 26.719 3.44511 27.2191C3.94521 27.7192 4.62349 28.0002 5.33073 28.0002H26.6641C27.3713 28.0002 28.0496 27.7192 28.5497 27.2191C29.0498 26.719 29.3307 26.0407 29.3307 25.3335V12.0002C29.3307 11.2929 29.0498 10.6146 28.5497 10.1145C28.0496 9.61445 27.3713 9.3335 26.6641 9.3335H23.9974"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 28V6.66667C8 5.95942 8.28095 5.28115 8.78105 4.78105C9.28115 4.28095 9.95942 4 10.6667 4H21.3333C22.0406 4 22.7189 4.28095 23.219 4.78105C23.719 5.28115 24 5.95942 24 6.66667V28"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ATMCard;
