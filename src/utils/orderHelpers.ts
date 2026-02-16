import type { Order, OrderStatus } from "../types/Order";
export const ORDERS_KEY = "orders";
export const DEVICES_KEY = "devices";

export type StoredDevice = {
  id: string;
  name: string;
  type: string;
  status: "Active" | "Inactive";
  lastSeen?: string;
  model?: string;
  os?: string;
};

export const safeParse = <T,>(v: string | null): T | null => {
  if (!v) return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
};

export const getActiveDeviceName = (): string => {
  const saved = safeParse<StoredDevice[]>(localStorage.getItem(DEVICES_KEY));
  if (!Array.isArray(saved) || saved.length === 0) return "No device";
  return saved.find((d) => d.status === "Active")?.name || "No active device";
};

export const parseGbFromPlan = (planText: string): number => {
  if (/unlimited/i.test(planText)) return 0;
  const match = planText.match(/(\d+(\.\d+)?)\s*gb/i);
  return match ? Number(match[1]) : 0;
};

export const statusInfoFromStatus = (status: OrderStatus) => {
  if (status === "in-progress") {
    return {
      label: "Active",
      circleClass: "bg-green-600",
      badgeClass: "bg-green-600 text-white",
      paragraph: "Your eSIM is active and ready to use.",
    };
  }
  if (status === "expired") {
    return {
      label: "Deactivated",
      circleClass: "bg-gray-500",
      badgeClass: "bg-gray-500 text-white",
      paragraph: "Your eSIM has been deactivated and is no longer active.",
    };
  }
  return {
    label: "Completed",
    circleClass: "bg-blue-600",
    badgeClass: "bg-blue-600 text-white",
    paragraph: "Your purchase is completed successfully.",
  };
};

export const loadOrders = (): Order[] => {
  const saved = safeParse<Order[]>(localStorage.getItem(ORDERS_KEY));
  return Array.isArray(saved) ? saved : [];
};

export const saveOrders = (orders: Order[]) => {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

export const updateOrderStatus = (orderId: string, status: OrderStatus) => {
  const orders = loadOrders();
  const next = orders.map((o) =>
    o.id === orderId
      ? { ...o, status, statusInfo: statusInfoFromStatus(status) }
      : o
  );
  saveOrders(next);
  return next;
};

// ✅ THIS is the export your import expects:
export const decorateOrderForModal = (order: Order): Order => {
  const deviceName = getActiveDeviceName();
  const totalGb = parseGbFromPlan(order.plan) || 5;

  return {
    ...order,
    statusInfo: order.statusInfo ?? statusInfoFromStatus(order.status),
    planInfo: order.planInfo ?? {
      planType: order.plan,
      activationDate: order.date,
      expiryDate: "—",
      totalDataGb: totalGb,
      usedDataGb: 0,
    },
    deviceInfo: order.deviceInfo ?? {
      deviceName,
      network: "4G/5G",
      signalStrength: "Good",
    },
    qrValue: order.qrValue ?? `ENVILON|${order.country}|${order.plan}|${order.id}`,
  };
};
