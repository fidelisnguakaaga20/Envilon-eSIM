import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Download, X } from "lucide-react";
import { Badge } from "../ui/badge";
import { SubText, SubTitle } from "../ui/text";
import type { Order } from "../../types/Order";
import Support from "../icon/Support";

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

interface ViewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

export function ReceiptModal({ isOpen, onClose, order }: ReceiptModalProps) {
  const Icon = order.icon;

  const generatePDF = () => {
    // Create receipt content as HTML
    const receiptContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Receipt ${order.id}</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .company-name { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
          .receipt-id { color: #666; font-size: 14px; }
          .divider { border-top: 1px solid #eee; margin: 20px 0; }
          .row { display: flex; justify-content: space-between; margin: 10px 0; }
          .total { font-size: 18px; font-weight: bold; border-top: 2px solid #333; padding-top: 10px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 40px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-name">Envilion</div>
          <div class="receipt-id">Receipt #${order.id}</div>
        </div>

        <div class="divider"></div>

        <div class="row">
        <span>Product:</span>
        <span><strong>${order.country} ${order.plan}</strong></span>
      </div>
      <div class="row">
        <span>Location:</span>
        <span>${order.location}</span>
      </div>
      <div class="row">
        <span>Date:</span>
        <span>${order.date}</span>
      </div>
      <div class="row">
        <span>Order Number:</span>
        <span>${order.id}</span>
      </div>
      <div class="row">
        <span>Transaction ID:</span>
        <span>TXN-USA-001-2025</span>
      </div>
      <div class="row">
        <span>Payment Method:</span>
        <span>•••• 4242</span>
      </div>
      <div class="row">
        <span>Expiry Date:</span>
        <span>June 12, 2025</span>
      </div>

      <div class="row total">
        <span>Total:</span>
        <span>${order.price}</span>
      </div>

      <div class="footer">
        Thank you for your business!<br>
        Generated on ${new Date().toLocaleDateString()}
      </div>
      </body>
      </html>
    `;

    // Create blob and download
    const blob = new Blob([receiptContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `receipt-${order.id}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full h-full max-h-[85vh] overflow-y-auto scrollbar-none sm:max-w-[425px] sm:h-auto sm:max-h-[90vh] lg:max-w-[600px] bg-white dark:bg-[#141B24]">
        <DialogHeader className="">
          <DialogTitle className="text-xl font-medium mb-1 text-[#033043] dark:text-white">
            Receipt
            <DialogDescription className="text-sm mb-2 text-[#033043B2] dark:text-[#E8E2D9]">
              Download your purchase receipt for order {order.id}
            </DialogDescription>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-[#9CC5CA4D] dark:bg-[#2D3748] py-5 px-3 space-y-7 rounded-md">
            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
                  {Icon && <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE] mx-auto" />}
                </div>

                <div>
                  <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">{order.country} {order.plan}</SubTitle>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9]">{order.location}</p>
                </div>
              </div>

              <div>
                <Badge className={order.statusInfo?.badgeClass}>
                  {order.statusInfo?.label}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-8 text-sm">
                <div className="space-y-1.5">
                  <p className="text-[#033043] dark:text-white">Order ID:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{order.id}</p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[#033043] dark:text-white">Transaction ID:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">TXN-USA-001-2025</p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[#033043] dark:text-white">Purchase Date:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{order.date}</p>
                </div>
              </div>

              <div className="space-y-8 text-sm">
                <div className="space-y-1.5">
                  <p className="text-[#033043] dark:text-white">Amount:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                    {order.price}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[#033043] dark:text-white">Payment Method:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                    •••• 4242
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[#033043] dark:text-white">Expiry Date:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">June 12, 2025</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SubText className="font-medium text-base text-[#033043] dark:text-white mb-2">Order Timeline</SubText>

            <div className="flex items-center gap-2 mb-5">
              <div className="bg-green-600 w-5 h-5 rounded-full"></div>

              <div className="space-y-3">
                <SubTitle className="text-[#033043] dark:text-white">
                  Order Placed
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {order.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-full ${order.statusInfo?.circleClass}`}></div>

              <div className="space-y-3">
                <SubTitle className="text-[#033043] dark:text-white">
                  {order.statusInfo?.label}
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {order.statusInfo?.paragraph}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#9CC5CA4D] dark:bg-[#2D3748] p-3 space-y-3">
            <div className="flex items-center gap-1.5">
              <Support className="w-5 h-5 text-[#144E5A] dark:text-[#7EC7CE]" />

              <p className="font-semibold text-base text-[#033043] dark:text-white">
                secure Downloaded:
              </p>
            </div>

            <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
              Your receipt contains sensitive information and is encrypted for your security.
            </p>
          </div>

          <div className="mt-10">
            <Button
              className="flex-1"
              variant="outline"
              onClick={generatePDF}
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog >
  );
}

export function ViewDetailsModal({ isOpen, onClose, order }: ViewDetailsModalProps) {
  const Icon = order.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full h-full max-h-[95vh] overflow-y-auto scrollbar-none sm:max-w-[600px] sm:h-auto sm:max-h-[90vh] lg:max-w-[600px] bg-white dark:bg-[#141B24]">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium mb-1">
            View Details
          </DialogTitle>
          <DialogDescription className="text-sm mb-2 text-[#033043B2] dark:text-[#E8E2D9]">
            Download your purchase receipt for order {order.id}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-8">
          <div className="flex justify-between items-center gap-4 bg-[#9CC5CA4D] dark:bg-[#2D3748] p-3">
            <div className="flex items-center gap-3">
              <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
                {Icon && <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE] mx-auto" />}
              </div>

              <div>
                <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">{order.country} {order.plan}</SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9]">{order.location}</p>
              </div>
            </div>

            <div className="">
              <Badge className={order.statusInfo?.badgeClass}>
                {order.statusInfo?.label}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <SubText className="font-medium text-base text-[#033043] dark:text-white mb-2">Order Information</SubText>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Order ID:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{order.id}</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Transaction ID:</p>

                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">TXN-USA-001-2025</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Purchase Date:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{order.date}</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Amount:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                    {order.price}
                  </p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Payment Method:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                    •••• 4242
                  </p>
                </div>
              </div>
            </div>

            <div>
              <SubTitle className="font-medium text-base text-[#033043] dark:text-white mb-2">Plan Details </SubTitle>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Activation Date:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">May 12, 2025</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Expiry Date:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">June 12, 2025</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Device:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">iPhone 14</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Data Used:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">0GB</p>
                </div>

                <div className="flex justify-between">
                  <p className="text-[#033043] dark:text-white">Data Remaining:</p>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">10GB</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SubText className="font-medium text-base text-[#033043] dark:text-white mb-2">Order Timeline</SubText>

            <div className="flex items-center gap-2 mb-5">
              <div className="bg-green-600 w-5 h-5 rounded-full"></div>

              <div className="space-y-3">
                <SubTitle className="text-[#033043] dark:text-white">
                  Order Placed
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {order.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-full ${order.statusInfo?.circleClass}`}></div>

              <div className="space-y-3">
                <SubTitle className="text-[#033043] dark:text-white">
                  {order.statusInfo?.label}
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {order.statusInfo?.paragraph}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#9CC5CA4D] dark:bg-[#2D3748] p-3 space-y-3">
            <p className="font-semibold text-base text-[#033043] dark:text-white">
              Need help
            </p>

            <p className="text-sm text-center text-[#033043B2] dark:text-[#E8E2D9]">
              If you're having trouble with this order, our support team is here to help.
            </p>

            <div className="flex gap-2 pt-4">
              <Button className="flex-1 bg-white/90 dark:bg-[#141B24] border border-gray-400" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Copy link
              </Button>

              <Button className="flex-1 bg-transparent border border-gray-400" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download QR
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog >
  );
}
