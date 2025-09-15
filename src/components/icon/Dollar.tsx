// src/components/icons/MyCurrencyIcon.tsx
import React from "react";

const Dollar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} // lets you pass className, style, etc.
  >
    <path
      d="M16.5 2.6665V29.3332"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M23.1667 6.6665H13.1667C11.929 6.6665 10.742 7.15817 9.86684 8.03334C8.99167 8.90851 8.5 10.0955 8.5 11.3332C8.5 12.5708 8.99167 13.7578 9.86684 14.633C10.742 15.5082 11.929 15.9998 13.1667 15.9998H19.8333C21.071 15.9998 22.258 16.4915 23.1332 17.3667C24.0083 18.2418 24.5 19.4288 24.5 20.6665C24.5 21.9042 24.0083 23.0912 23.1332 23.9663C22.258 24.8415 21.071 25.3332 19.8333 25.3332H8.5"
      stroke="currentColor" // inherits CSS color
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Dollar;
