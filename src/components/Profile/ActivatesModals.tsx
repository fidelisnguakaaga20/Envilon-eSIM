import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Download, Share } from "lucide-react";
import { Badge } from "../ui/badge";
import { SubText, SubTitle } from "../ui/text";
import type { Order } from "../../types/Order";
import Support from "../icon/Support";
import { QRCodeCanvas } from "qrcode.react";
import { Progress } from "../ui/progress";

interface ActivateModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

interface DisActivateModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
  onDeactivate: () => void; // ✅ required
}

type StoredDevice = {
  id: string;
  name: string;
  type: string;
  status: "Active" | "Inactive";
  lastSeen?: string;
  model?: string;
  os?: string;
};

const DEVICES_KEY = "devices";

const safeParse = <T,>(v: string | null): T | null => {
  if (!v) return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
};

// ✅ stable “random” from a string (so it doesn’t change every render)
const hashToIndex = (seed: string, max: number) => {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % max;
};

type SignalStrength = "Excellent" | "Good" | "Weak" | "Very weak" | "No service";

const SIGNALS: SignalStrength[] = [
  "Excellent",
  "Good",
  "Weak",
  "Very weak",
  "No service",
];

export function ActivateModal({ isOpen, onClose, order }: ActivateModalProps) {
  const [progress, setProgress] = useState(13);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  // ✅ Active device (NAME)
  const activeDevice = useMemo(() => {
    const saved = safeParse<StoredDevice[]>(localStorage.getItem(DEVICES_KEY));
    if (!Array.isArray(saved) || saved.length === 0) return null;
    return saved.find((d) => d.status === "Active") ?? null;
  }, []);

  const activeDeviceName = activeDevice?.name || "No active device";

  // ✅ Signal strength (demo logic)
  // If device is inactive / none -> "No service"
  // Else -> stable value derived from order id (so it feels consistent per order)
  const signalStrength: SignalStrength = useMemo(() => {
    if (!activeDevice) return "No service";
    if (activeDevice.status !== "Active") return "No service";

    const idx = hashToIndex(order.id || `${order.country}-${order.plan}`, 4); // only 0..3 (not "No service")
    return SIGNALS[idx]; // Excellent/Good/Weak/Very weak
  }, [activeDevice, order.id, order.country, order.plan]);

  // ✅ Build QR value from order
  const qrValue = useMemo(() => {
    return `ENVILON|${order.country}|${order.plan}|${order.id}`;
  }, [order.country, order.plan, order.id]);

  const qrWrapperRef = useRef<HTMLDivElement | null>(null);

  const downloadQrPng = () => {
    const canvas = qrWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;

    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `envilon-qr-${order.country}-${order.id}.png`;
    a.click();
  };

  const shareQr = async () => {
    try {
      const canvas = qrWrapperRef.current?.querySelector("canvas");
      if (!canvas) return;

      const dataUrl = canvas.toDataURL("image/png");
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], `envilon-qr-${order.id}.png`, {
        type: "image/png",
      });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "Envilon eSIM QR",
          text: `Scan this QR to install your eSIM (${order.country} ${order.plan})`,
          files: [file],
        });
        return;
      }

      await navigator.clipboard.writeText(qrValue);
      alert("QR info copied to clipboard.");
    } catch (e) {
      console.error(e);
      alert("Sharing failed. Try downloading instead.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-full h-full max-h-[85vh] overflow-y-auto scrollbar-none sm:max-w-[600px] sm:h-auto sm:max-h-[90vh] bg-white dark:bg-[#141B24]">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium mb-1 text-[#033043] dark:text-white">
            View Details
          </DialogTitle>
          <DialogDescription className="text-sm mb-2 text-[#033043B2] dark:text-[#E8E2D9]">
            Complete information for your {order.country} {order.plan} plan
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Top Summary */}
          <div className="bg-[#9CC5CA4D] dark:bg-[#2D3748] py-5 px-3 space-y-2 rounded-md">
            <div className="flex justify-end">
              <Badge className={order.statusInfo?.badgeClass}>
                {order.statusInfo?.label ?? order.status}
              </Badge>
            </div>

            <div className="flex justify-between items-center gap-4">
              <SubTitle className="text-[#033043B2] dark:text-[#E8E2D9]">
                Data Usage plan
              </SubTitle>
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
                2.7GB / 5GB used
              </SubText>
            </div>

            <Progress value={progress} className="w-full" />
            <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
              2.3GB remaining
            </SubText>
          </div>

          {/* Plan + Device Info */}
          <div className="grid grid-cols-2 gap-8 text-sm border-t pt-4">
            <div className="space-y-3">
              <SubText className="font-semibold text-base text-[#033043] dark:text-white">
                Plan Information
              </SubText>

              <div className="flex justify-between">
                <p className="text-[#033043] dark:text-white">Plan Type:</p>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                  {order.plan}
                </p>
              </div>

              <div className="flex justify-between">
                <p className="text-[#033043] dark:text-white">Activation Date:</p>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                  {order.date}
                </p>
              </div>

              <div className="flex justify-between">
                <p className="text-[#033043] dark:text-white">Status:</p>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                  {order.statusInfo?.label ?? order.status}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <SubText className="font-semibold text-base text-[#033043] dark:text-white">
                Device Information
              </SubText>

              <div className="flex justify-between">
                <p className="text-[#033043] dark:text-white">Device:</p>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                  {activeDeviceName}
                </p>
              </div>

              <div className="flex justify-between">
                <p className="text-[#033043] dark:text-white">Network:</p>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                  LTE / 5G
                </p>
              </div>

              <div className="flex justify-between">
                <p className="text-[#033043] dark:text-white">Signal Strength:</p>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">
                  {signalStrength}
                </p>
              </div>
            </div>
          </div>

          {/* QR Section */}
          <div className="space-y-4">
            <SubText className="font-semibold text-base text-[#033043] dark:text-white text-center">
              Scan this QR code with your device to install the eSIM profile.
            </SubText>

            <div className="flex justify-center">
              <div
                ref={qrWrapperRef}
                className="bg-white p-3 rounded-lg border border-gray-200 dark:border-[#BFD2D9]"
              >
                <QRCodeCanvas value={qrValue} size={180} />
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={downloadQrPng} className="gap-2">
                <Download className="w-4 h-4" />
                Download QR
              </Button>

              <Button variant="outline" onClick={shareQr} className="gap-2">
                <Share className="w-4 h-4" />
                Share QR
              </Button>
            </div>

            <p className="text-xs text-center text-[#033043B2] dark:text-[#E8E2D9]">
              Keep this QR code secure. Anyone with access can use your eSIM.
            </p>
          </div>

          {/* Notice */}
          <div className="bg-[#9CC5CA4D] dark:bg-[#2D3748] p-3 space-y-3">
            <div className="flex items-center gap-1.5">
              <Support className="w-5 h-5 text-[#144E5A] dark:text-[#7EC7CE]" />
              <SubText className="font-semibold text-base text-[#033043] dark:text-white">
                Secure download
              </SubText>
            </div>
            <SubText className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
              Your QR code is sensitive. Don’t share it publicly.
            </SubText>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DisActivateModal({
  isOpen,
  onClose,
  order,
  onDeactivate,
}: DisActivateModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-full h-full max-h-[95vh] overflow-y-auto scrollbar-none sm:max-w-[600px] sm:h-auto sm:max-h-[90vh] bg-white dark:bg-[#141B24]">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium mb-1 text-[#033043] dark:text-white">
            Deactivate eSIM Plan
          </DialogTitle>
          <DialogDescription className="text-sm mb-2 text-[#033043B2] dark:text-[#E8E2D9]">
            Are you sure you want to deactivate your {order.country} {order.plan} plan?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex justify-between items-center gap-4 bg-[#9CC5CA4D] dark:bg-[#2D3748] p-3 rounded-md">
            <div>
              <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">
                {order.country} {order.plan}
              </SubTitle>
              <p className="text-[#033043B2] dark:text-[#E8E2D9]">{order.location}</p>
            </div>

            <Badge className={order.statusInfo?.badgeClass}>
              {order.statusInfo?.label ?? order.status}
            </Badge>
          </div>

          <div className="border rounded-lg p-4">
            <p className="font-semibold text-[#033043] dark:text-white mb-2">Important:</p>
            <ul className="text-sm text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 space-y-1">
              <li>You will lose access to mobile data immediately</li>
              <li>This action cannot be undone</li>
              <li>You can download your QR code now as backup</li>
            </ul>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>

            <Button onClick={onDeactivate} className="bg-red-500 hover:bg-red-600 text-white">
              Deactivate
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
