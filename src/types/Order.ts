import type { ComponentType, SVGProps } from "react";

export type OrderStatus = "in-progress" | "completed" | "expired";

export interface Order {
  id: string;
  orderNumber: string;
  country: string;
  plan: string;
  location: string;
  status: OrderStatus;
  date: string;
  price: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;

  // ✅ Optional (so old history items won't crash the modal)
  planInfo?: {
    planType: string;        // e.g. "5GB Plan" / "Unlimited"
    activationDate: string;  // e.g. "May 12, 2025"
    expiryDate: string;      // e.g. "June 12, 2025"
    totalDataGb: number;     // e.g. 5
    usedDataGb: number;      // e.g. 2.7
  };

  deviceInfo?: {
    deviceName: string;      // e.g. "iPhone 14"
    network: string;         // e.g. "4G/5G"
    signalStrength: string;  // e.g. "Good"
  };

  // ✅ Optional (if you generate/store real QR value per order)
  qrValue?: string;

  // ✅ Optional (you can still use it in order history UI)
  statusInfo?: {
    label: string;
    circleClass: string;
    badgeClass: string;
    paragraph: string;
  };
}
