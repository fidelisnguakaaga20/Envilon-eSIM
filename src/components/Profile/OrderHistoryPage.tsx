import React, { useState } from 'react'
import { SubTitle } from '../ui/text';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { OrderCard } from './OrderCard';
import Phone from '../icon/Phone';
import { Button } from '../ui/button';
import { ChevronRight } from 'lucide-react';
import { ReceiptModal, ViewDetailsModal } from './OrderModals';
import type { Order } from '../../types/Order';

const sampleOrders: Order[] = [
  {
    id: "1",
    country: "USA",
    plan: "100GB",
    location: "United States",
    date: "May 10, 2025",
    orderNumber: "#ORD-001",
    status: "in-progress",
    price: "$29.99",
    icon: Phone,
    statusInfo: {
      label: "In progress",
      circleClass: "bg-yellow-400",
       badgeClass: "bg-yellow-100 text-yellow-600",
      paragraph: "eSIM will be activated shortly"
    }
  },
  {
    id: "2",
    country: "USA",
    plan: "100GB",
    location: "United States",
    date: "May 10, 2025",
    orderNumber: "#ORD-001",
    status: "in-progress",
    price: "$29.99",
    icon: Phone,
    statusInfo: {
      label: "In progress",
      circleClass: "bg-yellow-400",
       badgeClass: "bg-yellow-100 text-yellow-600",
      paragraph: "eSIM will be activated shortly"
    }
  },
  {
    id: "3",
    country: "USA",
    plan: "100GB",
    location: "United States",
    date: "May 10, 2025",
    orderNumber: "#ORD-001",
    status: "completed",
    price: "$29.99",
    icon: Phone,
    statusInfo: {
      label: "Completed",
      circleClass: "bg-green-600",
      badgeClass: "bg-green-100 text-green-700",
      paragraph: "Your eSIM is now active and ready to use"
    },
  },
  {
    id: "4",
    country: "USA",
    plan: "100GB",
    location: "United States",
    date: "May 10, 2025",
    orderNumber: "#ORD-001",
    status: "expired",
    price: "$29.99",
    icon: Phone,
    statusInfo: {
      label: "Expired",
      circleClass: "bg-red-500",
      badgeClass: "bg-red-100 text-red-600",
      paragraph: "This eSIM plan has expired. Please purchase a new one."
    }
  }
];

const OrderHistoryPage = () => {
  const [activeTab, setActiveTab] = useState("recent");
  // modal state
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const handleDownloadReceipt = (order: Order) => {
    setSelectedOrder(order);
    setIsReceiptOpen(true);
  };

  const filterOrdersByStatus = (status?: string) => {
    if (!status || status === "recent") return sampleOrders;
    return sampleOrders.filter(order => order.status === status);
  };

  const getOrdersForTab = (tab: string) => {
    switch (tab) {
      case "in-progress":
        return filterOrdersByStatus("in-progress");
      case "completed":
        return filterOrdersByStatus("completed");
      case "expired":
        return filterOrdersByStatus("expired");
      default:
        return filterOrdersByStatus();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-10 px-5">
      <SubTitle className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-6">
        Order & History
      </SubTitle>

      <div className="bg-transparent dark:bg-[#2D3748] border border-[#E4E4E7] dark:border-[#7EC7CE] py-6 px-2 sm:px-4 rounded-sm shadow-md">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full h-12 grid-cols-4 bg-[#16546933] dark:bg-[#11232C] p-1 rounded-sm gap-1">
            <TabsTrigger
              value="recent"
              className="data-[state=active]:bg-[#FFFFFF33] data-[state=active]:text-[#033043] text-[#033043CC] text-[12px] sm:text-sm"
            >
              Recent
            </TabsTrigger>

            <TabsTrigger
              value="in-progress"
              className="data-[state=active]:bg-[#FFFFFF33] data-[state=active]:text-[#033043] text-[#033043CC] text-[12px] sm:text-sm"
            >
              In progress
            </TabsTrigger>

            <TabsTrigger
              value="completed"
              className="data-[state=active]:bg-[#FFFFFF33] data-[state=active]:text-[#033043] text-[#033043CC] text-[12px] sm:text-sm"
            >
              Completed
            </TabsTrigger>

            <TabsTrigger
              value="expired"
              className="data-[state=active]:bg-[#FFFFFF33] data-[state=active]:text-[#033043] text-[#033043CC] text-[12px] sm:text-sm"
            >
              Expired
            </TabsTrigger>
          </TabsList>

          {["recent", "in-progress", "completed", "expired"].map((tab) => (
            <TabsContent key={tab} value={tab} className="mt-6">
              <div className="space-y-4">
                {getOrdersForTab(tab).map((order) => (
                  <OrderCard
                    key={order.id}
                    {...order}
                    order={order}
                    onViewDetails={() => handleViewDetails(order)}
                    onDownloadReceipt={() => handleDownloadReceipt(order)}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex justify-center pt-6">
          <Button variant="ghost" className="text-[#033043] dark:text-white hover:text-[#033043B2] dark:hover:text-[#E8E2D9]">
            View full order history
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>

      {/* Modals */}
      {selectedOrder && (
        <>
          <ViewDetailsModal
            isOpen={isDetailsOpen}
            onClose={() => setIsDetailsOpen(false)}
            order={selectedOrder}
          />
          <ReceiptModal
            isOpen={isReceiptOpen}
            onClose={() => setIsReceiptOpen(false)}
            order={selectedOrder}
          />
        </>
      )}
    </div>
  )
}

export default OrderHistoryPage
