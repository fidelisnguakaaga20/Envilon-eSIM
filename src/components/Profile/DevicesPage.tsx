import React, { useState } from "react";
import { SubText, SubTitle } from "../ui/text";
import type { Device } from "../../types/Device";
import DeviceCard from "./DeviceCard";
import DeviceDetailsDialog from "./DeviceDetailsDialog";
import { useDevices } from "../../hooks/useDevices";
import { Button } from "../ui/button";
import Support24 from "../icon/Support24";
import AddDeviceDialog from "./AddDeviceDialog";

const DevicesPage = () => {
  const { devices, addDevice, removeDevice, updateDevice } = useDevices();

  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const handleViewDetails = (device: Device) => {
    setSelectedDevice(device);
    setDetailsOpen(true);
  };

  const handleRemoveDevice = (deviceId: string) => {
    removeDevice(deviceId);

    // If user removed the device currently open in modal, close modal
    if (selectedDevice?.id === deviceId) {
      setSelectedDevice(null);
      setDetailsOpen(false);
    }
  };

  const handleToggleStatus = (deviceId: string, newStatus: "Active" | "Inactive") => {
    // Keep a consistent "Last Seen" behavior:
    // - If Active => "Active now"
    // - If Inactive => keep previous lastSeen (or "—")
    const previousLastSeen =
      devices.find((d) => d.id === deviceId)?.lastSeen ?? "—";

    const nextLastSeen =
      newStatus === "Active" ? "Active now" : previousLastSeen;

    updateDevice(deviceId, {
      status: newStatus,
      lastSeen: nextLastSeen,
    });

    // Keep modal state in sync if this is the selected device
    if (selectedDevice && selectedDevice.id === deviceId) {
      setSelectedDevice({
        ...selectedDevice,
        status: newStatus,
        lastSeen: nextLastSeen,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-10 px-5">
      <div className="space-y-2.5">
        <SubTitle className="text-3xl font-bold text-[#033043] dark:text-white mb-2">
          My Devices
        </SubTitle>

        <SubText className="text-[#033043CC] dark:text-[#E8E2D9]">
          Registered Devices
        </SubText>
      </div>

      <div className="bg-transparent dark:bg-[#2D3748] border border-[#E4E4E7] dark:border-[#7EC7CE] py-6 px-2 sm:px-4 rounded-sm shadow-md">
        <div className="space-y-3 mb-6">
          {devices.length === 0 ? (
            <div className="text-sm text-[#033043B2] dark:text-[#E8E2D9] px-2">
              No devices yet. Add a device to get started.
            </div>
          ) : (
            devices.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onViewDetails={handleViewDetails}
                onRemoveDevice={handleRemoveDevice}
              />
            ))
          )}
        </div>

        <div className="flex flex-col gap-3 pt-2 border-gray-100">
          <AddDeviceDialog onAddDevice={addDevice} />

          <Button
            variant="ghost"
            className="gap-2bg-transparent border border-gray-500 text-[#033043] dark:text-white"
          >
            <Support24 className="w-4 h-4" />
            Manage devices profile
          </Button>
        </div>
      </div>

      <DeviceDetailsDialog
        device={selectedDevice}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
};

export default DevicesPage;
