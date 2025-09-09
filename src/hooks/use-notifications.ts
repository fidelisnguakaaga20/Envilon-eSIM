import { useState } from "react";
import { 
  Wifi, 
  CreditCard, 
  Smartphone, 
  CheckCircle,
  Plus
} from "lucide-react";

export interface Notification {
  id: string;
  type: 'usage' | 'plan' | 'payment' | 'security' | 'device';
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: typeof Wifi;
}

const initialNotifications: Notification[] = [
  {
    id: '1',
    type: 'usage',
    title: 'High data usage detected',
    description: "You've used 81% of your France 5GB plan. Consider topping up to avoid service disruption.",
    time: '5 min ago',
    read: false,
    icon: Wifi
  },
  {
    id: '2',
    type: 'plan', 
    title: 'Plan activated',
    description: 'Your $68M France 5GB plan is now active on iPhone 14',
    time: 'Today, 10:22',
    read: true,
    icon: CheckCircle
  },
  {
    id: '3',
    type: 'payment',
    title: 'Payment received',
    description: 'Order #10244 was successfully processed',
    time: 'Yesterday',
    read: true,
    icon: CreditCard
  },
  {
    id: '4',
    type: 'security',
    title: 'New sign-in from a different device',
    description: 'A login was detected from a new browser. If this wasn\'t you, secure your account',
    time: '2 days ago',
    read: false,
    icon: Smartphone
  },
  {
    id: '5',
    type: 'device',
    title: 'Device ready for QR install',
    description: 'Scan your QR QR to complete installation on your device',
    time: '3 days ago',
    read: true,
    icon: Plus
  }
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Get recent notifications for dropdown (limit to 4)
  const recentNotifications = notifications.slice(0, 4);

  return {
    notifications,
    recentNotifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
    setNotifications
  };
}
