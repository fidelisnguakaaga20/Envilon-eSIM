import React from "react";
import type { Device } from "../../types/Device";
import Phone from "../icon/Phone";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { SubTitle } from "../ui/text";
import Warning from "../icon/Warning";

interface DeviceDetailsDialogProps {
  device: Device | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleStatus: (deviceId: string, newStatus: "Active" | "Inactive") => void;
}

const getDeviceIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "mobile":
      return Phone;
    case "laptop":
      return Phone;
    case "tablet":
      return Phone;
    default:
      return Phone;
  }
};

const DeviceDetailsDialog = ({
  device,
  open,
  onOpenChange,
  onToggleStatus,
}: DeviceDetailsDialogProps) => {
  if (!device) return null;

  const Icon = getDeviceIcon(device.type);
  const isActive = device.status === "Active";

  const handleToggleStatus = () => {
    const newStatus = isActive ? "Inactive" : "Active";
    onToggleStatus(device.id, newStatus);
  };

  // ✅ Last Seen logic:
  // - If Active => "Active now"
  // - If Inactive => show saved lastSeen or "—"
  const lastSeenText =
    device.status === "Active" ? "Active now" : device.lastSeen ?? "—";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full sm:max-w-[425px] bg-white dark:bg-[#141B24]">
        <DialogHeader>
          <DialogTitle className="text-[#033043] dark:text-white">
            Device Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
              <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE] mx-auto" />
            </div>

            <div>
              <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">
                {device.name}
              </SubTitle>

              <Badge
                variant={device.status === "Active" ? "default" : "secondary"}
                className={
                  device.status === "Active"
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-gray-500 hover:bg-gray-600 text-white"
                }
              >
                {device.status}
              </Badge>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <SubTitle className="text-sm font-medium text-[#033043] dark:text-white">
                  Device Type
                </SubTitle>
                <p className="text-sm text-[#033043] dark:text-white font-light mt-1">
                  {device.type}
                </p>
              </div>

              <div>
                <SubTitle className="text-sm font-medium text-[#033043] dark:text-white">
                  Status
                </SubTitle>
                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] font-light mt-1">
                  {device.status}
                </p>
              </div>

              {device.model && (
                <div>
                  <SubTitle className="text-sm font-medium text-[#033043] dark:text-white">
                    Model
                  </SubTitle>
                  <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] font-light mt-1">
                    {device.model}
                  </p>
                </div>
              )}

              {device.os && (
                <div>
                  <SubTitle className="text-sm font-medium text-[#033043] dark:text-white">
                    Operating System
                  </SubTitle>
                  <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] font-light mt-1">
                    {device.os}
                  </p>
                </div>
              )}

              {/* ✅ ALWAYS show Last Seen */}
              <div>
                <SubTitle className="text-sm font-medium text-[#033043] dark:text-white">
                  Last Seen
                </SubTitle>
                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] font-light mt-1">
                  {lastSeenText}
                </p>
              </div>

              <div>
                <SubTitle className="text-sm font-medium text-[#033043] dark:text-white">
                  Device ID
                </SubTitle>
                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] font-light mt-1 font-mono">
                  {device.id}
                </p>
              </div>
            </div>

            <div>
              <Button
                size="sm"
                variant={isActive ? "destructive" : "default"}
                onClick={handleToggleStatus}
                className="gap-1 text-xs"
              >
                {isActive ? "Deactivate" : "Activate"}
              </Button>
            </div>
          </div>

          <div className="bg-[#9CC5CA4D] dark:bg-[#2D3748] p-4 space-y-3">
            <div className="flex items-center gap-1.5">
              <Warning className="w-5 h-5 text-[#144E5A] dark:text-[#7EC7CE]" />

              <p className="font-semibold text-base text-[#033043] dark:text-white">
                Warning
              </p>
            </div>

            <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
              This device has 2 {device.status} plans. Removing it will deactivate all
              associated eSIM plans.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeviceDetailsDialog;
