import React, { useState } from 'react'
import { DEVICES, type DeviceItem } from '../../hooks/devices';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import Phone from '../icon/Phone';
import { Check } from 'lucide-react';

interface DeviceCompatibilityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DeviceCompatibilityModal = ({
  open,
  onOpenChange,
}: DeviceCompatibilityModalProps) => {
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState<{
    compatible: boolean;
    message: string;
  } | null>(null);

  // Filter available devices by selected brand
  const brandDevices: DeviceItem[] = selectedBrand
    ? DEVICES.filter((d) => d.brand === selectedBrand)
    : []

  const handleCheck = () => {
    if (!selectedBrand || !selectedDevice) return

    const device = DEVICES.find(
      (d) => d.brand === selectedBrand && d.model === selectedDevice
    )

    if (device) {
      setResult({
        compatible: device.esim ?? true, // default true if missing
        message: device.esim
          ? "✅ Great! Your device supports eSIM."
          : "❌ Sorry, this device doesn’t support eSIM.",
      })
      setChecked(true)
    }
  }

  const handleReset = () => {
    setSelectedBrand("")
    setSelectedDevice("")
    setResult(null)
    setChecked(false)
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) handleReset()
    onOpenChange(newOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="w-full h-full max-h-[90vh] overflow-y-auto scrollbar-none sm:max-w-[425px] sm:h-auto sm:max-h-[80vh] lg:max-w-[500px] bg-white dark:bg-[#2D3748]">
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full border-2 border-[#144E5A] dark:border-[#7EC7CE] flex items-center justify-center">
              <Phone className="text-[#144E5A] dark:text-[#7EC7CE]" />
            </div>
          </div>
          <DialogTitle className="text-2xl text-[#033043] dark:text-white">Device Compatibility Check</DialogTitle>
          <DialogDescription className="text-lg text-[#033043B2] dark:text-[#E8E2D9]">
            Verify if your device supports eSIM technology
          </DialogDescription>
        </DialogHeader>

        {!checked ? (
          <div className="space-y-6">
            <div className="text-center py-4">
              <h3 className="text-lg text-[#033043] dark:text-white mb-2">
                Check Device Compatibility
              </h3>
              <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                Make sure your device supports eSIM before proceeding
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-full">
                <label className="text-sm font-medium mb-2 block">
                  Device Brand
                </label>
                <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                  <SelectTrigger className="w-full border border-[#E4E4E7] rounded-2xl px-4 py-2 bg-transparent text-sm focus:outline-none">
                    <SelectValue placeholder="Select Your Device Brand" />
                  </SelectTrigger>
                  <SelectContent className="w-[40%] h-72 border border-[#E4E4E7] rounded-2xl px-4 py-2 bg-white dark:bg-[#2D3748]"
                    sideOffset={8} // adds small space from trigger
                    position="popper" // makes it position relative to trigger
                    style={{ zIndex: 9999, top: 'auto' }} >
                    {[...new Set(DEVICES.map((d) => d.brand))]
                      .filter((brand) => brand && brand.trim() !== "")
                      .map((brand) => (
                        <SelectItem key={brand} value={brand} className="hover:bg-[#E5F4F5] dark:hover:bg-[#3A4B55] cursor-pointer">
                          {brand}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Device Model
                </label>
                <Select value={selectedDevice} onValueChange={setSelectedDevice}>
                  <SelectTrigger
                    disabled={!selectedBrand}
                    className="w-full  border border-[#E4E4E7] rounded-2xl px-4 py-2 bg-transparent text-sm focus:outline-none"
                  >
                    <SelectValue placeholder="Select Your Device Model" />
                  </SelectTrigger>
                  <SelectContent className="w-[40%] h-72 border border-[#E4E4E7] rounded-2xl px-4 py-2 bg-white dark:bg-[#2D3748]"
                    position="popper"
                    sideOffset={8}
                    style={{ zIndex: 9999, top: 'auto' }}>
                    {brandDevices
                      .filter((device) => device.model && device.model.trim() !== "")
                      .map((device) => (
                        <SelectItem key={device.id} value={device.model} className="hover:bg-[#E5F4F5] dark:hover:bg-[#3A4B55] cursor-pointer">
                          {device.model}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <button
              onClick={handleCheck}
              disabled={!selectedBrand || !selectedDevice}
              className={`w-full py-2 rounded-2xl text-white font-medium transition ${!selectedBrand || !selectedDevice
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-[#144E5A] hover:bg-[#0f3a44]"
                }`}
            >
              Check Compatibility
            </button>

            <div className="text-center text-sm text-muted-foreground">
              <p className="font-medium mb-1">Need Help?</p>
              <p>
                Not sure if your device supports eSIM? Check our compatibility
                guide or contact support.
              </p>
            </div>
          </div>
        ) : result ? (
          <div className="space-y-6">
            <div className="text-center py-8">
              {result.compatible ? (
                <div>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-green-600 mb-2">
                    Great! Your device supports eSIM
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    You can proceed with your purchase.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      {/* <AlertCircle className="w-8 h-8 text-red-600" /> */}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-red-600 mb-2">
                    Device Not Compatible
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Your device does not support eSIM technology. Please select
                    a compatible device.
                  </p>
                </div>
              )}
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p className="font-medium mb-1">Need Help?</p>
              <p>
                Not sure if your device supports eSIM? Check our compatibility
                guide or contact support.
              </p>
            </div>
          </div>
        ) : null}

        <DialogFooter className="flex justify-between">
          <button
            // variant="outline"
            onClick={() => handleOpenChange(false)}
            className="w-1/2"
          >
            Close
          </button>

          {checked && result ? (
            <button
              className="w-1/2 bg-[#E27E36] hover:bg-[#c45e15] rounded-md text-white p-2"
              onClick={() => {
                if (result.compatible) handleOpenChange(false)
                else handleReset()
              }}
            >
              {result.compatible ? "Continue" : "Try Again"}
            </button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeviceCompatibilityModal