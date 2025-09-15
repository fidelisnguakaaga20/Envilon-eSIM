// src/components/icons/MyChartIcon.tsx
import React from 'react';

const CheckCircle = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={25}
    height={24}
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M22.3006 9.99999C22.7573 12.2413 22.4318 14.5714 21.3785 16.6018C20.3251 18.6322 18.6075 20.24 16.5121 21.1573C14.4167 22.0746 12.0702 22.2458 9.86391 21.6424C7.65758 21.0389 5.7248 19.6974 4.38789 17.8414C3.05097 15.9854 2.39073 13.7272 2.51728 11.4434C2.64382 9.15952 3.54949 6.98808 5.08326 5.29116C6.61703 3.59424 8.68619 2.47442 10.9457 2.11844C13.2052 1.76247 15.5184 2.19185 17.4996 3.33499"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 11L12.5 14L22.5 4"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CheckCircle;
