import type { ComponentType, SVGProps } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import Location from "../icon/Location";
import type { Order } from "../../types/Order";

interface OrderCardProps {
  order: Order;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  onViewDetails: (order: Order) => void;
  onDownloadReceipt: (order: Order) => void;
}


export function OrderCard({
  order,
  icon: Icon,
  onViewDetails,
  onDownloadReceipt
}: OrderCardProps) {

  return (
    <div className="bg-transparent rounded-lg border border-gray-200 dark:border-[#BFD2D9] p-4 sm:p-6 shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
              {Icon && <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE] mx-auto" />}
            </div>

            <div>
              <div className="w-full flex flex-row justify-between items-center gap-2">
                <h3 className="font-semibold text-[#033043] dark:text-white">
                  {order.country} {order.plan}
                </h3>

                {/* Badge only on mobile */}
                <div className="sm:hidden">
                  <Badge className={order.statusInfo?.badgeClass}>
                    {order.statusInfo?.label}
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2 mt-2">
                <Location className="w-4 h-4 text-[#144E5A] dark:text-[#7EC7CE]" />

                <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">{order.location}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#144E5A] dark:text-[#7EC7CE]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            <span className="text-[#033043CC] dark:text-[#E8E2D9]">{order.date} order {order.orderNumber}</span>
          </div>
        </div>

        <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 justify-between sm:justify-start">
          <div className="hidden sm:block">
            <Badge className={order.statusInfo?.badgeClass}>
              {order.statusInfo?.label}
            </Badge>
          </div>
          <p className="font-semibold text-[#033043] dark:text-white">{order.price}</p>
        </div>
      </div>

      <div className="flex flex-row items-stretch sm:items-center justify-end gap-5 pt-4 border-t border-gray-400 mt-5">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDownloadReceipt(order)}
          className="text-[#033043CC] dark:text-[#E8E2D9] hover:text-[#033043] flex-1 sm:flex-none cursor-pointer"
        >
          <Download className="w-4 h-4 mr-2" />
          Receipt
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(order)}
          className="text-[#033043CC] dark:text-[#E8E2D9] hover:text-[#033043] flex-1 sm:flex-none cursor-pointer"
        >
          View Details
        </Button>
      </div>
    </div>
  );
}
