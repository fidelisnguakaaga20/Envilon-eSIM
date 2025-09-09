import type { ComponentType, SVGProps } from "react";

// Define the shape of an Order
export interface Order {
  id: string;
  orderNumber: string;
  country: string;
  plan: string;
  location: string;
  status: "in-progress" | "completed" | "expired";
  date: string;
  price: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  statusInfo?: {
    label: string;
    circleClass: string;
    badgeClass: string;
    paragraph: string;
  };
}